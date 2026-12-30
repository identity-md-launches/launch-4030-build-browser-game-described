// Specks that hang in the water all around the view and slide with the
// current. They are what tells the eye how deep the water is as the camera
// moves. The same few hundred points wrap round and round the camera's focus.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { makeRng } from './textures';

export interface Snow { update(dt: number, clock: number, focus: THREE.Vector3, current: { x: number; z: number }, viewHeight: number, fov: number): void }

const WIDE = 46;
const TALL = 17;

export function buildSnow(kit: Kit, scene: THREE.Scene): Snow {
  const count = kit.quality === 'low' ? 260 : 620;
  const rand = makeRng(77);
  const position = new Float32Array(count * 3);
  const look = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    position[i * 3] = rand() * WIDE;
    position[i * 3 + 1] = rand() * TALL;
    position[i * 3 + 2] = rand() * WIDE;
    look[i * 2] = 0.05 + Math.pow(rand(), 3) * 0.14;
    look[i * 2 + 1] = rand() * 6.28;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geometry.setAttribute('aLook', new THREE.BufferAttribute(look, 2));
  const uniforms = { uTime: { value: 0 }, uScale: { value: 600 }, uFocus: { value: new THREE.Vector3() }, uDrift: { value: new THREE.Vector2() } };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
attribute vec2 aLook;
uniform float uTime;
uniform float uScale;
uniform vec3 uFocus;
uniform vec2 uDrift;
varying float vShine;
void main() {
  vec3 box = vec3(${WIDE.toFixed(1)}, ${TALL.toFixed(1)}, ${WIDE.toFixed(1)});
  vec3 p = position + vec3(uDrift.x, -uTime * 0.12, uDrift.y) + vec3(sin(uTime * 0.4 + aLook.y), sin(uTime * 0.3 + aLook.y * 2.0), cos(uTime * 0.35 + aLook.y)) * 0.4;
  vec3 low = vec3(uFocus.x - box.x * 0.5, 0.0, uFocus.z - box.z * 0.5);
  p = low + mod(p - low, box);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float d = -mv.z;
  // Specks close to the eye go wide and faint, as out of focus ones do.
  float blur = smoothstep(16.0, 5.0, d);
  gl_PointSize = min(uScale * 0.05, (aLook.x + blur * 0.2) * uScale / max(0.5, d));
  vShine = (0.5 + 0.5 * sin(uTime * 0.9 + aLook.y * 3.0)) * mix(0.34, 0.06, blur) * smoothstep(1.5, 4.0, d) * exp(-0.0005 * d * d);
  gl_Position = projectionMatrix * mv;
}`,
    fragmentShader: `
varying float vShine;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.55, 0.95, 1.0) * vShine * smoothstep(1.0, 0.2, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 6;
  scene.add(points);
  return {
    update(dt, clock, focus, current, viewHeight, fov) {
      uniforms.uTime.value = clock;
      uniforms.uFocus.value.copy(focus);
      uniforms.uDrift.value.x = (uniforms.uDrift.value.x + current.x * dt * 1.5) % WIDE;
      uniforms.uDrift.value.y = (uniforms.uDrift.value.y + current.z * dt * 1.5) % WIDE;
      uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
    },
  };
}
