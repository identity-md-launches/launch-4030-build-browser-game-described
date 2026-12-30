// Building blocks for the models: a tube swept along any curve with a
// thickness of its own at each point, and a way to paint and join parts so a
// whole creature is one draw call.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** A tube through the points, `radii[i]` thick at point i, closed at both ends. */
export function sweep(points: THREE.Vector3[], radii: number[], sides = 8, rings = 0, flatten = 1): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const count = rings > 0 ? rings : (points.length - 1) * 3 + 1;
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const side = new THREE.Vector3();
  const at = new THREE.Vector3();
  curve.getTangent(0, tangent);
  normal.set(Math.abs(tangent.x) < 0.9 ? 1 : 0, 0, Math.abs(tangent.x) < 0.9 ? 0 : 1);
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    curve.getPoint(t, at);
    curve.getTangent(t, tangent);
    // Carry the last ring's direction along, so the tube never twists.
    normal.addScaledVector(tangent, -normal.dot(tangent)).normalize();
    side.crossVectors(tangent, normal);
    const f = t * (radii.length - 1);
    const a = Math.min(radii.length - 2, Math.floor(f));
    const r = radii[a] + (radii[a + 1] - radii[a]) * (f - a);
    for (let s = 0; s <= sides; s += 1) {
      const angle = (s / sides) * Math.PI * 2;
      const c = Math.cos(angle) * r * flatten;
      const d = Math.sin(angle) * r;
      position.push(at.x + normal.x * c + side.x * d, at.y + normal.y * c + side.y * d, at.z + normal.z * c + side.z * d);
      uv.push(s / sides, t * count * 0.12);
    }
  }
  const row = sides + 1;
  for (let i = 0; i < count - 1; i += 1) {
    for (let s = 0; s < sides; s += 1) {
      const a = i * row + s;
      index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
  for (const end of [0, count - 1]) {
    const middle = position.length / 3;
    curve.getPoint(end === 0 ? 0 : 1, at);
    position.push(at.x, at.y, at.z);
    uv.push(0.5, 0);
    for (let s = 0; s < sides; s += 1) {
      const a = end * row + s;
      if (end === 0) index.push(middle, a + 1, a); else index.push(middle, a, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** One part of a model: its shape in one colour, ready to join. `glow` is kept beside the colour for materials that use it. */
export function part(geometry: THREE.BufferGeometry, color: number, glow = 0): THREE.BufferGeometry {
  const plain = geometry.index ? geometry.toNonIndexed() : geometry;
  const count = plain.getAttribute('position').count;
  const c = new THREE.Color(color);
  const colors = new Float32Array(count * 3);
  const glows = new Float32Array(count).fill(glow);
  for (let i = 0; i < count; i += 1) { colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b; }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', plain.getAttribute('position'));
  out.setAttribute('normal', plain.getAttribute('normal'));
  out.setAttribute('uv', plain.getAttribute('uv'));
  out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  out.setAttribute('aGlow', new THREE.BufferAttribute(glows, 1));
  return out;
}

/** Shares the corners that are the same, so each is worked out once and not once for every face. */
export const weld = (g: THREE.BufferGeometry): THREE.BufferGeometry => mergeVertices(g, 1e-4);

export function join(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return weld(mergeGeometries(parts) ?? new THREE.BufferGeometry());
}

export const v = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

/** A boulder: a sphere pushed in and out by noise. */
export function boulder(seed: number, detail: number, rough: number, noise: (x: number, z: number) => number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.getAttribute('position');
  const uv: number[] = [];
  for (let i = 0; i < p.count; i += 1) {
    const x = p.getX(i); const y = p.getY(i); const z = p.getZ(i);
    const n = noise(x * 1.7 + seed * 7 + y * 1.1, z * 1.7 + y * 1.9 + seed) - 0.5 + (noise(x * 4.3 + y * 3 + seed, z * 4.3 - y * 2.7) - 0.5) * 0.4;
    const k = 1 + n * rough;
    p.setXYZ(i, x * k, y * k * 0.8, z * k);
  }
  // Each face takes the texture from the side it looks to, so it is never stretched.
  const a = new THREE.Vector3(); const b = new THREE.Vector3(); const c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const out = b.clone().sub(a).cross(c.clone().sub(a));
    const ax = Math.abs(out.x); const ay = Math.abs(out.y) * 1.3; const az = Math.abs(out.z);
    for (const at of [a, b, c]) {
      if (ay >= ax && ay >= az) uv.push(at.x * 0.5 + seed * 0.3, at.z * 0.5);
      else if (ax >= az) uv.push(at.z * 0.5, at.y * 0.5 + seed * 0.3);
      else uv.push(at.x * 0.5, at.y * 0.5 + seed * 0.7);
    }
  }
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  // The sphere's corners are not shared: smooth them by where they are.
  g.computeVertexNormals();
  const sums = new Map<string, THREE.Vector3>();
  const n = g.getAttribute('normal');
  const key = (i: number): string => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`;
  for (let i = 0; i < p.count; i += 1) {
    const at = key(i);
    const sum = sums.get(at) ?? new THREE.Vector3();
    sum.x += n.getX(i); sum.y += n.getY(i); sum.z += n.getZ(i);
    sums.set(at, sum);
  }
  for (let i = 0; i < p.count; i += 1) {
    const sum = sums.get(key(i));
    if (!sum) continue;
    const l = sum.length() || 1;
    n.setXYZ(i, sum.x / l, sum.y / l, sum.z / l);
  }
  return g;
}
