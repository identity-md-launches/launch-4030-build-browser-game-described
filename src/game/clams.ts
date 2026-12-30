// Giant clams. A few hold a pearl at any time, and those open and close in
// turn. A pearl takes a second to prise loose. A diver still reaching in when
// the shell shuts is pinched.
import { CLAMS } from './map';

export interface Clam {
  readonly x: number;
  readonly z: number;
  pearl: boolean;
  /** 0 shut to 1 wide open. */
  open: number;
  /** 0 to 1: how far the pearl has been worked loose. */
  prise: number;
  /** About to shut. */
  shudder: boolean;
  clock: number;
}

export type ClamNews = 'none' | 'open' | 'pearl' | 'pinch';

const SHUT = 2.4;
const OPEN = 3.6;
const HINGE = 0.45;
export const REACH_IN = 2.5;
const PRISE = 0.95;
const PEARLS = 3;

export class Clams {
  readonly all: Clam[] = CLAMS.map((c) => ({ x: c.x, z: c.z, pearl: false, open: 0, prise: 0, shudder: false, clock: 0 }));
  /** The clam something last happened at. */
  at: Clam = this.all[0];
  private grow = 0;

  reset(): void {
    // The first is close by, and already opening. The rest are a different two each run.
    const others = this.all.slice(1).map((clam) => ({ clam, order: Math.random() })).sort((a, b) => a.order - b.order);
    this.all.forEach((c) => { c.pearl = c === this.all[0]; c.open = 0; c.prise = 0; c.shudder = false; c.clock = SHUT; });
    others.slice(0, PEARLS - 1).forEach((o) => { o.clam.pearl = true; o.clam.clock = Math.random() * SHUT; });
    this.grow = 0;
  }

  step(dt: number, x: number, z: number): ClamNews {
    let news: ClamNews = 'none';
    const held = this.all.filter((c) => c.pearl).length;
    if (held < PEARLS) {
      this.grow += dt;
      if (this.grow > 13) {
        this.grow = 0;
        const free = this.all.filter((c) => !c.pearl && c.open <= 0 && Math.hypot(c.x - x, c.z - z) > 12);
        const pick = free[Math.floor(Math.random() * free.length)];
        if (pick) { pick.pearl = true; pick.clock = 0; }
      }
    }
    for (const c of this.all) {
      if (!c.pearl) { c.open = Math.max(0, c.open - dt * 1.6); c.prise = 0; c.shudder = false; continue; }
      const near = Math.hypot(c.x - x, c.z - z) < REACH_IN;
      const was = c.clock;
      c.clock += dt;
      const t = c.clock - SHUT;
      if (was < SHUT && t >= 0 && news === 'none') { news = 'open'; this.at = c; }
      if (t >= OPEN) {
        c.clock = 0;
        c.open = 0;
        c.prise = 0;
        c.shudder = false;
        if (near) { news = 'pinch'; this.at = c; }
        continue;
      }
      c.shudder = t > OPEN - 1;
      c.open = t < 0 ? 0 : Math.min(1, t / HINGE) * (c.shudder ? 0.86 : 1);
      if (near && c.open > 0.6) {
        c.prise += dt / PRISE;
        if (c.prise >= 1) { c.pearl = false; c.prise = 0; news = 'pearl'; this.at = c; }
      } else c.prise = Math.max(0, c.prise - dt * 2);
    }
    return news;
  }
}
