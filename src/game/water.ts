// What makes everything look underwater: one set of values shared by every
// material (time, the current, where the diver and the camera are), and the
// shader patch that uses them. It draws the moving net of light on whatever
// faces up, sways what is rooted, and opens a hole through anything that
// stands between the camera and the diver. It also caps how bright a surface
// can get: one mirror-sharp highlight is enough for the glow to white out a
// small view.
import * as THREE from 'three';
import { GROUND_SPAN } from './ground';

export const water = {
  uTime: { value: 0 },
  uCurrent: { value: new THREE.Vector2(0.2, 0.1) },
  uDiver: { value: new THREE.Vector3() },
  uEye: { value: new THREE.Vector3(0, 30, 20) },
  uCaustic: { value: 1 },
  /** Turns red-violet and dims as the tide is about to turn. */
  uTurn: { value: 0 },
  /** The picture painted over the sea floor: dark under what stands on it, pale along the paths. */
  uShade: { value: new THREE.Texture() },
};

/** The most light any surface sends to the glow pass. */
const BRIGHTEST = 5;

export interface WaterLook {
  /** Height in the model's own metres at which it sways fully. 0: it stands still. */
  sway?: number;
  /** Clears away between the camera and the diver. */
  cutaway?: boolean;
  /** How strongly the net of light falls on it. */
  caustic?: number;
  /** Glows by the `aGlow` attribute times its own colour. */
  glow?: number;
  /** How its body moves in the water: a seahorse curls its tail and hums its fin, a fish swings its tail. */
  swims?: 'seahorse' | 'fish';
  /** Takes the picture painted over the sea floor. */
  floor?: boolean;
}

const FRAGMENT_HEAD = `
uniform float uTime;
uniform vec3 uDiver;
uniform vec3 uEye;
uniform float uCaustic;
uniform float uTurn;
varying vec3 vWater;
varying float vUp;
varying float vGlow;
float webOf(vec2 p) {
  p += vec2(sin(p.y * 1.3 + uTime * 0.7), cos(p.x * 1.1 - uTime * 0.6)) * 0.8;
  float a = abs(sin(p.x + sin(p.y * 0.7 + uTime * 0.4)));
  float b = abs(sin(p.y * 1.1 + sin(p.x * 0.8 - uTime * 0.5)));
  float m = 1.0 - min(a, b);
  return m * m * m * m;
}
float causticAt(vec2 p) {
  float a = webOf(p * 0.62);
  float b = webOf(mat2(0.8, -0.6, 0.6, 0.8) * p * 0.94 + 3.7);
  return a * b * 2.2 + a * 0.12;
}
`;

/** Patches a standard material. `key` names this mix of settings, so two materials with the same mix share a shader. */
export function underwater<T extends THREE.MeshStandardMaterial>(material: T, look: WaterLook): T {
  const sway = look.sway ?? 0;
  const caustic = look.caustic ?? 0.8;
  const glow = look.glow ?? 0;
  const cut = look.cutaway === true;
  const swims = look.swims ?? 'no';
  const floor = look.floor === true;
  material.customProgramCacheKey = () => `water ${sway} ${caustic} ${glow} ${cut} ${swims} ${floor}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = water.uTime;
    shader.uniforms.uCurrent = water.uCurrent;
    shader.uniforms.uDiver = water.uDiver;
    shader.uniforms.uEye = water.uEye;
    shader.uniforms.uCaustic = water.uCaustic;
    shader.uniforms.uTurn = water.uTurn;
    if (floor) shader.uniforms.uShade = water.uShade;
    const swimming = swims === 'seahorse' ? `
  {
    float own = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 1.3;
    float low = clamp(0.35 - position.y, 0.0, 1.2);
    transformed.x += sin(uTime * 4.2 + own * 0.2 + position.y * 5.0) * 0.12 * low;
    transformed.z += sin(uTime * 2.3 + own * 0.2) * 0.1 * low * low;
    transformed.x += step(1.15, aGlow) * sin(uTime * 38.0 + position.y * 16.0) * 0.045;
  }
` : swims === 'fish' ? `
  transformed.x += sin(uTime * 11.0 + float(gl_InstanceID) * 1.7 + position.z * 7.0) * 0.16 * clamp(0.12 - position.z, 0.0, 0.6);
` : '';
    const swaying = sway > 0 ? `
  #ifdef USE_INSTANCING
    vec2 root = instanceMatrix[3].xz;
    vec3 stands = (instanceMatrix * vec4(transformed, 1.0)).xyz;
  #else
    vec2 root = vec2(0.0);
    vec3 stands = transformed;
  #endif
    float reach = pow(clamp(position.y / ${sway.toFixed(2)}, 0.0, 1.2), 1.5);
    float phase = root.x * 0.35 + root.y * 0.27;
    vec2 bend = uCurrent * (1.6 + 0.6 * sin(uTime * 0.8 + phase)) + vec2(sin(uTime * 0.9 + phase + position.y * 0.35), cos(uTime * 0.7 + phase * 1.3 + position.y * 0.3)) * 0.34;
    vec2 away = stands.xz - uDiver.xz;
    float gap = length(away);
    bend += away / max(gap, 0.3) * smoothstep(4.2, 0.4, gap) * 1.7;
    vec3 push = vec3(bend.x, -0.12 * dot(bend, bend), bend.y) * reach;
  #ifdef USE_INSTANCING
    transformed += (push * mat3(instanceMatrix)) / dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz);
  #else
    transformed += push;
  #endif
` : '';
    shader.vertexShader = `uniform float uTime;\nuniform vec2 uCurrent;\nuniform vec3 uDiver;\nvarying vec3 vWater;\nvarying float vUp;\nvarying float vGlow;\n${glow > 0 ? 'attribute float aGlow;\n' : ''}${shader.vertexShader}`
      .replace('#include <begin_vertex>', `#include <begin_vertex>
${swimming}${swaying}
  vec4 inWater = vec4(transformed, 1.0);
  vec3 upward = objectNormal;
  #ifdef USE_INSTANCING
    inWater = instanceMatrix * inWater;
    upward = mat3(instanceMatrix) * upward;
  #endif
  vWater = (modelMatrix * inWater).xyz;
  vUp = normalize(mat3(modelMatrix) * upward).y;
  vGlow = ${glow > 0 ? 'aGlow' : '0.0'};`);
    shader.fragmentShader = `${floor ? 'uniform sampler2D uShade;\n' : ''}${FRAGMENT_HEAD}${shader.fragmentShader}`
      .replace('#include <color_fragment>', `#include <color_fragment>
${floor ? `  diffuseColor.rgb *= texture2D(uShade, vWater.xz / ${GROUND_SPAN.toFixed(1)} + 0.5).rgb;` : ''}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
${cut ? `
  {
    vec3 sight = uDiver - uEye;
    float t = clamp(dot(vWater - uEye, sight) / dot(sight, sight), 0.0, 0.96);
    float off = length(vWater - (uEye + sight * t));
    float grainy = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float near = smoothstep(12.5, 16.5, length(vWater - uEye));
    if (min(smoothstep(2.8, 4.6, off), near) + 0.06 < grainy) discard;
  }
` : ''}`)
      .replace('#include <opaque_fragment>', `
  float lit = causticAt(vWater.xz + vWater.y * 0.35) * uCaustic * ${caustic.toFixed(2)} * (0.25 + 0.75 * clamp(vUp, 0.0, 1.0));
  outgoingLight += diffuseColor.rgb * lit * mix(vec3(0.5, 1.25, 1.2), vec3(1.2, 0.5, 0.75), uTurn);
  outgoingLight += diffuseColor.rgb * vGlow * ${glow.toFixed(2)};
  // Water takes the red out of what lies deep, and leaves it in what stands tall.
  outgoingLight *= mix(vec3(0.74, 0.93, 1.02), vec3(1.04, 1.02, 0.98), clamp(vWater.y / 6.0, 0.0, 1.0));
  outgoingLight = min(outgoingLight, vec3(${BRIGHTEST.toFixed(1)}));
#include <opaque_fragment>`);
  };
  return material;
}
