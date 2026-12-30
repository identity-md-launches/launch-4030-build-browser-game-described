// How the moon jellies move. They hunt nothing. They drift on the current and
// turn toward any light: a planted lantern, or the place where the lamp went
// off. A kick shoves them aside. What they do to whoever touches them is in
// run.ts.
import { PENS, PEN_RADIUS, REACH } from './map';
import type { Lantern } from './lanterns';

export interface Jelly {
  x: number;
  z: number;
  vx: number;
  vz: number;
  /** In the basin. When false, `wait` counts down to its coming back, if it is wanted. */
  here: boolean;
  wait: number;
  /** Where its slow wandering and its pulse are in their cycle. */
  phase: number;
  /** 0 to 1 as it fades in at the rim. */
  shown: number;
  /** 1 just after it stung or was shoved, falling to 0. */
  stir: number;
}

export const MOST_JELLIES = 12;
/** How near is a touch: the diver's, and a seahorse's. */
export const STING_RANGE = 1.7;
export const SHY_RANGE = 1.9;
const SIGHT = 19;
/** They keep about this far apart, so they make a scatter and not a wall. */
const SPREAD = 8;

export class Bloom {
  readonly jellies: Jelly[] = Array.from({ length: MOST_JELLIES }, (_, i) => ({ x: 0, z: 0, vx: 0, vz: 0, here: false, wait: 0, phase: i * 1.7, shown: 0, stir: 0 }));
  wanted = 0;
  private lureX = 0;
  private lureZ = 0;
  private lureLeft = 0;

  reset(): void {
    this.wanted = 0;
    this.lureLeft = 0;
    for (const j of this.jellies) { j.here = false; j.wait = 0; j.shown = 0; j.stir = 0; }
  }

  get count(): number { return this.jellies.filter((j) => j.here).length; }

  /** The lamp went off here: for a few seconds they come to look. */
  lure(x: number, z: number): void { this.lureX = x; this.lureZ = z; this.lureLeft = 4.5; }

  /** Pushes away every jelly within reach. Returns how many moved. */
  shove(x: number, z: number, range: number, force: number): number {
    let moved = 0;
    for (const j of this.jellies) {
      if (!j.here) continue;
      const d = Math.hypot(j.x - x, j.z - z) || 0.01;
      if (d > range) continue;
      j.vx = ((j.x - x) / d) * force;
      j.vz = ((j.z - z) / d) * force;
      if (j.stir < 0.5) moved += 1;
      j.stir = 1;
    }
    return moved;
  }

  /** It bursts, and another drifts in from the rim after a while. */
  burst(j: Jelly): void { j.here = false; j.shown = 0; j.wait = 11; }

  private arrive(j: Jelly, x: number, z: number): void {
    // From the rim, well away from the diver.
    const away = Math.hypot(x, z) > 6 ? Math.atan2(-x, -z) : Math.random() * Math.PI * 2;
    const a = away + (Math.random() - 0.5) * 3.6;
    j.x = Math.sin(a) * (REACH - 1);
    j.z = Math.cos(a) * (REACH - 1);
    j.vx = -Math.sin(a);
    j.vz = -Math.cos(a);
    j.here = true;
    j.shown = 0;
  }

  step(dt: number, clock: number, diver: { x: number; z: number }, current: { x: number; z: number }, lanterns: readonly Lantern[]): void {
    this.lureLeft = Math.max(0, this.lureLeft - dt);
    this.jellies.forEach((j, i) => {
      if (!j.here) {
        if (i >= this.wanted) return;
        j.wait -= dt;
        if (j.wait <= 0) this.arrive(j, diver.x, diver.z);
        return;
      }
      j.shown = Math.min(1, j.shown + dt * 0.6);
      j.stir = Math.max(0, j.stir - dt * 1.4);
      // Its own drift: a slow wander that leans back toward the middle.
      const r = Math.hypot(j.x, j.z) || 1;
      let wx = Math.sin(clock * 0.13 + j.phase * 2.1) * 0.95 - (j.x / r) * Math.max(0, r - 33) * 0.14;
      let wz = Math.cos(clock * 0.11 + j.phase * 1.3) * 0.95 - (j.z / r) * Math.max(0, r - 33) * 0.14;
      // Light.
      let best = SIGHT;
      let tx = 0; let tz = 0; let pull = 0;
      for (const l of lanterns) {
        if (l.left <= 0) continue;
        const d = Math.hypot(l.x - j.x, l.z - j.z);
        if (d < best) { best = d; tx = l.x; tz = l.z; pull = 1.5; }
      }
      if (this.lureLeft > 0) {
        const d = Math.hypot(this.lureX - j.x, this.lureZ - j.z);
        if (d < SIGHT) { best = d; tx = this.lureX; tz = this.lureZ; pull = 2.1; }
      }
      if (pull > 0 && best > 0.8) {
        wx = wx * 0.3 + ((tx - j.x) / best) * pull;
        wz = wz * 0.3 + ((tz - j.z) / best) * pull;
      }
      for (const o of this.jellies) {
        if (o === j || !o.here) continue;
        const d = Math.hypot(j.x - o.x, j.z - o.z) || 0.01;
        if (d < SPREAD) { wx += ((j.x - o.x) / d) * (SPREAD - d) * 0.32; wz += ((j.z - o.z) / d) * (SPREAD - d) * 0.32; }
      }
      const ease = Math.min(1, dt * 1.6);
      j.vx += (wx - j.vx) * ease;
      j.vz += (wz - j.vz) * ease;
      j.x += (j.vx + current.x * 0.8) * dt;
      j.z += (j.vz + current.z * 0.8) * dt;
      // They keep off the pens, so a gate is never blocked for good.
      for (const pen of PENS) {
        const dx = j.x - pen.x;
        const dz = j.z - pen.z;
        const d = Math.hypot(dx, dz) || 0.01;
        const least = PEN_RADIUS + 3.2;
        if (d < least) { j.x = pen.x + (dx / d) * least; j.z = pen.z + (dz / d) * least; }
      }
      const out = Math.hypot(j.x, j.z);
      if (out > REACH) { j.x *= REACH / out; j.z *= REACH / out; }
    });
  }
}
