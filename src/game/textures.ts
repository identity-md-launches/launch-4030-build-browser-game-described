// Every texture in the game is painted here, in code, when the game starts.
// Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so the reef is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise, size x size values from 0 to 1. */
export function fbmField(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    const cell = size / period;
    for (let y = 0; y < size; y += 1) {
      const fy = y / cell;
      const y0 = Math.floor(fy) % period;
      const y1 = (y0 + 1) % period;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = x / cell;
        const x0 = Math.floor(fx) % period;
        const x1 = (x0 + 1) % period;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * period + x0];
        const b = lattice[y0 * period + x1];
        const c = lattice[y1 * period + x0];
        const d = lattice[y1 * period + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    period *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

/** A colour texture and the relief that goes with it. */
export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

/** Paints a surface texel by texel: shade is 0 to 1, height is 0 to 1. */
function paint(kit: Kit, size: number, texel: (x: number, y: number, i: number) => [number, number, number, number]): Surface {
  const colour = kit.canvas2d(size, size);
  const relief = kit.canvas2d(size, size);
  const cc = context(colour);
  const rc = context(relief);
  const ci = cc.createImageData(size, size);
  const ri = rc.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const [r, g, b, h] = texel(x, y, i);
      ci.data[i * 4] = r * 255; ci.data[i * 4 + 1] = g * 255; ci.data[i * 4 + 2] = b * 255; ci.data[i * 4 + 3] = 255;
      const v = h * 255;
      ri.data[i * 4] = v; ri.data[i * 4 + 1] = v; ri.data[i * 4 + 2] = v; ri.data[i * 4 + 3] = 255;
    }
  }
  cc.putImageData(ci, 0, 0);
  rc.putImageData(ri, 0, 0);
  return { map: finish(colour, true, true), bump: finish(relief, true, false) };
}

/** Rippled sand with grains, shell grit and darker drifts. */
export function sandSurface(kit: Kit): Surface {
  const size = 512;
  const warp = fbmField(size, 4, 4, 5);
  const drift = fbmField(size, 3, 5, 17);
  const grain = fbmField(size, 128, 2, 29);
  const rand = makeRng(41);
  return paint(kit, size, (x, y, i) => {
    // Whole numbers of ripples, so the texture tiles.
    const ripple = 0.5 + 0.5 * Math.sin((y / size) * Math.PI * 2 * 9 + (warp[i] - 0.5) * 22 + Math.sin((x / size) * Math.PI * 2) * 1.6);
    const crest = Math.pow(ripple, 1.6);
    const grit = rand() > 0.994 ? 0.3 : 0;
    const faint = Math.min(1, Math.max(0, drift[i] * 2.6 - 0.75));
    const shade = 0.62 + crest * 0.26 * faint + (drift[i] - 0.5) * 0.34 + (grain[i] - 0.5) * 0.25 + grit;
    return [Math.min(1, shade * 0.98), Math.min(1, shade * 0.93), Math.min(1, shade * 0.82), Math.min(1, crest * 0.75 * faint + grain[i] * 0.25)];
  });
}

/** Reef rock: pitted slate with patches of pink and violet crust. */
export function rockSurface(kit: Kit): Surface {
  const size = 512;
  const body = fbmField(size, 4, 6, 71);
  const crust = fbmField(size, 5, 4, 83);
  const pits = fbmField(size, 32, 3, 97);
  return paint(kit, size, (_x, _y, i) => {
    const ridge = 1 - Math.abs(body[i] - 0.5) * 2;
    const hole = Math.max(0, 0.4 - pits[i]) * 1.1;
    const shade = Math.max(0.12, 0.1 + body[i] * 0.72 + ridge * 0.1 + (pits[i] - 0.5) * 0.3 - hole);
    let r = shade * 0.72; let g = shade * 0.78; let b = shade * 0.8;
    const c = Math.min(1, Math.max(0, (crust[i] - 0.54) * 5)) * 0.62;
    r += (shade * 1.0 - r) * c; g += (shade * 0.5 - g) * c; b += (shade * 0.66 - b) * c;
    const algae = Math.min(1, Math.max(0, (0.46 - crust[i]) * 5)) * 0.8;
    r += (shade * 0.42 - r) * algae; g += (shade * 0.66 - g) * algae; b += (shade * 0.4 - b) * algae;
    return [Math.min(1, r), Math.min(1, g), Math.min(1, b), Math.min(1, Math.max(0, body[i] * 0.8 + ridge * 0.2 - hole * 0.6))];
  });
}

/** Kelp blade: long veins, a pale midrib and worn edges. u runs across, v along. */
export function kelpSurface(kit: Kit): Surface {
  const size = 256;
  const blotch = fbmField(size, 4, 4, 113);
  const fine = fbmField(size, 64, 2, 127);
  return paint(kit, size, (x, y, i) => {
    const u = x / size;
    const rib = Math.exp(-Math.pow((u - 0.5) * 16, 2));
    const vein = 0.5 + 0.5 * Math.sin(u * Math.PI * 2 * 9 + Math.sin((y / size) * Math.PI * 4) * 1.4 + blotch[i] * 5);
    const shade = 0.55 + vein * 0.16 + rib * 0.3 + (blotch[i] - 0.5) * 0.5 + (fine[i] - 0.5) * 0.14;
    return [Math.min(1, shade), Math.min(1, shade * 0.98), Math.min(1, shade * 0.8), Math.min(1, vein * 0.5 + rib * 0.5)];
  });
}

/** Coral skin: small raised cups in rows. */
export function coralSurface(kit: Kit): Surface {
  const size = 256;
  const cells = 16;
  const rand = makeRng(131);
  const jitter = Array.from({ length: cells * cells * 2 }, () => 0.25 + rand() * 0.5);
  const tone = fbmField(size, 4, 3, 137);
  return paint(kit, size, (x, y, i) => {
    const fx = (x / size) * cells;
    const fy = (y / size) * cells;
    let near = 9;
    for (let oy = -1; oy <= 1; oy += 1) {
      for (let ox = -1; ox <= 1; ox += 1) {
        const gx = Math.floor(fx) + ox;
        const gy = Math.floor(fy) + oy;
        const k = (((gy + cells) % cells) * cells + ((gx + cells) % cells)) * 2;
        near = Math.min(near, Math.hypot(gx + jitter[k] - fx, gy + jitter[k + 1] - fy));
      }
    }
    const cup = near < 0.2 ? 0.25 : Math.max(0, 1 - near * 1.1);
    const shade = 0.42 + cup * 0.56 + (tone[i] - 0.5) * 0.5;
    return [Math.min(1, shade), Math.min(1, shade), Math.min(1, shade), Math.min(1, cup)];
  });
}

/** Brain coral: winding ridges with dark valleys between them. */
export function mazeSurface(kit: Kit): Surface {
  const size = 256;
  const a = fbmField(size, 4, 3, 311);
  const b = fbmField(size, 5, 3, 331);
  return paint(kit, size, (x, y, i) => {
    const wind = Math.sin((a[i] - 0.5) * 62 + Math.sin((x / size) * Math.PI * 2) * 1.2) * 0.5 + Math.sin((b[i] - 0.5) * 58 + Math.sin((y / size) * Math.PI * 2) * 1.2) * 0.5;
    const ridge = Math.min(1, Math.max(0, 0.5 + wind * 1.5));
    const shade = 0.34 + ridge * 0.6 + (b[i] - 0.5) * 0.2;
    return [Math.min(1, shade), Math.min(1, shade * 0.97), Math.min(1, shade * 0.95), ridge];
  });
}

/** Moray skin: dark olive with a net of pale yellow marks. */
export function eelSurface(kit: Kit): Surface {
  const size = 256;
  const a = fbmField(size, 8, 3, 151);
  const b = fbmField(size, 16, 3, 163);
  return paint(kit, size, (_x, _y, i) => {
    const net = Math.max(0, 1 - Math.abs(a[i] - 0.5) * 14);
    const spot = Math.min(1, Math.max(0, (b[i] - 0.58) * 10));
    const m = Math.min(1, net * 0.75 + spot);
    const shade = 0.75 + (b[i] - 0.5) * 0.6;
    return [(0.17 + m * 0.62) * shade, (0.15 + m * 0.5) * shade, (0.08 + m * 0.12) * shade, 0.35 + m * 0.4 + (b[i] - 0.5) * 0.3];
  });
}

/** Ringed plates, for the seahorses, and woven cloth, for the diver's suit. */
export function platedSurface(kit: Kit, rows: number, columns: number, seed: number): Surface {
  const size = 256;
  const tone = fbmField(size, 8, 3, seed);
  return paint(kit, size, (x, y, i) => {
    const row = Math.pow(0.5 + 0.5 * Math.cos((y / size) * Math.PI * 2 * rows), 3);
    const column = Math.pow(0.5 + 0.5 * Math.cos((x / size) * Math.PI * 2 * columns), 4);
    const raised = Math.max(row, column * 0.7);
    const shade = 0.62 + raised * 0.3 + (tone[i] - 0.5) * 0.3;
    return [Math.min(1, shade), Math.min(1, shade), Math.min(1, shade), Math.min(1, raised)];
  });
}

/** A soft round glow, white in the middle and clear at the edge. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.25, 'rgba(255, 255, 255, 0.55)');
  g.addColorStop(0.6, 'rgba(255, 255, 255, 0.13)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, true);
}

/** A shaft of light: bright down the middle, fading at the sides and both ends. */
export function shaftTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 256);
  const ctx = context(canvas);
  const image = ctx.createImageData(64, 256);
  for (let y = 0; y < 256; y += 1) {
    for (let x = 0; x < 64; x += 1) {
      const across = Math.pow(Math.sin((x / 63) * Math.PI), 2);
      const along = Math.pow(1 - y / 255, 0.8) * Math.min(1, y / 40);
      const i = (y * 64 + x) * 4;
      image.data[i] = 255; image.data[i + 1] = 255; image.data[i + 2] = 255;
      image.data[i + 3] = across * along * 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, false, true);
}
