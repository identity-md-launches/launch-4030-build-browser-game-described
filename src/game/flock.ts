// How the seahorses move. They keep together, shy away from a diver swimming
// at them, follow a diver who is calling, scatter from the eel, and shelter in
// kelp or around a planted lantern. A pen lets a seahorse in only through its gate, and only when the
// diver has just been herding it.
import { LANTERN_GATHER, type Lantern } from './lanterns';
import { type Circle, GATE_HALF, KELP, PENS, PEN_RADIUS, PEN_SIZE, REACH, kelpAt, resolve, turnTo } from './map';

export interface Horse {
  x: number;
  z: number;
  vx: number;
  vz: number;
  heading: number;
  /** away: not in the basin yet. */
  state: 'away' | 'free' | 'held' | 'penned' | 'gone';
  pen: number;
  /** Seconds left of being herded: set by the call and by being pushed. */
  herded: number;
  /** Seconds left of calm after a call, in which it does not shy from the diver. */
  calm: number;
  /** Seconds left of panic. */
  panic: number;
  /** Where its own slow wandering is in its cycle. */
  phase: number;
  /** 0 to 1: how brightly it glows, eased toward how it feels. */
  glow: number;
}

export interface DiverState {
  readonly x: number;
  readonly z: number;
  readonly speed: number;
  readonly calling: boolean;
}

export const CALL_RANGE = 13;
export const PUSH_RANGE = 6;
/** They come in five shoals of nine: one is there at the start, the others drift in as it empties. */
export const FLOCK_SIZE = 45;
export const SHOAL = 9;
/** How many one call can hold at a time. The nearest are held; the rest have to be driven. */
export const CALL_HOLDS = 5;

const makeHorse = (): Horse => ({ x: 0, z: 0, vx: 0, vz: 0, heading: 0, state: 'away', pen: -1, herded: 0, calm: 0, panic: 0, phase: 0, glow: 0.5 });

export class Flock {
  readonly horses: Horse[] = Array.from({ length: FLOCK_SIZE }, makeHorse);
  readonly inPen: number[] = PENS.map(() => 0);
  shoals = 0;
  /** The seahorses the call holds right now, by index. */
  private heard = new Set<number>();

  reset(): void {
    this.inPen.fill(0);
    this.horses.forEach((h, i) => {
      h.vx = 0; h.vz = 0;
      h.state = 'away';
      h.pen = -1;
      h.herded = 0; h.calm = 0; h.panic = 0;
      h.phase = i * 2.39;
      h.glow = 0.5;
    });
    this.shoals = 0;
    this.arrive(0, 0);
  }

  /** The next shoal: three groups, in three stands of kelp away from the diver, from each other and, where it can, from the pens still open. */
  arrive(x: number, z: number): void {
    const first = this.shoals * SHOAL;
    if (first >= FLOCK_SIZE) return;
    this.shoals += 1;
    const taken: Circle[] = [];
    // The first shoal is always the same three stands, close by.
    if (first === 0) taken.push(KELP[0], KELP[1], KELP[2]);
    while (taken.length < 3) {
      let best = -Infinity;
      let pick = KELP[0];
      for (const k of KELP) {
        if (taken.includes(k)) continue;
        let score = Math.min(30, Math.hypot(k.x - x, k.z - z)) + Math.random() * 14;
        PENS.forEach((pen, p) => { if (this.inPen[p] < PEN_SIZE && Math.hypot(k.x - pen.x, k.z - pen.z) < 22) score -= 7; });
        for (const t of taken) if (Math.hypot(k.x - t.x, k.z - t.z) < 24) score -= 20;
        if (score > best) { best = score; pick = k; }
      }
      taken.push(pick);
    }
    for (let i = 0; i < SHOAL; i += 1) {
      const h = this.horses[first + i];
      const home = taken[i % 3];
      const a = Math.floor(i / 3) * 2.1 + i;
      h.x = home.x + Math.sin(a) * 1.9;
      h.z = home.z + Math.cos(a) * 1.9;
      h.heading = a;
      h.state = 'free';
    }
  }

  /** How many are loose in the basin, one in the eel's jaws included. */
  get loose(): number { return this.horses.filter((h) => h.state === 'free' || h.state === 'held').length; }
  get following(): number { return this.heard.size; }

  /** Seahorses not lost: in the water, safe in a pen, or still to come. */
  get living(): number { return this.horses.filter((h) => h.state !== 'gone').length; }
  get penned(): number { return this.inPen.reduce((a, b) => a + b, 0); }

  scatter(x: number, z: number, range: number): void {
    for (const h of this.horses) {
      if (h.state !== 'free' || Math.hypot(h.x - x, h.z - z) > range) continue;
      h.panic = 1.5;
      h.calm = 0;
      const d = Math.hypot(h.x - x, h.z - z) || 1;
      h.vx = ((h.x - x) / d) * 5.5;
      h.vz = ((h.z - z) / d) * 5.5;
    }
  }

  /** One step. Calls `entered` for each seahorse that has just gone into a pen. */
  step(dt: number, clock: number, diver: DiverState, eels: readonly { x: number; z: number; fearsome: boolean }[], current: { x: number; z: number }, lanterns: readonly Lantern[], entered: (horse: number, pen: number) => void): void {
    this.listen(diver);
    for (let i = 0; i < this.horses.length; i += 1) {
      const h = this.horses[i];
      if (h.state === 'penned') { this.stepPenned(h, i, dt, clock); continue; }
      if (h.state !== 'free') continue;
      h.herded = Math.max(0, h.herded - dt);
      h.calm = Math.max(0, h.calm - dt);
      h.panic = Math.max(0, h.panic - dt);

      // Company.
      let ax = 0; let az = 0;
      let cx = 0; let cz = 0; let mx = 0; let mz = 0; let near = 0;
      for (const o of this.horses) {
        if (o === h || o.state !== 'free') continue;
        const dx = o.x - h.x;
        const dz = o.z - h.z;
        const d = Math.hypot(dx, dz);
        if (d > 7) continue;
        near += 1;
        cx += dx; cz += dz; mx += o.vx; mz += o.vz;
        if (d < 1.7) { const k = (1.7 - d) * 5 / Math.max(0.2, d); ax -= dx * k; az -= dz * k; }
      }
      if (near > 0) {
        ax += (cx / near) * 0.55 + (mx / near - h.vx) * 0.5;
        az += (cz / near) * 0.55 + (mz / near - h.vz) * 0.5;
      }

      // Its own wandering.
      let top = 0.7;
      ax += Math.sin(clock * 0.31 + h.phase) * 0.5;
      az += Math.cos(clock * 0.27 + h.phase * 1.7) * 0.5;

      // The diver.
      const dx = diver.x - h.x;
      const dz = diver.z - h.z;
      const d = Math.hypot(dx, dz) || 1;
      if (this.heard.has(i)) {
        h.herded = 1.6;
        h.calm = 2.4;
        const pull = d > 2.4 ? Math.min(9, 4 + d) : -2;
        ax += (dx / d) * pull;
        az += (dz / d) * pull;
        top = d > 5 ? 5 : 4;
      } else if (h.calm > 0) {
        top = 2.6;
      } else {
        // Shy of a diver who swims at them; easy with one who keeps still.
        const range = 2.6 + (PUSH_RANGE - 2.6) * Math.min(1, diver.speed / 4);
        if (d < range) {
          const push = (1 - d / range) * 26 + 3;
          ax -= (dx / d) * push;
          az -= (dz / d) * push;
          h.herded = 1.4;
          top = 4.2;
        } else if (h.herded > 0) top = 2.4;
      }

      // A planted lantern: those the call does not hold come to it and stay.
      let sheltered = false;
      for (const l of lanterns) {
        if (l.left <= 0 || this.heard.has(i)) continue;
        const lx = l.x - h.x;
        const lz = l.z - h.z;
        const ld = Math.hypot(lx, lz) || 1;
        if (ld > LANTERN_GATHER) continue;
        sheltered = true;
        if (d > PUSH_RANGE * 0.6) h.calm = Math.max(h.calm, 0.3);
        if (ld > 2.6) { ax += (lx / ld) * 5; az += (lz / ld) * 5; top = Math.max(top, 2.8); }
      }

      // The morays.
      for (const eel of eels) {
        const ex = h.x - eel.x;
        const ez = h.z - eel.z;
        const ed = Math.hypot(ex, ez) || 1;
        if (!eel.fearsome || ed > 6.5) continue;
        ax += (ex / ed) * 13 * (1 - ed / 8);
        az += (ez / ed) * 13 * (1 - ed / 8);
        top = Math.max(top, 4.2);
      }
      if (h.panic > 0) top = 5.6;

      // A gate close by draws in a seahorse that is being herded.
      for (let p = 0; p < PENS.length; p += 1) {
        const pen = PENS[p];
        const px = h.x - pen.x;
        const pz = h.z - pen.z;
        const r = Math.hypot(px, pz);
        // A follower behind the wall slides round it: to the gate if the diver is inside, else to the diver's side.
        if (this.heard.has(i) && r < PEN_RADIUS + 1.8 && r > 0.1) {
          const inside = Math.hypot(diver.x - pen.x, diver.z - pen.z) < PEN_RADIUS + 0.5;
          const way = turnTo(Math.atan2(px, pz), inside ? pen.gate : Math.atan2(diver.x - pen.x, diver.z - pen.z));
          if (Math.abs(way) > 0.35) {
            ax += (pz / r) * Math.sign(way) * 12;
            az -= (px / r) * Math.sign(way) * 12;
          }
        }
        if (h.herded > 0 && this.inPen[p] < PEN_SIZE && r < PEN_RADIUS + 7) {
          const off = Math.abs(turnTo(pen.gate, Math.atan2(px, pz)));
          if (off < 1.15) {
            const through = off < GATE_HALF * 0.75;
            const gx = pen.x + (through ? 0 : Math.sin(pen.gate) * (PEN_RADIUS + 1.2));
            const gz = pen.z + (through ? 0 : Math.cos(pen.gate) * (PEN_RADIUS + 1.2));
            const gd = Math.hypot(gx - h.x, gz - h.z) || 1;
            // Stronger than the call, or one between the gate and a waiting diver would hang there.
            ax += ((gx - h.x) / gd) * 15;
            az += ((gz - h.z) / gd) * 15;
          }
        }
      }

      const cover = kelpAt(h.x, h.z);
      top *= 1 - cover * 0.22;
      const drag = h.herded > 0 || h.panic > 0 ? 1.4 : 2.6;
      h.vx += (ax - h.vx * drag) * dt;
      h.vz += (az - h.vz * drag) * dt;
      const v = Math.hypot(h.vx, h.vz);
      if (v > top) { const k = 1 + (top / v - 1) * Math.min(1, dt * 8); h.vx *= k; h.vz *= k; }
      const carried = sheltered ? 0.05 : 1 - cover * 0.9;
      h.x += (h.vx + current.x * carried) * dt;
      h.z += (h.vz + current.z * carried) * dt;
      resolve(h, 0.6, REACH - 1.5);

      // Pen walls.
      for (let p = 0; p < PENS.length; p += 1) {
        const pen = PENS[p];
        const px = h.x - pen.x;
        const pz = h.z - pen.z;
        const r = Math.hypot(px, pz) || 0.01;
        if (r > PEN_RADIUS + 0.8) continue;
        const inGate = Math.abs(turnTo(pen.gate, Math.atan2(px, pz))) < GATE_HALF;
        if (inGate && h.herded > 0 && this.inPen[p] < PEN_SIZE) {
          if (r > PEN_RADIUS - 0.7) continue;
          h.state = 'penned';
          h.pen = p;
          h.panic = 0;
          this.inPen[p] += 1;
          entered(i, p);
          break;
        }
        h.x = pen.x + (px / r) * (PEN_RADIUS + 0.8);
        h.z = pen.z + (pz / r) * (PEN_RADIUS + 0.8);
      }
      this.turn(h, dt);
      const feel = h.panic > 0 ? 1 : h.herded > 0 ? 0.95 : 0.55;
      h.glow += (feel - h.glow) * Math.min(1, dt * 4);
    }
  }

  /** Who follows: the nearest few in range. One already following is not dropped for one a little nearer. */
  private listen(diver: DiverState): void {
    if (!diver.calling) { this.heard.clear(); return; }
    const near: { i: number; d: number }[] = [];
    this.horses.forEach((h, i) => {
      if (h.state !== 'free' || h.panic > 0) return;
      const d = Math.hypot(h.x - diver.x, h.z - diver.z);
      if (d < CALL_RANGE) near.push({ i, d: d - (this.heard.has(i) ? 6 : 0) });
    });
    near.sort((a, b) => a.d - b.d);
    this.heard.clear();
    for (const n of near.slice(0, CALL_HOLDS)) this.heard.add(n.i);
  }

  private turn(h: Horse, dt: number): void {
    if (Math.hypot(h.vx, h.vz) > 0.25) h.heading += turnTo(h.heading, Math.atan2(h.vx, h.vz)) * Math.min(1, dt * 5);
  }

  /** Safe: they drift in a slow ring around the middle of the pen. */
  private stepPenned(h: Horse, i: number, dt: number, clock: number): void {
    const pen = PENS[h.pen];
    const a = clock * 0.35 + (i * Math.PI * 2) / PEN_SIZE;
    const r = (i % 2 ? 3.3 : 1.7) + Math.sin(clock * 0.5 + h.phase) * 0.4;
    const tx = pen.x + Math.sin(a) * r;
    const tz = pen.z + Math.cos(a) * r;
    const vx = Math.max(-3, Math.min(3, (tx - h.x) * 1.6));
    const vz = Math.max(-3, Math.min(3, (tz - h.z) * 1.6));
    h.vx += (vx - h.vx) * Math.min(1, dt * 4);
    h.vz += (vz - h.vz) * Math.min(1, dt * 4);
    h.x += h.vx * dt;
    h.z += h.vz * dt;
    this.turn(h, dt);
    h.glow += (0.8 - h.glow) * Math.min(1, dt * 2);
  }
}
