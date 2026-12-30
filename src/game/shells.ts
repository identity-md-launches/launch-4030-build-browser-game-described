// How the giant clams look: two fluted shells on a hinge, a frilled mantle
// between them, and a pearl that shines only while there is one to take.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Clam } from './clams';
import { floorAt } from './map';
import { join, part, sweep, v } from './shapes';
import { coralSurface, glowTexture } from './textures';
import { underwater } from './water';

export interface Shells { update(dt: number, clock: number, clams: readonly Clam[]): void }

const SPREAD = 1.25;

/** One fluted half: a fan that opens toward +z from a hinge at the origin, `up` 1 for the lid and -1 for the base. */
function half(up: number): THREE.BufferGeometry {
  const across = 40;
  const along = 10;
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= along; i += 1) {
    const t = i / along;
    for (let k = 0; k <= across; k += 1) {
      const a = (k / across - 0.5) * 2 * SPREAD;
      const flute = Math.cos((a / SPREAD) * Math.PI * 5);
      const r = t * 1.7 * (0.82 + 0.18 * Math.cos(a * 1.1)) * (1 + flute * 0.07 * t);
      const y = Math.sin(Math.PI * Math.min(1, t * 0.86)) * 0.62 * Math.cos(a * 0.82) + flute * 0.08 * t;
      position.push(Math.sin(a) * r, y * up, Math.cos(a) * r);
      uv.push(k / across * 2, t * 2);
    }
  }
  const row = across + 1;
  for (let i = 0; i < along; i += 1) {
    for (let k = 0; k < across; k += 1) {
      const a = i * row + k;
      if (up > 0) index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1); else index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return part(g, 0xffffff);
}

/** The living lip of the clam: a wavy tube along the edge of the shell. */
function mantle(): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 30; i += 1) {
    const a = (i / 30 - 0.5) * 2 * SPREAD * 0.94;
    const flute = Math.cos((a / SPREAD) * Math.PI * 5);
    const r = 1.42 * (0.82 + 0.18 * Math.cos(a * 1.1)) * (1 + flute * 0.08);
    points.push(v(Math.sin(a) * r, 0.02 + flute * 0.1, Math.cos(a) * r));
  }
  return part(sweep(points, [0.08, 0.16, 0.18, 0.16, 0.08], 7, 90), 0xffffff, 0.8);
}

export function buildShells(kit: Kit, scene: THREE.Scene, clams: readonly Clam[]): Shells {
  const skin = coralSurface(kit);
  const shell = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 1.6, color: 0xe39a86, vertexColors: true, roughness: 0.55, side: THREE.DoubleSide }), { caustic: 0.8 });
  const lip = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 1, color: 0x2fb6c9, vertexColors: true, roughness: 0.35 }), { caustic: 0.4, glow: 0.7 });
  const flesh = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 1.2, color: 0x6a2f63, vertexColors: true, roughness: 0.4 }), { caustic: 0.3, glow: 0.5 });
  const nacre = underwater(new THREE.MeshStandardMaterial({ map: skin.map, color: 0xffffff, emissive: 0xfff2dc, emissiveIntensity: 1.5, roughness: 0.18, metalness: 0.1 }), { caustic: 0.2 });
  const glow = glowTexture(kit);
  const lid = half(1);
  const base = half(-1);
  const edge = mantle();
  const pearl = new THREE.SphereGeometry(0.3, 20, 14);
  const soft = part(new THREE.SphereGeometry(1, 24, 12).scale(1.02, 0.34, 0.68), 0xffffff, 0.12);
  const pool = new THREE.CircleGeometry(4.6, 32).rotateX(-Math.PI / 2);
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D): THREE.Mesh => {
    const out = new THREE.Mesh(g, m);
    out.castShadow = true;
    out.receiveShadow = true;
    to.add(out);
    return out;
  };
  const built = clams.map((c, i) => {
    const group = new THREE.Group();
    group.position.set(c.x, floorAt(c.x, c.z) + 0.42, c.z);
    // The mouth turns to the middle of the basin, and up toward the view.
    group.rotation.set(0, Math.atan2(-c.x, -c.z) + (i % 2 ? 0.5 : -0.4), 0);
    const body = new THREE.Group();
    body.position.z = -0.8;
    body.rotation.x = 0.12;
    body.scale.setScalar(1.55);
    group.add(body);
    mesh(base, shell, body);
    mesh(edge, lip, body);
    mesh(soft, flesh, body).position.set(0, -0.14, 0.72);
    const hinge = new THREE.Group();
    mesh(lid, shell, hinge);
    body.add(hinge);
    const gem = mesh(pearl, nacre, body);
    gem.position.set(0, 0.32, 0.85);
    const lightMaterial = new THREE.MeshBasicMaterial({ map: glow, color: 0xfff0d2, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const light = new THREE.Mesh(pool, lightMaterial);
    light.position.y = 0.16;
    group.add(light);
    scene.add(group);
    return { hinge, gem, lightMaterial, open: 0 };
  });
  return {
    update(dt, clock, all) {
      built.forEach((b, i) => {
        const c = all[i];
        // It eases open and snaps shut.
        b.open += (c.open - b.open) * Math.min(1, dt * (c.open > b.open ? 6 : 22));
        const shudder = c.shudder ? Math.sin(clock * 38) * 0.05 : 0;
        b.hinge.rotation.x = -(0.06 + b.open * 1.15 + shudder);
        b.gem.visible = c.pearl;
        const pull = c.prise * c.prise;
        b.gem.position.y = 0.32 + pull * 0.55 + (c.prise > 0 ? Math.sin(clock * 30) * 0.03 : 0);
        b.lightMaterial.opacity = c.pearl ? 0.1 + b.open * 0.22 + pull * 0.25 : 0;
      });
    },
  };
}
