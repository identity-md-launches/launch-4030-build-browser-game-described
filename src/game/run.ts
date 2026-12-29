// The rules of one run: the diver, the tide, the lamp, the score, and how a
// run is won and lost. Nothing is drawn or played here. What happened in a
// step is left in `events` for index.ts to show and sound.
import { Eel } from './eel';
import { FLOCK_SIZE, Flock, SHOAL } from './flock';
import { PENS, PEN_SIZE, kelpAt, resolve, turnTo } from './map';

export const GOAL = PENS.length * PEN_SIZE;
export const SWIM_SPEED = 5.4;
export const KICK_SPEED = 14;
export const FLASH_RANGE = 10.5;
const KICK_TIME = 0.26;
const KICK_BREATH = 0.22;
const CALL_BREATH = 0.1;
const BREATH_BACK = 0.17;
const BITE = 0.25;

export type EventKind = 'kick' | 'flash' | 'dim' | 'winded' | 'pen' | 'full' | 'eelOut' | 'rear' | 'strike' | 'caught' | 'swallowed' | 'bite' | 'rescue' | 'repel' | 'ready' | 'tideLow' | 'shoal' | 'won' | 'lost';
export interface RunEvent { kind: EventKind; x: number; z: number; n: number }
export type Ending = 'playing' | 'won' | 'tide' | 'eel' | 'few';

export interface Steer {
  /** Where to swim, across the world, up to 1 long. */
  x: number;
  z: number;
  /** The way the player is looking, as atan2(x, z). The diver turns to it when still. */
  aim: number;
  call: boolean;
  kick: boolean;
  flash: boolean;
}

export class Run {
  readonly flock = new Flock();
  readonly eel = new Eel();
  readonly events: RunEvent[] = [];
  readonly current = { x: 0, z: 0 };
  x = 0;
  z = 0;
  vx = 0;
  vz = 0;
  heading = Math.PI;
  time = 0;
  /** Seconds of slack water left. */
  tide = 110;
  tideFull = 110;
  health = 1;
  breath = 1;
  winded = false;
  lamp = 1;
  calling = false;
  kicking = 0;
  safe = 0;
  score = 0;
  progress = 0;
  lost = 0;
  rescued = 0;
  repelled = 0;
  ending: Ending = 'playing';
  hard = false;
  private chain = 0;
  private chainLeft = 0;
  private warned = false;

  start(hard: boolean): void {
    this.hard = hard;
    this.x = 0; this.z = 0; this.vx = 0; this.vz = 0;
    this.heading = Math.PI;
    this.time = 0;
    this.tideFull = hard ? 95 : 110;
    this.tide = this.tideFull;
    this.health = 1; this.breath = 1; this.winded = false; this.lamp = 1;
    this.calling = false; this.kicking = 0; this.safe = 0;
    this.score = 0; this.progress = 0;
    this.lost = 0; this.rescued = 0; this.repelled = 0;
    this.chain = 0; this.chainLeft = 0; this.warned = false;
    this.ending = 'playing';
    this.events.length = 0;
    this.flock.reset();
    this.eel.reset(hard ? 9 : 15);
  }

  get speed(): number { return Math.hypot(this.vx, this.vz); }
  get full(): number { return this.flock.inPen.filter((n) => n >= PEN_SIZE).length; }
  /** How strongly the tide is running, 0 to 1. It builds as slack water runs out. */
  get pull(): number { return Math.min(1, Math.max(0, 1 - this.tide / 70)); }

  private tell(kind: EventKind, x = this.x, z = this.z, n = 0): void { this.events.push({ kind, x, z, n }); }

  /** Moves the water, whether or not a run is on. */
  drift(clock: number): void {
    const a = clock * 0.05 + 0.8;
    const k = 0.12 + this.pull * 0.95;
    this.current.x = Math.sin(a) * k;
    this.current.z = Math.cos(a) * k;
  }

  step(dt: number, steer: Steer): void {
    if (this.ending !== 'playing') return;
    this.time += dt;
    this.tide -= dt;
    this.safe = Math.max(0, this.safe - dt);
    this.drift(this.time);
    this.swim(dt, steer);
    if (steer.flash) this.flash();

    this.flock.step(dt, this.time, { x: this.x, z: this.z, speed: this.speed, calling: this.calling },
      { x: this.eel.x, z: this.eel.z, fearsome: this.eel.out && this.eel.state !== 'flee' }, this.current, (horse, pen) => this.entered(horse, pen));
    this.hunt(dt);

    if (this.flock.loose <= 4 && this.flock.shoals * SHOAL < FLOCK_SIZE) {
      this.flock.arrive(this.x, this.z);
      this.tell('shoal');
    }

    this.chainLeft -= dt;
    if (this.chainLeft <= 0) this.chain = 0;
    this.progress = Math.max(this.progress, this.flock.penned / GOAL);
    if (this.tide < 25 && !this.warned) { this.warned = true; this.tell('tideLow'); }
    if (this.tide > 32) this.warned = false;

    if (this.full === PENS.length) this.finish('won');
    else if (this.health <= 0) this.finish('eel');
    else if (this.flock.living < GOAL) this.finish('few');
    else if (this.tide <= 0) this.finish('tide');
  }

  private swim(dt: number, steer: Steer): void {
    const want = Math.hypot(steer.x, steer.z);
    this.calling = steer.call && !this.winded && this.breath > 0 && this.kicking <= 0;
    if (this.calling) {
      this.breath = Math.max(0, this.breath - CALL_BREATH * dt);
      if (this.breath <= 0) { this.winded = true; this.tell('winded'); }
    } else {
      this.breath = Math.min(1, this.breath + BREATH_BACK * dt);
      if (this.breath > 0.3) this.winded = false;
    }
    const before = this.lamp;
    this.lamp = Math.min(1, this.lamp + dt / 8);
    if (before < 1 && this.lamp >= 1) this.tell('ready');

    if (steer.kick && this.kicking <= 0) {
      if (this.breath >= KICK_BREATH) {
        this.breath -= KICK_BREATH;
        this.kicking = KICK_TIME;
        const a = want > 0.2 ? Math.atan2(steer.x, steer.z) : this.heading;
        this.vx = Math.sin(a) * KICK_SPEED;
        this.vz = Math.cos(a) * KICK_SPEED;
        this.safe = Math.max(this.safe, 0.4);
        this.tell('kick');
      } else this.tell('winded');
    }
    if (this.kicking > 0) this.kicking -= dt;
    else {
      const top = SWIM_SPEED * (this.calling ? 0.62 : 1) * (1 - kelpAt(this.x, this.z) * 0.25);
      const ease = Math.min(1, dt * (want > 0.05 ? 7 : 4));
      this.vx += (steer.x * top - this.vx) * ease;
      this.vz += (steer.z * top - this.vz) * ease;
    }
    this.x += (this.vx + this.current.x * 0.35) * dt;
    this.z += (this.vz + this.current.z * 0.35) * dt;
    resolve(this, 0.8);
    const facing = this.speed > 0.6 ? Math.atan2(this.vx, this.vz) : steer.aim;
    this.heading += turnTo(this.heading, facing) * Math.min(1, dt * (this.speed > 0.6 ? 9 : 4));
  }

  private flash(): void {
    if (this.lamp < 1) { this.tell('dim'); return; }
    this.lamp = 0;
    this.tell('flash');
    this.flock.scatter(this.x, this.z, 6);
    const eel = this.eel;
    if (!eel.out || eel.state === 'flee' || Math.hypot(eel.x - this.x, eel.z - this.z) > FLASH_RANGE) return;
    const dropped = eel.scare();
    this.repelled += 1;
    this.score += 60;
    this.tell('repel', eel.x, eel.z);
    const horse = this.flock.horses[dropped];
    if (horse) {
      horse.state = 'free';
      horse.panic = 0.8;
      this.rescued += 1;
      this.score += 150;
      this.tell('rescue', horse.x, horse.z);
    }
  }

  private entered(horse: number, pen: number): void {
    const h = this.flock.horses[horse];
    this.chain += 1;
    this.chainLeft = 5;
    this.score += 100 + (this.chain - 1) * 25;
    this.tide = Math.min(this.tideFull, this.tide + (this.hard ? 6 : 8));
    this.tell('pen', h.x, h.z, this.chain);
    if (this.flock.inPen[pen] < PEN_SIZE) return;
    this.score += 400;
    this.tide = Math.min(this.tideFull, this.tide + (this.hard ? 22 : 30));
    this.health = Math.min(1, this.health + BITE);
    this.eel.anger = this.full + (this.hard ? 1 : 0);
    this.tell('full', PENS[pen].x, PENS[pen].z, pen);
  }

  private hunt(dt: number): void {
    const eel = this.eel;
    // The call carries: a resting eel wakes sooner for it.
    if (eel.state === 'rest' && this.calling) eel.timer -= dt * 0.6;
    const news = eel.step(dt, this.flock.horses, { diverX: this.x, diverZ: this.z, diverSafe: this.safe > 0 });
    const held = this.flock.horses[eel.held];
    if (held) {
      held.state = 'held';
      held.x = eel.x + Math.sin(eel.heading) * 0.9;
      held.z = eel.z + Math.cos(eel.heading) * 0.9;
      held.glow = 0.7;
    }
    if (news === 'out') this.tell('eelOut', eel.x, eel.z);
    else if (news === 'rear') this.tell('rear', eel.x, eel.z);
    else if (news === 'strike') this.tell('strike', eel.x, eel.z);
    else if (news === 'caught') this.tell('caught', eel.x, eel.z);
    else if (news === 'swallowed') {
      for (const h of this.flock.horses) if (h.state === 'held') h.state = 'gone';
      this.lost += 1;
      this.tell('swallowed', eel.x, eel.z, FLOCK_SIZE - this.lost - GOAL);
    } else if (news === 'bit') {
      this.health = Math.max(0, this.health - BITE);
      this.safe = 1.6;
      this.vx += Math.sin(eel.heading) * 9;
      this.vz += Math.cos(eel.heading) * 9;
      this.tell('bite');
    }
  }

  private finish(ending: Ending): void {
    this.ending = ending;
    this.calling = false;
    if (ending === 'won') {
      this.progress = 1;
      this.score += Math.round(this.tide * 6 + this.health * 200 + (this.flock.living - GOAL) * 60);
    }
    this.score = Math.round(this.score * (this.hard && ending === 'won' ? 1.25 : 1));
    this.tell(ending === 'won' ? 'won' : 'lost');
  }
}
