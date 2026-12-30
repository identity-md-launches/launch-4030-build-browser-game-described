// The last look at each frame, at medium and high quality: a soft glow on
// everything bright, then water in front of the lens. That is a slow waver, a
// little colour split at the corners, cool shadows and warm lights, and dark
// edges. At low quality the frame is drawn straight to the screen.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';

export interface Lens {
  render(renderer: THREE.WebGLRenderer): void;
  /** `waver` 0 is still water, 1 is usual. `cold` 0 to 1 drains the warmth as the tide turns. */
  set(clock: number, waver: number, cold: number): void;
}

const uniforms = { tDiffuse: { value: null as THREE.Texture | null }, uTime: { value: 0 }, uWaver: { value: 1 }, uCold: { value: 0 } };

const lensMaterial = (): THREE.ShaderMaterial => new THREE.ShaderMaterial({
  uniforms,
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uWaver;
uniform float uCold;
varying vec2 vUv;
void main() {
  vec2 away = vUv - 0.5;
  float e = dot(away, away);
  vec2 wave = vec2(sin(vUv.y * 21.0 + uTime * 1.2) + sin(vUv.y * 8.0 - uTime * 0.7), cos(vUv.x * 17.0 + uTime * 0.9)) * 0.00065 * uWaver;
  vec2 at = vUv + wave;
  vec2 split = away * e * 0.012;
  vec3 c = texture2D(tDiffuse, at).rgb;
  c.r = texture2D(tDiffuse, at + split).r;
  c.b = texture2D(tDiffuse, at - split).b;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec3 graded = c * mix(vec3(0.8, 0.98, 1.16), vec3(1.1, 1.02, 0.92), smoothstep(0.02, 0.7, l));
  graded = mix(vec3(l), graded, 1.12);
  graded = mix(graded, vec3(l) * vec3(0.95, 0.85, 1.2), uCold * 0.3);
  graded *= 1.0 - smoothstep(0.1, 0.5, e) * 0.62;
  gl_FragColor = vec4(max(graded, 0.0), 1.0);
}`,
});

export function buildLens(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): Lens {
  let composer: EffectComposer | null = null;
  let builtFor = '';
  let sizedFor = '';
  const size = new THREE.Vector2();
  return {
    set(clock, waver, cold) { uniforms.uTime.value = clock; uniforms.uWaver.value = waver; uniforms.uCold.value = cold; },
    render(renderer) {
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      if (!composer || builtFor !== kit.quality) {
        composer?.dispose();
        builtFor = kit.quality;
        composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.62, 0.7, 0.9));
        composer.addPass(new ShaderPass(lensMaterial()));
        composer.addPass(new OutputPass());
        sizedFor = '';
      }
      const key = `${size.x}x${size.y}`;
      if (key !== sizedFor) { sizedFor = key; composer.setSize(size.x, size.y); }
      composer.render();
    },
  };
}
