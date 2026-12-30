// How the moray hunts. It rests inside the rim, comes out for the seahorse
// that has strayed furthest from company, circles in, rears back, and
// strikes. What it catches it carries home, and until it gets there a flash
// of the lamp makes it let go. It will not swim into a lantern's light.
import { DENS, floorAt, kelpAt, resolve, turnTo } from './map';
import type { Horse } from './flock';
import { LANTERN_GUARD, type Lantern } from './lanterns';

export type EelState = 'rest' | 'seek' | 'rear' | 'strike' | 'carry' | 'flee';

export interface EelPrey { readonly diverX: number; readonly diverZ: number; readonly diverSafe: boolean }

/** What the eel did in a step, for the run to act on. */
export type EelNews = 'none' | 'out' | 'rear' | 'strike' | 'caught' | 'bit' | 'swallowed';

export const DIVER = -1;
const NOBODY = -2;
/** How far inside the rim it rests: past the cliffs, out of sight. */
const INNER = 53;

const lit = (lanterns: readonly Lantern[], x: number, z: number): boolean => lanterns.some((l) => l.left > 0 && Math.hypot(l.x - x, l.z - z) < LANTERN_GUARD);

export class Eel {
  x = 0;
  z = 0;
  heading = 0;
  state: EelState = 'rest';
  /** The seahorse it is after (its index), the diver, or nobody. */
  target = NOBODY;
  /** The seahorse in its jaws, or -1. */
  held = -1;
  timer = 0;
  speed = 0;
  /** Rises as pens fill: it swims faster and rests less. */
  anger = 0;
  den = 1;
  /** Seconds it rests after a hunt, before its temper shortens that. */
  restFor = 10;
  private patience = 0;
  private rethink = 0;

  /** Back in its hole, to come out after `rest` seconds. */
  reset(rest: number, den = 1): void {
    this.den = den;
    this.x = Math.sin(DENS[den].angle) * INNER;
    this.z = Math.cos(DENS[den].angle) * INNER;
    this.heading = DENS[den].angle + Math.PI;
    this.state = 'rest';
    this.timer = rest;
    this.target = NOBODY;
    this.held = -1;
    this.anger = 0;
    this.speed = 0;
  }

  get out(): boolean { return Math.hypot(this.x, this.z) < 45; }
  get hunting(): boolean { return this.state === 'seek' || this.state === 'rear' || this.state === 'strike'; }

  /** Driven off by the lamp. Returns the seahorse it let go of, or -1. */
  scare(): number {
    const dropped = this.held;
    this.held = -1;
    this.goHome('flee');
    return dropped;
  }

  private goHome(state: 'flee' | 'carry'): void {
    this.state = state;
    this.target = NOBODY;
    let best = Infinity;
    DENS.forEach((den, i) => {
      const d = Math.hypot(den.x - this.x, den.z - this.z);
      if (d < best) { best = d; this.den = i; }
    });
  }

  private choose(horses: readonly Horse[], prey: EelPrey, lanterns: readonly Lantern[]): void {
    let best = this.patience > 9 ? -99 : 2.5;
    this.target = NOBODY;
    for (let i = 0; i < horses.length; i += 1) {
      const h = horses[i];
      if (h.state !== 'free' || lit(lanterns, h.x, h.z)) continue;
      let company = 0;
      for (const o of horses) if (o !== h && o.state === 'free' && Math.hypot(o.x - h.x, o.z - h.z) < 5) company += 1;
      const diver = Math.hypot(prey.diverX - h.x, prey.diverZ - h.z);
      const score = 7 - Math.min(5, company) * 1.7 + Math.min(12, diver) * 0.25
        - Math.hypot(this.x - h.x, this.z - h.z) * 0.12 - kelpAt(h.x, h.z) * 5;
      if (score > best) { best = score; this.target = i; }
    }
  }

  /** Light holds it off. A strike already begun carries through. */
  private shun(lanterns: readonly Lantern[]): void {
    for (const l of lanterns) {
      const d = Math.hypot(this.x - l.x, this.z - l.z) || 0.01;
      if (l.left <= 0 || d > LANTERN_GUARD) continue;
      this.x = l.x + ((this.x - l.x) / d) * LANTERN_GUARD;
      this.z = l.z + ((this.z - l.z) / d) * LANTERN_GUARD;
    }
  }

  private steer(dt: number, x: number, z: number, speed: number, turn: number): void {
    const want = turnTo(this.heading, Math.atan2(x - this.x, z - this.z));
    this.heading += Math.max(-turn * dt, Math.min(turn * dt, want));
    this.speed += (speed - this.speed) * Math.min(1, dt * 5);
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
  }

  step(dt: number, horses: readonly Horse[], prey: EelPrey, lanterns: readonly Lantern[]): EelNews {
    const den = DENS[this.den];
    const pace = 1 + this.anger * 0.12;
    const toDiver = Math.hypot(prey.diverX - this.x, prey.diverZ - this.z);
    if (this.state === 'rest') {
      this.timer -= dt;
      this.speed = 0;
      if (this.timer > 0) return 'none';
      // It may come out of another hole than the one it went into.
      this.den = Math.floor(Math.random() * DENS.length);
      const next = DENS[this.den];
      this.x = Math.sin(next.angle) * INNER;
      this.z = Math.cos(next.angle) * INNER;
      this.heading = next.angle + Math.PI;
      this.state = 'seek';
      this.patience = 0;
      this.rethink = 0;
      return 'out';
    }
    if (this.state === 'seek') {
      this.patience += dt;
      const r = Math.hypot(this.x, this.z);
      if (r > 41) {
        this.steer(dt, den.x * 0.8, den.z * 0.8, 5.5 * pace, 5);
        return 'none';
      }
      this.rethink -= dt;
      const prior = horses[this.target];
      if (this.rethink <= 0 || (this.target >= 0 && prior?.state !== 'free')) { this.rethink = 1.4; this.choose(horses, prey, lanterns); }
      // A diver this close is a threat, and it bites.
      if (toDiver < 3.6 && !prey.diverSafe && !lit(lanterns, prey.diverX, prey.diverZ)) this.target = DIVER;
      let tx = prey.diverX;
      let tz = prey.diverZ;
      const aimed = horses[this.target];
      if (aimed) { tx = aimed.x; tz = aimed.z; }
      if (this.target === NOBODY) {
        // Nothing on its own: circle, and wait.
        const a = Math.atan2(this.x - tx, this.z - tz) + 0.7;
        tx += Math.sin(a) * 12;
        tz += Math.cos(a) * 12;
      }
      this.steer(dt, tx, tz, 4.6 * pace, 2.8);
      resolve(this, 0.7);
      this.shun(lanterns);
      if (this.target !== NOBODY && Math.hypot(tx - this.x, tz - this.z) < 6.2 && Math.abs(turnTo(this.heading, Math.atan2(tx - this.x, tz - this.z))) < 0.7) {
        this.state = 'rear';
        this.timer = 0.85 / pace;
        return 'rear';
      }
      return 'none';
    }
    if (this.state === 'rear') {
      this.timer -= dt;
      const aimed = horses[this.target];
      const tx = aimed ? aimed.x : prey.diverX;
      const tz = aimed ? aimed.z : prey.diverZ;
      this.heading += turnTo(this.heading, Math.atan2(tx - this.x, tz - this.z)) * Math.min(1, dt * 6);
      this.speed = -0.9;
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      if (this.timer > 0) return 'none';
      this.state = 'strike';
      this.timer = 0.72;
      return 'strike';
    }
    if (this.state === 'strike') {
      this.timer -= dt;
      this.speed = 13.5 * pace;
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      resolve(this, 0.7);
      // The diver can take the bite meant for a seahorse.
      if (!prey.diverSafe && Math.hypot(prey.diverX - this.x, prey.diverZ - this.z) < 1.7) {
        this.goHome('flee');
        return 'bit';
      }
      for (let i = 0; i < horses.length; i += 1) {
        if (horses[i].state !== 'free' || Math.hypot(horses[i].x - this.x, horses[i].z - this.z) > 1.5) continue;
        this.held = i;
        this.goHome('carry');
        return 'caught';
      }
      if (this.timer <= 0) { this.state = 'seek'; this.speed = 2; this.patience = 0; this.rethink = 0.9; this.target = NOBODY; }
      return 'none';
    }
    // Carrying or fleeing: home through the nearest hole.
    const carrying = this.state === 'carry';
    const r = Math.hypot(this.x, this.z);
    const lined = r > 38 && Math.hypot(den.x - this.x, den.z - this.z) < 6;
    this.steer(dt, lined || r > 43 ? Math.sin(den.angle) * (INNER + 3) : den.x * 0.96, lined || r > 43 ? Math.cos(den.angle) * (INNER + 3) : den.z * 0.96, carrying ? 4.5 * pace : 10, 4.5);
    if (r < 40) resolve(this, 0.7, 60);
    if (carrying && r > 43.5) {
      this.held = -1;
      this.state = 'flee';
      return 'swallowed';
    }
    if (r > INNER - 1) {
      this.state = 'rest';
      this.timer = Math.max(3.5, this.restFor - this.anger * 2);
    }
    return 'none';
  }

  get y(): number { return Math.min(2.2, Math.max(-1, floorAt(this.x, this.z))) * (this.out ? 1 : 0) + 1.5; }
}
