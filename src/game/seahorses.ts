// How the seahorses look: one carved body drawn for all of them, each with its
// own colour and brightness, a pool of its light on the sand, and a soft halo
// that shows through the kelp.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Eel } from './eel';
import { FLOCK_SIZE, type Horse } from './flock';
import { floorAt, kelpAt } from './map';
import { join, part, sweep, v } from './shapes';
import { glowTexture, platedSurface } from './textures';
import { underwater } from './water';

export interface Seahorses {
  /** Height a seahorse swims at. */
  heightOf(horse: Horse, index: number, clock: number): number;
  colorOf(index: number): THREE.Color;
  update(dt: number, clock: number, horses: readonly Horse[], eels: readonly Eel[]): void;
}

const HUES = [0xffb648, 0xff7f9f, 0x58ecc8, 0xffe27a, 0x8fb4ff];

function seahorseShape(): THREE.BufferGeometry {
  // From the tip of the curled tail, up the belly, to the head. Facing +z.
  const spine = [
    v(0, -0.5, 0.2), v(0, -0.66, 0.26), v(0, -0.76, 0.12), v(0, -0.68, -0.06), v(0, -0.42, -0.1),
    v(0, -0.1, 0.0), v(0, 0.22, 0.08), v(0, 0.52, -0.02), v(0, 0.76, -0.04), v(0, 0.9, 0.12), v(0, 0.88, 0.26),
  ];
  const parts = [
    part(sweep(spine, [0.02, 0.05, 0.075, 0.1, 0.15, 0.25, 0.27, 0.17, 0.13, 0.17, 0.08], 10, 40), 0xffffff, 0.75),
    part(sweep([v(0, 0.88, 0.2), v(0, 0.83, 0.42), v(0, 0.8, 0.6)], [0.09, 0.055, 0.07], 7, 7), 0xfff4dd, 1),
    // The crown.
    ...[-0.5, 0, 0.5].map((a) => part(sweep([v(0, 0.98, 0.04), v(Math.sin(a) * 0.12, 1.14, 0.0), v(Math.sin(a) * 0.2, 1.24, -0.05)], [0.05, 0.035, 0.012], 5, 5), 0xfff4dd, 1.1)),
    // Knobs down the back.
    ...[0.55, 0.32, 0.08, -0.18, -0.42].map((y, i) => part(new THREE.ConeGeometry(0.05, 0.17, 5).rotateX(-Math.PI / 2).translate(0, y, -0.17 - Math.sin((i + 1) * 0.8) * 0.06), 0xfff4dd, 0.9)),
  ];
  const fin = new THREE.CircleGeometry(0.27, 10, -0.2, Math.PI + 0.4);
  fin.scale(1, 0.8, 1);
  fin.rotateY(-Math.PI / 2);
  fin.rotateX(-0.9);
  fin.translate(0, 0.16, -0.18);
  parts.push(part(fin, 0xe8fbff, 1.2));
  for (const side of [-1, 1]) {
    const small = new THREE.CircleGeometry(0.12, 8);
    small.rotateY(side * 1.1);
    small.translate(side * 0.16, 0.72, 0.02);
    parts.push(part(small, 0xe8fbff, 1.2));
    parts.push(part(new THREE.SphereGeometry(0.04, 8, 6).translate(side * 0.13, 0.94, 0.18), 0x0a0a12, 0));
  }
  return join(parts);
}

export function buildSeahorses(kit: Kit, scene: THREE.Scene): Seahorses {
  const plates = platedSurface(kit, 5, 6, 221);
  const material = underwater(new THREE.MeshStandardMaterial({ map: plates.map, bumpMap: plates.bump, bumpScale: 1.4, color: 0x8a8a8a, vertexColors: true, roughness: 0.38, metalness: 0.05, side: THREE.DoubleSide }), { caustic: 0.2, glow: 4.2, swims: 'seahorse' });
  const bodies = new THREE.InstancedMesh(seahorseShape(), material, FLOCK_SIZE);
  bodies.castShadow = true;
  bodies.frustumCulled = false;
  scene.add(bodies);

  const glow = glowTexture(kit);
  const pools = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false }), FLOCK_SIZE);
  pools.frustumCulled = false;
  scene.add(pools);

  const haloAt = new Float32Array(FLOCK_SIZE * 3);
  const haloColor = new Float32Array(FLOCK_SIZE * 3);
  const haloShape = new THREE.BufferGeometry();
  const haloPosition = new THREE.BufferAttribute(haloAt, 3);
  const haloTint = new THREE.BufferAttribute(haloColor, 3);
  haloShape.setAttribute('position', haloPosition);
  haloShape.setAttribute('color', haloTint);
  const halos = new THREE.Points(haloShape, new THREE.PointsMaterial({ map: glow, size: 6.4, vertexColors: true, transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
  halos.frustumCulled = false;
  halos.renderOrder = 4;
  scene.add(halos);

  const colors = Array.from({ length: FLOCK_SIZE }, (_, i) => new THREE.Color(HUES[i % HUES.length]));
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler(0, 0, 0, 'YXZ');
  const at = v(0, 0, 0);
  const size = v(1, 1, 1);
  const c = new THREE.Color();
  const heightOf = (h: Horse, i: number, clock: number): number => floorAt(h.x, h.z) + 1.7 + Math.sin(clock * 1.5 + i * 1.9) * 0.22;
  return {
    heightOf,
    colorOf: (i) => colors[i],
    update(_dt, clock, horses, eels) {
      horses.forEach((h, i) => {
        const shown = h.state !== 'gone' && h.state !== 'away';
        const y = h.state === 'held' ? (eels.find((eel) => eel.held === i)?.y ?? 1.5) + 0.1 : heightOf(h, i, clock);
        const speed = Math.hypot(h.vx, h.vz);
        at.set(h.x, y, h.z);
        const fright = h.panic > 0 || h.state === 'held' ? Math.sin(clock * 26 + i) * 0.2 : 0;
        // Upright at rest, leaning into the swim when moving.
        q.setFromEuler(e.set(0.38 + Math.min(0.85, speed * 0.2) + Math.sin(clock * 2.1 + i) * 0.06, h.heading, fright + Math.sin(clock * 1.7 + i * 2) * 0.08));
        size.setScalar(shown ? 1.5 : 0);
        bodies.setMatrixAt(i, m.compose(at, q, size));
        const bright = h.glow * (0.88 + Math.sin(clock * 3 + i * 1.3) * 0.12);
        bodies.setColorAt(i, c.copy(colors[i]).multiplyScalar(0.7 + bright * 0.75));
        at.y = floorAt(h.x, h.z) + 0.22;
        q.identity();
        size.setScalar(shown ? 2.8 + bright * 1.5 : 0);
        pools.setMatrixAt(i, m.compose(at, q, size));
        pools.setColorAt(i, c.copy(colors[i]).multiplyScalar((0.28 + bright * 0.45) * (h.state === 'penned' ? 0.35 : 1)));
        haloAt[i * 3] = h.x; haloAt[i * 3 + 1] = shown ? y + 0.2 : -50; haloAt[i * 3 + 2] = h.z;
        // Soft in the open, where the body is plain to see. Strong in kelp, where only the light gets out.
        c.copy(colors[i]).multiplyScalar(shown ? 0.13 + bright * 0.12 + kelpAt(h.x, h.z) * 0.45 : 0);
        if (h.state === 'penned') c.multiplyScalar(0.5);
        haloColor[i * 3] = c.r; haloColor[i * 3 + 1] = c.g; haloColor[i * 3 + 2] = c.b;
      });
      bodies.instanceMatrix.needsUpdate = true;
      pools.instanceMatrix.needsUpdate = true;
      if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
      if (pools.instanceColor) pools.instanceColor.needsUpdate = true;
      haloPosition.needsUpdate = true;
      haloTint.needsUpdate = true;
    },
  };
}
