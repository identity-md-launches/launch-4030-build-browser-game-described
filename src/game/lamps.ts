// How a planted lantern looks: a crook of driftwood with a pearl burning in a
// cage of coral, a ring on the sand where its guard ends, and light that
// gutters when jellies smother it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { LANTERN_GUARD, LANTERN_LIFE, type Lantern } from './lanterns';
import { floorAt } from './map';
import { join, part, sweep, v } from './shapes';
import { rippleShape } from './rings';
import { coralSurface, glowTexture } from './textures';
import { underwater } from './water';

export interface Lamps { update(dt: number, clock: number, lanterns: readonly Lantern[]): void }

export function buildLamps(kit: Kit, scene: THREE.Scene, count: number): Lamps {
  const skin = coralSurface(kit);
  const wood = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 1.2, color: 0xc7a988, vertexColors: true, roughness: 0.7 }), { caustic: 0.6 });
  const glow = glowTexture(kit);
  const pole = join([
    part(sweep([v(0, -0.4, 0), v(0.05, 0.9, 0.02), v(-0.04, 2.1, 0), v(0.12, 2.75, 0), v(0.46, 2.86, 0), v(0.6, 2.55, 0)], [0.13, 0.1, 0.085, 0.075, 0.06, 0.035], 8, 30), 0xffffff),
    ...[0, 1, 2, 3].map((i) => {
      const a = (i / 4) * Math.PI * 2;
      const s = Math.sin(a);
      const c = Math.cos(a);
      return part(sweep([v(0.6, 2.52, 0), v(0.6 + s * 0.36, 2.28, c * 0.36), v(0.6 + s * 0.3, 1.94, c * 0.3), v(0.6, 1.8, 0)], [0.035, 0.03, 0.03, 0.04], 5, 10), 0xffb7a0);
    }),
    ...[0, 1, 2, 3, 4].map((i) => part(new THREE.IcosahedronGeometry(0.24, 1).scale(1, 0.7, 1).translate(Math.sin(i * 1.26) * 0.28, 0.02, Math.cos(i * 1.26) * 0.28), 0xa8a2b0)),
  ]);
  const ringShape = rippleShape(0.86);
  const poolShape = new THREE.CircleGeometry(LANTERN_GUARD * 1.15, 48).rotateX(-Math.PI / 2);
  const pearl = new THREE.SphereGeometry(0.26, 16, 12);
  const built = Array.from({ length: count }, () => {
    const group = new THREE.Group();
    const post = new THREE.Mesh(pole, wood);
    post.castShadow = true;
    post.receiveShadow = true;
    const flame = underwater(new THREE.MeshStandardMaterial({ map: skin.map, color: 0x554422, emissive: 0xffd79a, emissiveIntensity: 3, roughness: 0.4 }), { caustic: 0.2 });
    const gem = new THREE.Mesh(pearl, flame);
    gem.position.set(0.6, 2.16, 0);
    const additive = (map: THREE.Texture | null, color: number): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const poolMaterial = additive(glow, 0xffc97e);
    const pool = new THREE.Mesh(poolShape, poolMaterial);
    pool.position.y = 0.3;
    const ringMaterial = additive(null, 0xffc98a);
    ringMaterial.vertexColors = true;
    const ring = new THREE.Mesh(ringShape, ringMaterial);
    ring.position.y = 0.5;
    group.add(post, gem, pool, ring);
    group.traverse((o) => { o.frustumCulled = false; });
    scene.add(group);
    // Kept in the scene at no strength, so lighting one never rebuilds the shaders.
    const light = new THREE.PointLight(0xffd095, 0, 17, 1.5);
    scene.add(light);
    return { group, post, flame, poolMaterial, ring, ringMaterial, light, shown: 0 };
  });
  /** Frames for which they are drawn out of sight, so their shaders are ready before the first is planted. */
  let warm = 3;
  return {
    update(dt, clock, lanterns) {
      warm -= 1;
      built.forEach((b, i) => {
        const l = lanterns[i];
        const lit = l.left > 0;
        b.shown += ((lit ? 1 : 0) - b.shown) * Math.min(1, dt * (lit ? 7 : 3));
        b.group.visible = b.shown > 0.02;
        if (!b.group.visible) {
          b.light.intensity = 0;
          b.group.visible = warm > 0;
          b.group.position.y = -60;
          return;
        }
        const y = floorAt(l.x, l.z);
        b.group.position.set(l.x, y, l.z);
        // It springs up as it is planted.
        const spring = lit ? 1 + Math.exp(-l.age * 5) * Math.cos(l.age * 16) * -1 : b.shown;
        b.post.scale.set(1, Math.max(0.02, spring), 1);
        const dying = lit ? Math.min(1, 0.35 + l.left / 6) : 0;
        const gutter = 1 - Math.min(0.55, l.smothered * 0.25) * (0.5 + 0.5 * Math.sin(clock * 21 + Math.sin(clock * 13) * 2));
        const power = b.shown * dying * gutter;
        b.flame.emissiveIntensity = 0.3 + power * 3.4;
        b.poolMaterial.opacity = power * 0.2;
        b.ring.scale.setScalar(LANTERN_GUARD * Math.min(1, 0.2 + l.age * 2.4));
        b.ringMaterial.opacity = b.shown * (0.2 + 0.5 * (l.left / LANTERN_LIFE)) * gutter;
        b.light.position.set(l.x + 0.6, y + 2.9, l.z);
        b.light.intensity = power * 13;
      });
    },
  };
}
