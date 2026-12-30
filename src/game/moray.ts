// How the moray looks: a long body that follows the path its head has taken,
// rippling as it goes, with a ribbon of fin along the back and a jaw that
// gapes as it rears.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Eel } from './eel';
import { join, part, v } from './shapes';
import { eelSurface } from './textures';
import { underwater } from './water';

export interface Moray { update(dt: number, clock: number, eel: Eel): void; reset(eel: Eel): void }

const RINGS = 56;
const SIDES = 12;
const LENGTH = 11;
const STEP = 0.2;
const TRAIL = Math.ceil((LENGTH + 2) / STEP);

/** Half the thickness of the body, `t` from 0 at the neck to 1 at the tail. */
const girth = (t: number): number => (0.5 + Math.sin(Math.min(1, t * 5) * Math.PI * 0.5) * 0.2) * Math.pow(1 - t, 0.55) + 0.02;

export function buildMoray(kit: Kit, scene: THREE.Scene): Moray {
  const skin = eelSurface(kit);
  const material = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 1.6, vertexColors: true, roughness: 0.36, metalness: 0.08, side: THREE.DoubleSide }), { caustic: 0.6 });

  const row = SIDES + 1;
  const finFrom = RINGS * row;
  const position = new Float32Array((finFrom + RINGS * 2) * 3);
  const uv = new Float32Array((finFrom + RINGS * 2) * 2);
  const color = new Float32Array((finFrom + RINGS * 2) * 3).fill(1);
  const index: number[] = [];
  for (let i = 0; i < RINGS; i += 1) {
    for (let s = 0; s <= SIDES; s += 1) {
      const k = i * row + s;
      uv[k * 2] = (s / SIDES) * 2;
      uv[k * 2 + 1] = (i / RINGS) * 9;
      if (i < RINGS - 1 && s < SIDES) index.push(k, k + row, k + 1, k + 1, k + row, k + row + 1);
    }
    for (let s = 0; s < 2; s += 1) {
      const k = finFrom + i * 2 + s;
      uv[k * 2] = s * 0.4;
      uv[k * 2 + 1] = (i / RINGS) * 9;
      const c = s === 0 ? 0.6 : 1.5;
      color[k * 3] = c; color[k * 3 + 1] = c; color[k * 3 + 2] = c * 0.6;
    }
    if (i < RINGS - 1) { const k = finFrom + i * 2; index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(position, 3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', positions);
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.setIndex(index);
  const body = new THREE.Mesh(geometry, material);
  body.castShadow = true;
  body.receiveShadow = true;
  body.frustumCulled = false;
  scene.add(body);

  // The head: skull, a hinged jaw, teeth and eyes.
  const head = new THREE.Group();
  const add = (g: THREE.BufferGeometry, to: THREE.Object3D): void => {
    const m = new THREE.Mesh(g, material);
    m.castShadow = true;
    m.receiveShadow = true;
    to.add(m);
  };
  const tooth = (x: number, y: number, z: number, down: boolean): THREE.BufferGeometry =>
    part(new THREE.ConeGeometry(0.045, 0.2, 5).rotateX(down ? Math.PI : 0).translate(x, y, z), 0xfff6e0);
  const skull = new THREE.SphereGeometry(0.62, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62);
  skull.scale(0.86, 0.85, 1.75);
  skull.translate(0, 0, 0.45);
  const upper: THREE.BufferGeometry[] = [part(skull, 0xffffff)];
  const lower: THREE.BufferGeometry[] = [];
  const chin = new THREE.SphereGeometry(0.5, 16, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  chin.scale(0.86, 0.6, 1.75);
  chin.translate(0, 0, 0.7);
  lower.push(part(chin, 0xd8c890));
  const tongue = new THREE.CircleGeometry(0.42, 14).rotateX(-Math.PI / 2);
  tongue.scale(0.86, 1, 1.75);
  tongue.translate(0, -0.01, 0.7);
  lower.push(part(tongue, 0xb8455a));
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 8 - 0.5) * 2.5;
    upper.push(tooth(Math.sin(a) * 0.4, -0.14, 0.62 + Math.cos(a) * 0.76, true));
    lower.push(tooth(Math.sin(a) * 0.35, 0.07, 0.7 + Math.cos(a) * 0.7, false));
  }
  for (const s of [-1, 1]) upper.push(part(new THREE.ConeGeometry(0.05, 0.22, 6).rotateX(0.9).translate(s * 0.2, 0.2, 1.42), 0xe8c860));
  add(join(upper), head);
  const jaw = new THREE.Group();
  jaw.position.set(0, -0.16, 0);
  add(join(lower), jaw);
  head.add(jaw);
  const eyeMaterial = underwater(new THREE.MeshStandardMaterial({ color: 0x201000, emissive: 0xffe03a, emissiveIntensity: 1.4, roughness: 0.45 }), { caustic: 0.2 });
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), eyeMaterial);
    eye.position.set(s * 0.36, 0.3, 1);
    head.add(eye);
  }
  scene.add(head);

  // Where the head has been, newest first, a fixed step apart.
  const trail: THREE.Vector3[] = Array.from({ length: TRAIL }, () => v(0, 0, 0));
  const now = v(0, 0, 0);
  const a = v(0, 0, 0);
  const b = v(0, 0, 0);
  const along = v(0, 0, 0);
  const across = v(0, 0, 0);
  let gape = 0;
  /** Frames for which it is drawn in its hole, so its shaders are ready before it comes out. */
  let warm = 3;
  head.traverse((o) => { o.frustumCulled = false; });
  const pathAt = (d: number, out: THREE.Vector3): THREE.Vector3 => {
    const first = now.distanceTo(trail[0]);
    if (d <= first) return out.copy(now).lerp(trail[0], first > 0.0001 ? d / first : 0);
    const f = (d - first) / STEP;
    const i = Math.min(TRAIL - 2, Math.floor(f));
    return out.copy(trail[i]).lerp(trail[i + 1], Math.min(1, f - i));
  };
  const reset = (eel: Eel): void => {
    now.set(eel.x, eel.y, eel.z);
    trail.forEach((p, i) => p.set(eel.x - Math.sin(eel.heading) * STEP * (i + 1), eel.y, eel.z - Math.cos(eel.heading) * STEP * (i + 1)));
  };
  return {
    reset,
    update(dt, clock, eel) {
      const jump = Math.hypot(eel.x - now.x, eel.z - now.z);
      if (jump > 3) reset(eel);
      now.set(eel.x, now.y + (eel.y - now.y) * Math.min(1, dt * 6), eel.z);
      while (now.distanceTo(trail[0]) > STEP) {
        const next = trail.pop();
        if (!next) break;
        next.copy(now).sub(trail[0]).setLength(STEP).add(trail[0]);
        trail.unshift(next);
      }
      for (let i = 0; i < RINGS; i += 1) {
        const t = i / (RINGS - 1);
        const d = t * LENGTH;
        pathAt(d, a);
        pathAt(d + 0.3, b);
        along.subVectors(a, b).setY(0);
        if (along.lengthSq() < 1e-6) along.set(Math.sin(eel.heading), 0, Math.cos(eel.heading));
        along.normalize();
        across.set(along.z, 0, -along.x);
        // The ripple grows toward the tail and runs faster with speed.
        const wave = Math.sin(d * 1.15 - clock * (3 + Math.abs(eel.speed) * 0.9)) * 0.6 * Math.min(1, t * 2.4);
        a.addScaledVector(across, wave);
        const r = girth(t);
        for (let s = 0; s <= SIDES; s += 1) {
          const angle = (s / SIDES) * Math.PI * 2;
          const k = (i * row + s) * 3;
          const side = Math.sin(angle) * r * 0.82;
          position[k] = a.x + across.x * side;
          position[k + 1] = a.y + Math.cos(angle) * r;
          position[k + 2] = a.z + across.z * side;
        }
        const k = (finFrom + i * 2) * 3;
        const tall = 0.34 * Math.sin(Math.PI * Math.min(1, 0.06 + t)) + 0.05;
        const lean = Math.sin(d * 2.2 - clock * 6) * 0.14;
        position[k] = a.x; position[k + 1] = a.y + r * 0.9; position[k + 2] = a.z;
        position[k + 3] = a.x + across.x * lean; position[k + 4] = a.y + r + tall; position[k + 5] = a.z + across.z * lean;
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();
      head.position.copy(now);
      head.rotation.y = eel.heading;
      const want = eel.state === 'rear' ? 0.75 : eel.state === 'strike' ? 0.95 : eel.state === 'carry' ? 0.3 : 0.1 + Math.sin(clock * 1.4) * 0.05;
      gape += (want - gape) * Math.min(1, dt * 12);
      jaw.rotation.x = gape;
      head.rotation.x = -gape * 0.4;
      eyeMaterial.emissiveIntensity = eel.state === 'rear' || eel.state === 'strike' ? 4.5 : 1.4;
      warm -= 1;
      body.visible = warm > 0 || (Math.hypot(eel.x, eel.z) < 62 && eel.state !== 'rest');
      head.visible = body.visible;
    },
  };
}
