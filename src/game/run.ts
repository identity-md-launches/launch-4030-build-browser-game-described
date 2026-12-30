// The rules of one run: the diver, the tide, the lamp, pearls and lanterns, the
// three acts, the score, and how a run is won and lost. Nothing is drawn or played here. What happened in a
// step is left in `events` for index.ts to show and sound.
import { Clams } from './clams';
import { Eel } from './eel';
import { FLOCK_SIZE, Flock, SHOAL } from './flock';
import { Bloom, SHY_RANGE, STING_RANGE } from './jellies';
import { Lanterns, MOST_PEARLS } from './lanterns';
import { PENS, PEN_SIZE, kelpAt, resolve, turnTo } from './map';
import { Surge } from './surge';
import { tuningFor, type Tuning } from './tuning';

export const GOAL = PENS.length * PEN_SIZE;
export const SWIM_SPEED = 5.4;
export const KICK_SPEED = 14;
export const FLASH_RANGE = 10.5;
const KICK_TIME = 0.26;
const KICK_BREATH = 0.22;
const CALL_BREATH = 0.09;
const BREATH_BACK = 0.17;
const BITE = 0.25;
const PINCH = 0.12;
/** How far a kick shoves jellies. */
export const KICK_WAKE = 4.6;

export type EventKind = 'act' | 'mate' | 'sting' | 'startle' | 'shove' | 'eelStung' | 'clam' | 'pearl' | 'pinch' | 'lantern' | 'noLantern' | 'lanternOut' | 'surgeWarn' | 'surge' | 'kick' | 'flash' | 'dim' | 'winded' | 'pen' | 'full' | 'eelOut' | 'rear' | 'strike' | 'caught' | 'swallowed' | 'bite' | 'rescue' | 'repel' | 'ready' | 'tideLow' | 'shoal' | 'won' | 'lost';
/** `gain` is the seconds of slack water it won. */
export interface RunEvent { kind: EventKind; x: number; z: number; n: number; gain: number }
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
  plant: boolean;
}

export class Run {
  readonly flock = new Flock();
  /** The moray, and the mate that joins it on a stronger tide. */
  readonly eels = [new Eel(), new Eel()] as const;
  readonly bloom = new Bloom();
  readonly clams = new Clams();
  readonly lanterns = new Lanterns();
  readonly surge = new Surge();
  tuning: Tuning = tuningFor('');
  /** 0 slack water, 1 the bloom, 2 the turn. */
  act = 0;
  /** Pearls in hand: each is a lantern. */
  pearls = 1;
  planted = 0;
  mated = false;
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
  private startled = 0;
  private chain = 0;
  private chainLeft = 0;
  private warned = false;

  start(choice: string): void {
    this.tuning = tuningFor(choice);
    this.x = 0; this.z = 0; this.vx = 0; this.vz = 0;
    this.heading = Math.PI;
    this.time = 0;
    this.tideFull = this.tuning.tide;
    this.tide = this.tideFull;
    this.health = 1; this.breath = 1; this.winded = false; this.lamp = 1;
    this.calling = false; this.kicking = 0; this.safe = 0;
    this.score = 0; this.progress = 0;
    this.lost = 0; this.rescued = 0; this.repelled = 0;
    this.chain = 0; this.chainLeft = 0; this.warned = false;
    this.ending = 'playing';
    this.events.length = 0;
    this.flock.reset();
    for (const eel of this.eels) eel.restFor = this.tuning.rest;
    this.eels[0].reset(this.tuning.firstHunt);
    this.eels[1].reset(Infinity, 0);
    this.act = -1; this.pearls = 1; this.planted = 0; this.mated = false; this.startled = 0;
    this.bloom.reset(); this.clams.reset(); this.lanterns.reset(); this.surge.reset();
    this.enterAct(0);
  }

  get speed(): number { return Math.hypot(this.vx, this.vz); }
  get full(): number { return this.flock.inPen.filter((n) => n >= PEN_SIZE).length; }
  /** How strongly the tide is running, 0 to 1. It builds as slack water runs out. */
  get pull(): number { return Math.min(1, Math.max(0, 1 - this.tide / 70)); }

  private tell(kind: EventKind, x = this.x, z = this.z, n = 0, gain = 0): void { this.events.push({ kind, x, z, n, gain }); }

  private enterAct(act: number): void {
    this.act = act;
    this.bloom.wanted = this.tuning.jellies[act];
    for (const eel of this.eels) eel.anger = this.tuning.temper[act];
    if (act > 0) this.tell('act', this.x, this.z, act);
    if (act >= this.tuning.mateFrom && !this.mated) {
      this.mated = true;
      this.eels[1].reset(7, 0);
      this.eels[1].anger = this.tuning.temper[act];
      this.tell('mate');
    }
  }

  /** Moves the water, whether or not a run is on. */
  drift(clock: number): void {
    const a = clock * 0.05 + 0.8;
    const k = (0.12 + this.pull * 0.7) * (1 - this.surge.power);
    const push = this.surge.power * this.tuning.surgePush;
    this.current.x = Math.sin(a) * k + this.surge.x * push;
    this.current.z = Math.cos(a) * k + this.surge.z * push;
  }

  step(dt: number, steer: Steer): void {
    if (this.ending !== 'playing') return;
    this.time += dt;
    this.tide -= dt;
    this.safe = Math.max(0, this.safe - dt);
    if (this.act >= this.tuning.surgeFrom) {
      const news = this.surge.step(dt, this.tuning.surgeEvery);
      if (news !== 'none') this.tell(news === 'warn' ? 'surgeWarn' : 'surge');
    }
    this.drift(this.time);
    this.swim(dt, steer);
    if (steer.flash) this.flash();
    if (steer.plant) this.plant();
    this.reach(dt);

    this.flock.step(dt, this.time, { x: this.x, z: this.z, speed: this.speed, calling: this.calling },
      this.eels.map((eel) => ({ x: eel.x, z: eel.z, fearsome: eel.out && eel.state !== 'flee' })), this.current, this.lanterns.all, (horse, pen) => this.entered(horse, pen));
    for (const eel of this.eels) this.hunt(eel, dt);
    this.jellies(dt);
    const act = Math.min(2, Math.floor(this.flock.penned / PEN_SIZE));
    if (act > this.act) this.enterAct(act);

    if (this.flock.loose <= 2 && this.flock.shoals * SHOAL < FLOCK_SIZE) {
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
        if (this.bloom.shove(this.x, this.z, KICK_WAKE, 13) > 0) this.tell('shove');
      } else this.tell('winded');
    }
    if (this.kicking > 0) { this.kicking -= dt; this.bloom.shove(this.x, this.z, 2.8, 11); }
    else {
      const top = SWIM_SPEED * (this.calling ? 0.56 : 1) * (1 - kelpAt(this.x, this.z) * 0.25);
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
    // Jellies come to look at the light.
    this.bloom.lure(this.x, this.z);
    for (const eel of this.eels) if (eel.out && eel.state !== 'flee' && Math.hypot(eel.x - this.x, eel.z - this.z) <= FLASH_RANGE) this.driveOff(eel);
  }

  /** The moray turns for home, and lets go of what it holds. */
  private driveOff(eel: Eel): void {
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

  /** Plants a lantern where the diver is, for a pearl. */
  private plant(): void {
    if (this.pearls <= 0) { this.tell('noLantern'); return; }
    this.pearls -= 1;
    this.planted += 1;
    this.lanterns.plant(this.x, this.z);
    this.tell('lantern');
  }

  /** Clams: a pearl for a diver quick enough, a pinch for one who is not. */
  private reach(dt: number): void {
    const news = this.clams.step(dt, this.x, this.z);
    const { x, z } = this.clams.at;
    if (news === 'open' && Math.hypot(x - this.x, z - this.z) < 16) this.tell('clam', x, z);
    else if (news === 'pearl') {
      this.pearls = Math.min(MOST_PEARLS, this.pearls + 1);
      this.breath = 1;
      this.winded = false;
      this.score += 75;
      this.tell('pearl', x, z);
    } else if (news === 'pinch' && this.safe <= 0) {
      this.hurt(PINCH, 0.25, x, z);
      this.tell('pinch', x, z);
    }
  }

  /** Costs health and breath, and throws the diver back from where it came. */
  private hurt(health: number, breath: number, x: number, z: number): void {
    this.health = Math.max(0, this.health - health);
    this.breath = Math.max(0, this.breath - breath);
    this.safe = 1.2;
    const d = Math.hypot(this.x - x, this.z - z) || 1;
    this.vx = ((this.x - x) / d) * 7;
    this.vz = ((this.z - z) / d) * 7;
  }

  private jellies(dt: number): void {
    const out = this.lanterns.step(dt, this.bloom.jellies);
    if (out) this.tell('lanternOut', out.x, out.z);
    this.bloom.step(dt, this.time, this, this.current, this.lanterns.all);
    this.startled -= dt;
    for (const j of this.bloom.jellies) {
      if (!j.here || j.shown < 0.5) continue;
      // A moray that rushes or carries through one is stung, and turns for home.
      for (const eel of this.eels) {
        if ((eel.state !== 'strike' && eel.state !== 'carry') || Math.hypot(eel.x - j.x, eel.z - j.z) > 1.8) continue;
        this.bloom.burst(j);
        this.score += 100;
        this.tell('eelStung', j.x, j.z);
        this.driveOff(eel);
      }
      if (!j.here) continue;
      if (this.safe <= 0 && Math.hypot(j.x - this.x, j.z - this.z) < STING_RANGE) {
        this.hurt(this.tuning.sting, 0.3, j.x, j.z);
        j.stir = 1;
        this.flock.scatter(this.x, this.z, 5);
        this.tell('sting', j.x, j.z);
        continue;
      }
      // One that has just been shoved is limp, and startles nothing.
      if (j.stir > 0.3) continue;
      for (const h of this.flock.horses) {
        if (h.state !== 'free' || h.panic > 0.4 || Math.hypot(h.x - j.x, h.z - j.z) > SHY_RANGE) continue;
        const d = Math.hypot(h.x - j.x, h.z - j.z) || 1;
        h.panic = 1.1;
        h.calm = 0;
        h.vx = ((h.x - j.x) / d) * 5;
        h.vz = ((h.z - j.z) / d) * 5;
        j.stir = 1;
        if (this.startled <= 0) { this.startled = 0.5; this.tell('startle', h.x, h.z); }
      }
    }
  }

  private entered(horse: number, pen: number): void {
    const h = this.flock.horses[horse];
    this.chain += 1;
    this.chainLeft = 5;
    this.score += 100 + (this.chain - 1) * 25;
    const gain = this.tuning.perHorse[this.act];
    this.tide = Math.min(this.tideFull, this.tide + gain);
    this.tell('pen', h.x, h.z, this.chain, gain);
    if (this.flock.inPen[pen] < PEN_SIZE) return;
    this.score += 400;
    this.tide = Math.min(this.tideFull, this.tide + this.tuning.perPen);
    this.health = Math.min(1, this.health + BITE);
    this.tell('full', PENS[pen].x, PENS[pen].z, pen, this.tuning.perPen);
  }

  private hunt(eel: Eel, dt: number): void {
    const carried = eel.held;
    // The call carries: a resting eel wakes sooner for it.
    if (eel.state === 'rest' && this.calling) eel.timer -= dt * 0.6;
    const news = eel.step(dt, this.flock.horses, { diverX: this.x, diverZ: this.z, diverSafe: this.safe > 0 }, this.lanterns.all);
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
      const eaten = this.flock.horses[carried];
      if (eaten) eaten.state = 'gone';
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
    this.score = Math.round(this.score * (ending === 'won' ? this.tuning.worth : 1));
    this.tell(ending === 'won' ? 'won' : 'lost');
  }
}
