// The place: the sea floor and the cliffs around it, boulders, kelp, coral,
// sea grass, fish, shafts of light, and the light itself. Everything that
// repeats is instanced.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { paintGround, type Patch } from './ground';
import { DENS, KELP, PENS, ROCKS, floorAt, noise } from './map';
import { boulder, join, part, sweep, v, weld } from './shapes';
import { coralSurface, kelpSurface, makeRng, mazeSurface, rockSurface, sandSurface, shaftTexture, type Surface } from './textures';
import { underwater, water } from './water';

export interface Reef {
  rock: Surface;
  rockMaterial: THREE.MeshStandardMaterial;
  /** `turn` runs 0 to 1 as the tide is about to turn. */
  update(dt: number, clock: number, focus: THREE.Vector3, turn: number, act: number): void;
}

/** The water in each act: slack, the bloom, the turn. */
const DEEP = [new THREE.Color(0x05283a), new THREE.Color(0x0a2050), new THREE.Color(0x171b4c)];
const TURNED = new THREE.Color(0x2b1836);

/** The light every surface reflects: bright water above, dark sand below, one pale moon. */
export function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 16);
  const p = dome.getAttribute('position');
  const colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) {
    const t = Math.min(1, Math.max(0, p.getY(i) / 40 + 0.5));
    colors[i * 3] = 0.03 + t * t * 0.25;
    colors[i * 3 + 1] = 0.08 + t * t * 0.95;
    colors[i * 3 + 2] = 0.1 + t * t * 1.05;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const pale = new THREE.MeshBasicMaterial();
  pale.color.setRGB(7, 11, 10);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 8), pale);
  moon.position.set(-5, 15, 6);
  scene.add(moon);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.05).texture;
  generator.dispose();
  return texture;
}

function instances(scene: THREE.Scene, geometry: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], colors: THREE.Color[], cast: boolean): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  colors.forEach((c, i) => mesh.setColorAt(i, c));
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

/** Side of a tile of scenery, in metres. */
const TILE = 34;

/** Scenery that stands still, in tiles, so what is out of view is not drawn. */
function scatter(scene: THREE.Scene, geometry: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], colors: THREE.Color[], cast: boolean): void {
  const shape = weld(geometry);
  const tiles = new Map<string, number[]>();
  matrices.forEach((m, i) => {
    const key = `${Math.round(m.elements[12] / TILE)} ${Math.round(m.elements[14] / TILE)}`;
    const tile = tiles.get(key);
    if (tile) tile.push(i); else tiles.set(key, [i]);
  });
  for (const tile of tiles.values()) {
    const mesh = instances(scene, shape, material, tile.map((i) => matrices[i]), tile.map((i) => colors[i]), cast);
    mesh.computeBoundingSphere();
    // Room for what sways past where it stands.
    if (mesh.boundingSphere) mesh.boundingSphere.radius += 2.5;
    mesh.frustumCulled = true;
  }
}

const turnY = new THREE.Quaternion();
const upY = new THREE.Vector3(0, 1, 0);
const placeAt = (x: number, y: number, z: number, turn: number, sx: number, sy = sx, sz = sx): THREE.Matrix4 =>
  new THREE.Matrix4().compose(v(x, y, z), turnY.setFromAxisAngle(upY, turn).clone(), v(sx, sy, sz));

/** One blade: a strip with a ruffled edge that starts at a point, reaches out along `turn` and bends down. */
function blade(from: THREE.Vector3, turn: number, length: number, width: number, droop: number, rise: number, color: number, rows = 5): THREE.BufferGeometry {
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= rows; i += 1) {
    const t = i / rows;
    const out = length * t;
    const y = from.y + rise * t - droop * t * t + Math.sin(t * 9 + turn * 3) * 0.05 * t;
    const half = width * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9)), 0.7) * 0.5 + 0.012;
    const ruffle = Math.sin(t * 13 + turn) * 0.07;
    for (const s of [-1, 1]) {
      position.push(from.x + Math.sin(turn) * out + Math.cos(turn) * half * s, y + ruffle * s, from.z + Math.cos(turn) * out - Math.sin(turn) * half * s);
      uv.push(s * 0.5 + 0.5, t * length * 0.5);
    }
  }
  for (let i = 0; i < rows; i += 1) { const a = i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return part(g, color);
}

const KELP_TALL = 6;

/** One plant of giant kelp: a stem, blades up its length with a float at each, and a crown spread under the surface. */
function kelpPlant(seed: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const stem: THREE.Vector3[] = [];
  for (let i = 0; i <= 5; i += 1) stem.push(v(Math.sin(i * 1.3 + seed) * 0.12 * i * 0.4, (i / 5) * KELP_TALL, Math.cos(i * 1.1 + seed) * 0.12 * i * 0.4));
  parts.push(part(sweep(stem, [0.1, 0.07, 0.06, 0.05, 0.035, 0.02], 4, 7), 0x9a8a44));
  const greens = [0x93a53f, 0xa89a3c, 0x7c9a45, 0xb5a548];
  const count = 12;
  for (let i = 0; i < count; i += 1) {
    const t = 0.12 + (i / count) * 0.86;
    const from = v(Math.sin(t * 6.5 + seed) * 0.24 * t, t * KELP_TALL, Math.cos(t * 5.5 + seed) * 0.24 * t);
    const turn = i * 2.4 + rand() * 0.6;
    parts.push(blade(from, turn, 1.35 + rand() * 0.8, 0.42 + rand() * 0.14, 0.9 + rand() * 0.5, 0.45, greens[i % 4], 4));
    if (i % 2 === 0) {
      const float = new THREE.OctahedronGeometry(0.1, 0);
      float.translate(from.x + Math.sin(turn) * 0.16, from.y + 0.05, from.z + Math.cos(turn) * 0.16);
      parts.push(part(float, 0xc9b45c));
    }
  }
  for (let i = 0; i < 5; i += 1) parts.push(blade(v(0, KELP_TALL * 0.985, 0), i * 1.26 + rand(), 2 + rand() * 0.9, 0.5, 0.35, 0.18, greens[(i + 1) % 4], 5));
  return join(parts);
}

function branchingCoral(seed: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const grow = (from: THREE.Vector3, dir: THREE.Vector3, length: number, radius: number, depth: number) => {
    const mid = from.clone().addScaledVector(dir, length * 0.55).add(v((rand() - 0.5) * 0.1, 0, (rand() - 0.5) * 0.1));
    const to = from.clone().addScaledVector(dir, length);
    parts.push(part(sweep([from, mid, to], [radius, radius * 0.85, radius * 0.6], 5, 4), depth === 0 ? 0xffffff : 0xd8c8c4));
    if (depth === 0) return;
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * Math.PI * 2 + rand() * 1.4;
      grow(to, v(Math.sin(a) * 0.75, 0.8 + rand() * 0.4, Math.cos(a) * 0.75).normalize(), length * 0.72, radius * 0.66, depth - 1);
    }
  };
  grow(v(0, -0.1, 0), v(0, 1, 0), 0.42, 0.13, 2);
  return join(parts);
}

function tubeSponge(seed: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 7; i += 1) {
    const h = 0.6 + rand() * 0.9;
    const w = 0.13 + rand() * 0.08;
    const profile = [new THREE.Vector2(w * 0.7, 0), new THREE.Vector2(w, h * 0.5), new THREE.Vector2(w * 1.25, h), new THREE.Vector2(w * 0.95, h * 1.02), new THREE.Vector2(w * 0.7, h * 0.7), new THREE.Vector2(0.01, h * 0.6)];
    const g = new THREE.LatheGeometry(profile, 9);
    const a = i * 0.9;
    g.rotateZ((rand() - 0.5) * 0.4);
    g.translate(Math.sin(a) * 0.35, 0, Math.cos(a) * 0.35);
    parts.push(part(g, 0xffffff));
  }
  return join(parts);
}

function tableCoral(): THREE.BufferGeometry {
  const profile = [new THREE.Vector2(0.18, 0), new THREE.Vector2(0.14, 0.4), new THREE.Vector2(0.5, 0.62), new THREE.Vector2(1.1, 0.74), new THREE.Vector2(1.18, 0.8), new THREE.Vector2(0.98, 0.85), new THREE.Vector2(0.55, 0.8), new THREE.Vector2(0.01, 0.74)];
  const g = new THREE.LatheGeometry(profile, 36);
  const p = g.getAttribute('position');
  for (let i = 0; i < p.count; i += 1) {
    const a = Math.atan2(p.getX(i), p.getZ(i));
    const k = 1 + Math.sin(a * 5) * 0.09 + Math.sin(a * 3 + 1) * 0.1;
    const r = Math.hypot(p.getX(i), p.getZ(i));
    p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k);
    if (r > 0.4) p.setY(i, p.getY(i) + Math.cos(a * 18) * 0.035 * r + Math.sin(a * 4) * 0.06 * r);
  }
  g.computeVertexNormals();
  // Dark at the heart, pale where it grows at the rim.
  const out = part(g, 0xffffff);
  const at = out.getAttribute('position');
  const color = out.getAttribute('color');
  for (let i = 0; i < at.count; i += 1) {
    const r = Math.hypot(at.getX(i), at.getZ(i));
    const shade = 0.42 + Math.min(1, r / 1.2) * 0.4 + Math.max(0, r - 0.98) * 2.6 + Math.sin(r * 30) * 0.09;
    color.setXYZ(i, shade, shade, shade);
  }
  return out;
}

function fishShape(): THREE.BufferGeometry {
  const body = part(sweep([v(0, 0, -0.3), v(0, 0.01, -0.1), v(0, 0, 0.12), v(0, 0, 0.3)], [0.02, 0.09, 0.1, 0.02], 6, 8, 0.5), 0xffffff);
  const tail = blade(v(0, 0, -0.27), Math.PI, 0.2, 0.22, 0, 0, 0xe0e8ff, 2);
  tail.rotateZ(Math.PI / 2);
  return join([body, tail]);
}

export function buildReef(kit: Kit, scene: THREE.Scene): Reef {
  const rand = makeRng(2024);
  const detail = kit.quality === 'low' ? 0.5 : kit.quality === 'medium' ? 0.8 : 1;

  // ---- light and water ------------------------------------------------------
  const fog = new THREE.FogExp2(DEEP[0].getHex(), 0.0155);
  scene.fog = fog;
  const back = DEEP[0].clone();
  const water3 = DEEP[0].clone();
  const patches: Patch[] = [];
  scene.background = back;
  const sky = new THREE.HemisphereLight(0x69b4e6, 0x12303c, 0.62);
  scene.add(sky);
  const moon = new THREE.DirectionalLight(0xa8d8ff, 2.1);
  moon.castShadow = true;
  const map = kit.quality === 'high' ? 2048 : 1024;
  moon.shadow.mapSize.set(map, map);
  moon.shadow.camera.left = -26; moon.shadow.camera.right = 26;
  moon.shadow.camera.top = 26; moon.shadow.camera.bottom = -26;
  moon.shadow.camera.near = 1; moon.shadow.camera.far = 80;
  moon.shadow.bias = -0.0008;
  moon.shadow.normalBias = 0.06;
  scene.add(moon, moon.target);

  // ---- the sea floor --------------------------------------------------------
  const sand = sandSurface(kit);
  const size = 150;
  const cells = kit.quality === 'low' ? 110 : 170;
  const ground = new THREE.PlaneGeometry(size, size, cells, cells);
  ground.rotateX(-Math.PI / 2);
  const gp = ground.getAttribute('position');
  const gc = new Float32Array(gp.count * 3);
  const guv = ground.getAttribute('uv');
  const pale = new THREE.Color(0xd8cda9);
  const drift = new THREE.Color(0x8fa79c);
  const litter = new THREE.Color(0x4d5a3a);
  const cliff = new THREE.Color(0x5a5f6e);
  const c = new THREE.Color();
  for (let i = 0; i < gp.count; i += 1) {
    const x = gp.getX(i); const z = gp.getZ(i);
    gp.setY(i, floorAt(x, z));
    guv.setXY(i, x * 0.11, z * 0.11);
    c.copy(pale).lerp(drift, Math.min(1, Math.max(0, noise(x * 0.12 + 40, z * 0.12) * 1.7 - 0.45)));
    let under = 0;
    for (const k of KELP) under = Math.max(under, Math.min(1, Math.max(0, (k.r + 1.5 - Math.hypot(x - k.x, z - k.z)) / 3)));
    c.lerp(litter, under * 0.75);
    c.lerp(cliff, Math.min(1, Math.max(0, (Math.hypot(x, z) - 41 + noise(x * 0.3, z * 0.3) * 3) / 4)));
    gc[i * 3] = c.r; gc[i * 3 + 1] = c.g; gc[i * 3 + 2] = c.b;
  }
  ground.setAttribute('color', new THREE.BufferAttribute(gc, 3));
  ground.computeVertexNormals();
  const floor = new THREE.Mesh(ground, underwater(new THREE.MeshStandardMaterial({ map: sand.map, bumpMap: sand.bump, bumpScale: 1.3, vertexColors: true, roughness: 0.9, metalness: 0 }), { caustic: 0.62, floor: true }));
  floor.receiveShadow = true;
  // Drawn after everything that stands on it, so what they hide is never worked out.
  floor.renderOrder = 1;
  scene.add(floor);

  // ---- rock -----------------------------------------------------------------
  const rock = rockSurface(kit);
  const rockMaterial = underwater(new THREE.MeshStandardMaterial({ map: rock.map, bumpMap: rock.bump, bumpScale: 2.6, color: 0xb9c0cc, roughness: 0.84, metalness: 0.02 }), { caustic: 0.7 });
  const shapes = [1, 2, 3].map((seed) => boulder(seed, 3, 0.75, noise));
  const rocks: THREE.Matrix4[][] = [[], [], []];
  const tints: THREE.Color[][] = [[], [], []];
  const addRock = (x: number, z: number, r: number, squash: number, sink: number) => {
    const k = Math.floor(rand() * 3);
    if (Math.hypot(x, z) < 50) patches.push({ x, z, r: r * 1.75, dark: 0.85 });
    rocks[k].push(placeAt(x, floorAt(x, z) - r * sink, z, rand() * 6.28, r, r * squash, r * (0.85 + rand() * 0.3)));
    tints[k].push(new THREE.Color().setHSL(0.52 + rand() * 0.2, 0.12, 0.62 + rand() * 0.25));
  };
  for (const r of ROCKS) {
    addRock(r.x, r.z, r.r * 1.08, 1.15, 0.15);
    addRock(r.x + r.r * 0.95, r.z + r.r * 0.5, r.r * 0.45, 0.8, 0.1);
    addRock(r.x - r.r * 0.8, r.z + r.r * 0.75, r.r * 0.35, 0.8, 0.1);
  }
  // The rim, open only at the moray's holes.
  for (let i = 0; i < 96; i += 1) {
    const a = (i / 96) * Math.PI * 2 + rand() * 0.04;
    const holed = DENS.some((d) => Math.abs(Math.atan2(Math.sin(a - d.angle), Math.cos(a - d.angle))) < 0.085);
    const r = 44.6 + rand() * 2.6;
    if (!holed) addRock(Math.sin(a) * r, Math.cos(a) * r, 2 + rand() * 1.9, 0.9 + rand() * 0.6, 0.25);
    const far = 50 + rand() * 7;
    addRock(Math.sin(a) * far, Math.cos(a) * far, 2.4 + rand() * 3, 0.8 + rand() * 0.6, 0.2);
  }
  // A lintel over each hole.
  for (const d of DENS) {
    for (const [side, up, r] of [[-3, 0.4, 2], [3, 0.4, 2], [-1.7, 3.1, 1.7], [1.7, 3.1, 1.7], [0, 3.8, 1.6]]) {
      const x = Math.sin(d.angle) * 44.4 + Math.cos(d.angle) * side;
      const z = Math.cos(d.angle) * 44.4 - Math.sin(d.angle) * side;
      rocks[1].push(placeAt(x, up, z, side, r, r, r));
      tints[1].push(new THREE.Color(0x8c86a0));
    }
    const dark = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), new THREE.MeshStandardMaterial({ color: 0x020608, map: rock.map, roughness: 1, envMapIntensity: 0 }));
    dark.position.set(Math.sin(d.angle) * 45.4, 1.6, Math.cos(d.angle) * 45.4);
    dark.lookAt(0, 1.6, 0);
    scene.add(dark);
  }
  shapes.forEach((g, i) => scatter(scene, g, rockMaterial, rocks[i], tints[i], true));

  // ---- kelp -----------------------------------------------------------------
  const kelpSkin = kelpSurface(kit);
  const kelpMaterial = underwater(new THREE.MeshStandardMaterial({
    map: kelpSkin.map, bumpMap: kelpSkin.bump, bumpScale: 1.2, vertexColors: true, side: THREE.DoubleSide, roughness: 0.48, metalness: 0,
  }), { sway: KELP_TALL, cutaway: true, caustic: 0.8 });
  const plants: THREE.Matrix4[][] = [[], []];
  const plantTints: THREE.Color[][] = [[], []];
  for (const k of KELP) {
    const wanted = Math.round(k.r * k.r * 0.8 * detail);
    for (let i = 0; i < wanted; i += 1) {
      const r = Math.sqrt((i + 0.5) / wanted) * k.r;
      const a = i * 2.39996 + rand() * 0.5;
      const x = k.x + Math.sin(a) * r;
      const z = k.z + Math.cos(a) * r;
      const tall = 0.72 + rand() * 0.42 - (r / k.r) * 0.16;
      const which = i % 2;
      patches.push({ x, z, r: 1.7, dark: 0.26 });
      plants[which].push(placeAt(x, floorAt(x, z) - 0.1, z, rand() * 6.28, tall));
      plantTints[which].push(new THREE.Color().setHSL(0.17 + rand() * 0.1, 0.35 + rand() * 0.25, 0.55 + rand() * 0.25));
    }
  }
  [11, 23].forEach((seed, i) => scatter(scene, kelpPlant(seed), kelpMaterial, plants[i], plantTints[i], true));

  // ---- sea grass ------------------------------------------------------------
  const grass: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 6; i += 1) grass.push(blade(v(Math.sin(i * 2) * 0.1, 0, Math.cos(i * 2) * 0.1), i * 1.05, 0.28 + (i % 3) * 0.12, 0.09, -0.1, 0.7 + (i % 2) * 0.3, i % 2 ? 0x7db08a : 0x4a9088, 3));
  const tufts: THREE.Matrix4[] = [];
  const tuftTints: THREE.Color[] = [];
  const blades = Math.round(1500 * detail);
  for (let i = 0; i < blades * 4 && tufts.length < blades; i += 1) {
    const a = rand() * 6.28;
    const r = Math.sqrt(rand()) * 42;
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    if (noise(x * 0.14 + 80, z * 0.14) < 0.52) continue;
    if (PENS.some((p) => Math.hypot(x - p.x, z - p.z) < 6.6)) continue;
    patches.push({ x, z, r: 0.75, dark: 0.3 });
    tufts.push(placeAt(x, floorAt(x, z) - 0.05, z, rand() * 6.28, 0.7 + rand() * 0.8));
    tuftTints.push(new THREE.Color().setHSL(0.34 + rand() * 0.18, 0.34, 0.46 + rand() * 0.24));
  }
  scatter(scene, join(grass), underwater(new THREE.MeshStandardMaterial({ map: kelpSkin.map, bumpMap: kelpSkin.bump, vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 }), { sway: 1.6, caustic: 0.7 }), tufts, tuftTints, false);

  // ---- coral ----------------------------------------------------------------
  const skin = coralSurface(kit);
  const coralMaterial = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 3.2, vertexColors: true, roughness: 0.62, side: THREE.DoubleSide }), { caustic: 0.8 });
  const maze = mazeSurface(kit);
  const mazeMaterial = underwater(new THREE.MeshStandardMaterial({ map: maze.map, bumpMap: maze.bump, bumpScale: 4, vertexColors: true, roughness: 0.7 }), { caustic: 0.7 });
  const brain = boulder(9, 4, 0.22, noise);
  brain.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from(brain.getAttribute('uv').array, (n) => n * 1.5), 2));
  const kinds = [branchingCoral(5), tubeSponge(8), tableCoral(), part(brain, 0xffffff)];
  const hues = [0xe8644e, 0xe09a4c, 0xc9568f, 0x8f5f9c, 0xcfae58, 0x3fa8a0];
  const corals: THREE.Matrix4[][] = kinds.map(() => []);
  const coralTints: THREE.Color[][] = kinds.map(() => []);
  const addCoral = (x: number, z: number, s: number) => {
    const k = Math.floor(rand() * kinds.length);
    patches.push({ x, z, r: s * (k === 0 ? 0.9 : k === 1 ? 1 : 1.5), dark: 0.7 });
    corals[k].push(placeAt(x, floorAt(x, z) - 0.05, z, rand() * 6.28, s * (k === 3 ? 0.7 : 1)));
    coralTints[k].push(new THREE.Color(hues[Math.floor(rand() * hues.length)]).multiplyScalar(0.8 + rand() * 0.3));
  };
  for (const r of ROCKS) for (let i = 0; i < 6; i += 1) { const a = rand() * 6.28; const d = r.r + 0.5 + rand() * 1.4; addCoral(r.x + Math.sin(a) * d, r.z + Math.cos(a) * d, 0.7 + rand() * 0.8); }
  for (let i = 0; i < 90 * detail; i += 1) {
    const a = rand() * 6.28;
    if (DENS.some((d) => Math.hypot(Math.sin(a) * 42 - d.x, Math.cos(a) * 42 - d.z) < 4)) continue;
    const r = 39.5 + rand() * 4;
    addCoral(Math.sin(a) * r, Math.cos(a) * r, 0.9 + rand() * 1.2);
  }
  for (const p of PENS) {
    for (let i = 0; i < 14; i += 1) {
      const a = p.gate + 0.95 + (i / 13) * (Math.PI * 2 - 1.9);
      const r = 6.7 + rand() * 1.3;
      addCoral(p.x + Math.sin(a) * r, p.z + Math.cos(a) * r, 0.7 + rand() * 0.7);
    }
  }
  kinds.forEach((g, i) => scatter(scene, g, i === 3 ? mazeMaterial : coralMaterial, corals[i], coralTints[i], true));

  water.uShade.value = paintGround(kit, patches);

  // ---- fish -----------------------------------------------------------------
  const fishCount = Math.round(66 * detail);
  const fish = instances(scene, fishShape(), underwater(new THREE.MeshStandardMaterial({ map: skin.map, vertexColors: true, roughness: 0.3, metalness: 0.5, side: THREE.DoubleSide }), { caustic: 0.7, swims: 'fish' }),
    Array.from({ length: fishCount }, () => new THREE.Matrix4()), Array.from({ length: fishCount }, (_, i) => new THREE.Color([0xffc65a, 0x7fd0ff, 0xff8fa0][i % 3])), true);

  // ---- shafts of light ------------------------------------------------------
  const shaft = new THREE.PlaneGeometry(3.4, 26);
  shaft.translate(0, 13, 0);
  const cross = join([part(shaft.clone(), 0xffffff), part(shaft.clone().rotateY(Math.PI / 2), 0xffffff)]);
  const shaftMaterial = new THREE.MeshBasicMaterial({ map: shaftTexture(kit), color: 0x7fd0ff, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const shafts = new THREE.InstancedMesh(cross, shaftMaterial, 16);
  shafts.frustumCulled = false;
  const tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.24, 0, 0.2));
  for (let i = 0; i < 16; i += 1) {
    const a = i * 2.4;
    const r = 6 + Math.sqrt(i / 16) * 34;
    const s = 0.8 + rand() * 1.1;
    shafts.setMatrixAt(i, new THREE.Matrix4().compose(v(Math.sin(a) * r, -1, Math.cos(a) * r), tilt, v(s, 1, s)));
  }
  scene.add(shafts);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const one = v(1, 1, 1);
  const at = v(0, 0, 0);
  return {
    rock, rockMaterial,
    update(dt, clock, focus, turn, act) {
      water.uTime.value = clock;
      water.uTurn.value = turn;
      // The shadow box follows the player, a whole step at a time so the edges do not crawl.
      const step = 52 / map * 4;
      const fx = Math.round(focus.x / step) * step;
      const fz = Math.round(focus.z / step) * step;
      moon.target.position.set(fx, 0, fz);
      moon.position.set(fx - 13, 38, fz + 15);
      water3.lerp(DEEP[Math.max(0, Math.min(2, act))], Math.min(1, dt * 0.5));
      fog.color.copy(water3).lerp(TURNED, turn * 0.8);
      back.copy(fog.color);
      moon.intensity = 2.1 - turn * 0.6;
      shaftMaterial.opacity = 0.075 + Math.sin(clock * 0.4) * 0.015;
      for (let i = 0; i < fishCount; i += 1) {
        const school = i % 3;
        const n = Math.floor(i / 3);
        const a = clock * (0.13 + school * 0.03) * (school === 1 ? -1 : 1) + school * 2.2 + n * 0.028 + Math.sin(n * 7) * 0.03;
        const r = 19 + school * 7 + Math.sin(a * 3 + school) * 5 + Math.sin(n * 3.7) * 1.3;
        at.set(Math.sin(a) * r, 3.6 + school * 0.7 + Math.sin(n * 5.1 + clock * 0.6) * 0.6, Math.cos(a) * r);
        const dir = school === 1 ? -1 : 1;
        q.setFromEuler(e.set(0, a + (Math.PI / 2) * dir + Math.sin(clock * 9 + n) * 0.16 - Math.cos(a * 3 + school) * 0.5 * dir, 0));
        fish.setMatrixAt(i, m.compose(at, q, one));
      }
      fish.instanceMatrix.needsUpdate = true;
    },
  };
}
