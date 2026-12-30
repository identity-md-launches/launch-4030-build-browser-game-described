// How the moon jellies look: a glassy bell that swells and closes, frilled
// arms and threads that trail a beat behind it, and a cold violet light, so
// they are never taken for a seahorse.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { MOST_JELLIES, type Jelly } from './jellies';
import { floorAt } from './map';
import { join, part, sweep, v, weld } from './shapes';
import { coralSurface, glowTexture } from './textures';
import { underwater } from './water';

export interface Medusae { update(clock: number, jellies: readonly Jelly[]): void }

export const JELLY_LIGHT = 0xb98cff;

/** A dome with a scalloped edge that tucks in underneath. */
function bellShape(): THREE.BufferGeometry {
  const profile = [
    new THREE.Vector2(0.5, 0.02), new THREE.Vector2(1.02, -0.1), new THREE.Vector2(1.2, -0.02), new THREE.Vector2(1.16, 0.2),
    new THREE.Vector2(0.98, 0.46), new THREE.Vector2(0.68, 0.66), new THREE.Vector2(0.34, 0.76), new THREE.Vector2(0.001, 0.79),
  ];
  const g = new THREE.LatheGeometry(profile, 32);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i += 1) {
    const a = Math.atan2(p.getX(i), p.getZ(i));
    const low = Math.max(0, 1 - p.getY(i) / 0.5);
    const k = 1 + Math.sin(a * 16) * 0.045 * low;
    p.setXYZ(i, p.getX(i) * k, p.getY(i) + Math.sin(a * 16) * 0.05 * low, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  // Clear in the middle, with pale ribs and a bright rim, so it reads as glass from above.
  const out = part(g, 0xffffff, 0.5);
  const at = out.getAttribute('position');
  const color = out.getAttribute('color');
  const shine = out.getAttribute('aGlow');
  for (let i = 0; i < at.count; i += 1) {
    const r = Math.min(1, Math.hypot(at.getX(i), at.getZ(i)) / 1.2);
    const rib = Math.pow(0.5 + 0.5 * Math.cos(Math.atan2(at.getX(i), at.getZ(i)) * 16), 2);
    const rim = Math.pow(r, 6);
    const k = 0.3 + rib * 0.35 * r + rim * 1.3;
    color.setXYZ(i, k * (1 + rim * 0.3), k * (0.75 + rim * 0.5), k * 1.15);
    shine.setX(i, 0.35 + rib * 0.4 * r + rim * 1.2);
  }
  return out;
}

/** What shows through the bell: four horseshoe rings, bright. */
function heartShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 4; i += 1) {
    const ring = new THREE.TorusGeometry(0.21, 0.075, 6, 14, Math.PI * 1.5).rotateX(-Math.PI / 2);
    const a = (i / 4) * Math.PI * 2;
    ring.rotateY(a + Math.PI * 0.25);
    ring.translate(Math.sin(a) * 0.36, 0.44, Math.cos(a) * 0.36);
    parts.push(part(ring, 0xffa6e2, 2.2));
  }
  return join(parts);
}

function trailShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const s = Math.sin(a);
    const c = Math.cos(a);
    parts.push(part(sweep([v(s * 0.14, 0.2, c * 0.14), v(s * 0.34, -0.35, c * 0.34), v(s * 0.16, -0.85, c * 0.16), v(s * 0.34, -1.35, c * 0.34)], [0.11, 0.15, 0.1, 0.015], 5, 12, 0.35), 0xffd2f2, 0.7));
  }
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    const long = 1.1 + (i % 3) * 0.4;
    const s = Math.sin(a);
    const c = Math.cos(a);
    parts.push(part(sweep([v(s * 1.1, 0, c * 1.1), v(s * 1.42 + c * 0.1, -long * 0.3, c * 1.42 - s * 0.1), v(s * 1.62 - c * 0.14, -long * 0.65, c * 1.62 + s * 0.14), v(s * 1.95 + c * 0.1, -long, c * 1.95 - s * 0.1)], [0.036, 0.03, 0.02, 0.006], 4, 10), 0xe6d2ff, 1.5));
  }
  return join(parts);
}

export function buildMedusae(kit: Kit, scene: THREE.Scene): Medusae {
  const skin = coralSurface(kit);
  const glass = underwater(new THREE.MeshStandardMaterial({
    map: skin.map, bumpMap: skin.bump, bumpScale: 0.5, color: 0xb48dff, vertexColors: true, roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false,
  }), { caustic: 0.35, glow: 0.9 });
  const flesh = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 0.8, color: 0xd6a6ff, vertexColors: true, roughness: 0.45, side: THREE.DoubleSide }), { caustic: 0.3, glow: 1.1 });
  const make = (g: THREE.BufferGeometry, m: THREE.Material, cast: boolean): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(g, m, MOST_JELLIES);
    mesh.castShadow = cast;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  };
  const trails = make(trailShape(), flesh, false);
  const hearts = make(heartShape(), flesh, false);
  const bells = make(weld(bellShape()), glass, true);
  bells.renderOrder = 2;

  const glow = glowTexture(kit);
  const pools = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, color: 0x9a6bff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }), MOST_JELLIES);
  pools.frustumCulled = false;
  scene.add(pools);
  // The reach of the sting, drawn on the sand.
  const edges = new THREE.InstancedMesh(new THREE.RingGeometry(0.94, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xc9a2ff, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }), MOST_JELLIES);
  edges.frustumCulled = false;
  scene.add(edges);

  /** Frames for which they are drawn though none is here, so their shaders are ready before the first arrives. */
  let warm = 3;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const flat = new THREE.Quaternion();
  const e = new THREE.Euler();
  const at = v(0, 0, 0);
  const size = v(1, 1, 1);
  return {
    update(clock, jellies) {
      warm -= 1;
      const shown = warm > 0 || jellies.some((j) => j.here);
      for (const mesh of [bells, hearts, trails, pools, edges]) mesh.visible = shown;
      if (!shown) return;
      jellies.forEach((j, i) => {
        const s = j.here ? j.shown * 1.15 : 0;
        const beat = clock * 2.1 + j.phase * 3;
        // Quick to close, slow to open.
        const squeeze = Math.pow(0.5 + 0.5 * Math.sin(beat), 3);
        const y = Math.max(0, floorAt(j.x, j.z)) + 2.5 + Math.sin(beat - 0.9) * 0.22;
        const shiver = j.stir * Math.sin(clock * 34 + i) * 0.16;
        q.setFromEuler(e.set(j.vz * 0.09 + shiver, clock * 0.15 + j.phase, -j.vx * 0.09 + shiver));
        at.set(j.x, y, j.z);
        size.set(s * (1.08 - squeeze * 0.24), s * (0.92 + squeeze * 0.3), s * (1.08 - squeeze * 0.24));
        bells.setMatrixAt(i, m.compose(at, q, size));
        hearts.setMatrixAt(i, m.compose(at, q, size));
        const late = Math.pow(0.5 + 0.5 * Math.sin(beat - 0.8), 2);
        size.set(s * (1.05 - late * 0.2), s * (0.85 + late * 0.35), s * (1.05 - late * 0.2));
        trails.setMatrixAt(i, m.compose(at, q, size));
        at.y = floorAt(j.x, j.z) + 0.24;
        size.setScalar(s * (3 + squeeze * 0.5 + j.stir * 1.5));
        pools.setMatrixAt(i, m.compose(at, flat, size));
        size.setScalar(s * 1.55);
        edges.setMatrixAt(i, m.compose(at, flat, size));
      });
      for (const mesh of [bells, hearts, trails, pools, edges]) mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
