// Lanterns, one for each pearl. A planted lantern gathers the seahorses around
// it and holds them still, whatever the water does, and the moray will not
// swim into its light. Jellies will: each one that reaches it burns it down
// faster.
import type { Jelly } from './jellies';

export interface Lantern {
  x: number;
  z: number;
  /** Seconds of light left. 0: the lantern is out. */
  left: number;
  /** Seconds since it was planted. */
  age: number;
  /** How many jellies are at it. */
  smothered: number;
}

export const LANTERN_LIFE = 24;
/** The moray keeps this far off. */
export const LANTERN_GUARD = 6.5;
/** Seahorses come to it from this far. */
export const LANTERN_GATHER = 16;
export const MOST_LANTERNS = 2;
export const MOST_PEARLS = 3;

export class Lanterns {
  readonly all: Lantern[] = Array.from({ length: MOST_LANTERNS }, () => ({ x: 0, z: 0, left: 0, age: 0, smothered: 0 }));

  reset(): void { for (const l of this.all) { l.left = 0; l.age = 0; l.smothered = 0; } }

  /** Plants one, in place of the one nearest its end if all are lit. */
  plant(x: number, z: number): void {
    let pick = this.all[0];
    for (const l of this.all) if (l.left < pick.left) pick = l;
    pick.x = x; pick.z = z; pick.left = LANTERN_LIFE; pick.age = 0; pick.smothered = 0;
  }

  /** The lit lantern whose light reaches this place, if any. */
  near(x: number, z: number, range: number): Lantern | null {
    let best = range;
    let found: Lantern | null = null;
    for (const l of this.all) {
      if (l.left <= 0) continue;
      const d = Math.hypot(l.x - x, l.z - z);
      if (d < best) { best = d; found = l; }
    }
    return found;
  }

  /** One step. Returns the lantern that has just gone out, or null. */
  step(dt: number, jellies: readonly Jelly[]): Lantern | null {
    let out: Lantern | null = null;
    for (const l of this.all) {
      if (l.left <= 0) continue;
      l.age += dt;
      l.smothered = jellies.filter((j) => j.here && Math.hypot(j.x - l.x, j.z - l.z) < 3.6).length;
      l.left -= dt * (1 + l.smothered * 0.8);
      if (l.left <= 0) { l.left = 0; out = l; }
    }
    return out;
  }
}
