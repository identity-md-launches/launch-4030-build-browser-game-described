// What is painted on the sea floor besides its sand: a soft dark patch under
// everything that stands on it, and pale swept paths from the middle of the
// basin to each pen. It is one picture laid over the whole floor, so things
// stay rooted at low quality too, where nothing casts a shadow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { CLAMS, PENS, PEN_RADIUS, GATE_HALF } from './map';

/** The floor the picture covers, in metres, centred on the middle of the basin. */
export const GROUND_SPAN = 110;

/** A dark patch: where, how far it reaches, and how dark its middle is, 0 to 1. */
export interface Patch { x: number; z: number; r: number; dark: number }

export function paintGround(kit: Kit, patches: readonly Patch[]): THREE.CanvasTexture {
  const size = kit.quality === 'low' ? 1024 : 2048;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  const k = size / GROUND_SPAN;
  const at = (n: number): number => (n + GROUND_SPAN / 2) * k;
  ctx.fillStyle = 'rgb(196, 204, 208)';
  ctx.fillRect(0, 0, size, size);
  const blob = (x: number, z: number, r: number, rgb: string, alpha: number): void => {
    const g = ctx.createRadialGradient(at(x), at(z), 0, at(x), at(z), r * k);
    g.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
    g.addColorStop(0.55, `rgba(${rgb}, ${(alpha * 0.62).toFixed(3)})`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(at(x) - r * k, at(z) - r * k, r * 2 * k, r * 2 * k);
  };
  // Paths worn pale by years of herding. They wander a little on the way.
  for (const pen of PENS) {
    for (let i = 0; i <= 30; i += 1) {
      const t = i / 30;
      const bow = Math.sin(t * Math.PI) * 2.4 + Math.sin(t * 9) * 0.5;
      const d = 3 + t * 25;
      blob(-Math.sin(pen.gate) * d + Math.cos(pen.gate) * bow, -Math.cos(pen.gate) * d - Math.sin(pen.gate) * bow, 2.1 + Math.sin(i * 2.7) * 0.6, '255, 250, 236', 0.2);
    }
    blob(pen.x, pen.z, PEN_RADIUS + 0.6, '255, 250, 236', 0.6);
    // The wall and its ribs.
    for (let i = 0; i < 40; i += 1) {
      const a = pen.gate + GATE_HALF + 0.02 + (i / 39) * (Math.PI * 2 - GATE_HALF * 2 - 0.04);
      blob(pen.x + Math.sin(a) * PEN_RADIUS, pen.z + Math.cos(a) * PEN_RADIUS, 1.15, '10, 20, 30', 0.5);
    }
  }
  for (const c of CLAMS) blob(c.x, c.z, 3.2, '10, 20, 30', 0.75);
  for (const p of patches) blob(p.x, p.z, p.r, '10, 20, 30', p.dark);
  const texture = new THREE.CanvasTexture(canvas);
  // Row 0 of the picture is the north edge of the floor.
  texture.flipY = false;
  texture.anisotropy = 4;
  return texture;
}
