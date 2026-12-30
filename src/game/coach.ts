// What is said to the player. Lessons wait their turn, so each is up long
// enough to read, and each is given once, at the moment it is needed. News
// that cannot wait goes straight up.
import type { InputState, Kit } from '../platform/kit/types';
import { CALL_HOLDS, CALL_RANGE } from './flock';
import { REACH_IN } from './clams';
import type { Run, RunEvent } from './run';

interface Line { text: string; seconds: number }

/** Names the control for whatever the player last used. */
const word = (input: InputState, touch: string, keys: string, pad: string): string => (input.device === 'touch' ? touch : input.device === 'gamepad' ? pad : keys);

export class Coach {
  private waiting: Line[] = [];
  private busy = 0;
  private told = new Set<string>();
  private kit: Kit;

  constructor(kit: Kit) { this.kit = kit; }

  start(): void {
    this.waiting = [];
    this.busy = 0;
    this.told.clear();
  }

  /** News: shown now. A lesson it cuts off is not repeated. */
  now(text: string, seconds: number): void {
    this.kit.hud.say(text, seconds);
    this.busy = Math.min(seconds, 2.6);
  }

  /** A lesson: shown once a run, after what is up now has been read. */
  once(key: string, text: string, seconds: number): boolean {
    if (this.told.has(key)) return false;
    this.told.add(key);
    this.waiting.push({ text, seconds });
    return true;
  }

  step(dt: number, run: Run, input: InputState): void {
    this.lessons(run, input);
    this.busy -= dt;
    if (this.busy > 0) return;
    const next = this.waiting.shift();
    if (!next) return;
    this.kit.hud.say(next.text, next.seconds);
    this.busy = Math.max(3.4, next.seconds * 0.75);
  }

  private lessons(run: Run, input: InputState): void {
    if (run.time > 0.4) this.once('kelp', 'Seahorses are sheltering in the kelp. Swim up to a glow.', 5);
    if (run.flock.horses.some((h) => h.state === 'free' && Math.hypot(h.x - run.x, h.z - run.z) < CALL_RANGE - 3)) {
      this.once('call', `${word(input, 'Hold Call', 'Hold the left mouse button or F', 'Hold the right trigger')}. Up to ${CALL_HOLDS} will follow you while your breath lasts.`, 7);
    }
    if (run.flock.following >= 2) this.once('gate', 'Lead them through the lit gate of a pen. The arrow points to the nearest one.', 6);
    if (run.flock.penned >= 3) {
      this.once('tide', 'Each seahorse penned holds the tide off a little longer.', 5);
      this.once('pearl', 'A clam is opening. Reach in for the pearl, and pull away when the shell shudders.', 6);
    }
    if (run.clams.all.some((c) => c.pearl && Math.hypot(c.x - run.x, c.z - run.z) < REACH_IN + 1.5)) this.once('pearl', 'Reach into an open clam for its pearl, and pull away when the shell shudders.', 6);
  }

  hear(e: RunEvent, run: Run, input: InputState): void {
    switch (e.kind) {
      case 'eelOut':
        if (!this.once('moray', `The moray is out, and it takes strays. ${word(input, 'Tap Flash', 'Right click or press G', 'Pull the left trigger')} to drive it off.`, 6) && run.act === 0) this.now('The moray is out.', 2.5);
        break;
      case 'caught': this.now('It has one. Flash it before it gets home.', 3.5); break;
      case 'swallowed': this.now(e.n > 0 ? `Lost one. You can lose ${e.n} more and still fill the pens.` : 'Lost one. You need every seahorse that is left.', 4); break;
      case 'rescue': this.now('It let go.', 2); break;
      case 'eelStung': this.now('It ran into a jelly and turned for home.', 3); break;
      case 'pearl':
        this.once('lantern', `A pearl makes a lantern. ${word(input, 'Tap Plant', 'Press E', 'Press X')} to set it down: seahorses gather there, and the moray keeps out.`, 7);
        break;
      case 'pinch': this.now('Pinched. Pull away when the shell shudders.', 3); break;
      case 'sting': this.once('sting', 'Jellies follow light. Lure them off with a lantern, or let the moray run into one.', 6); break;
      case 'act':
        if (e.n === 1) this.once('bloom', `Moon jellies are drifting in. They sting and scatter seahorses. ${word(input, 'Tap Kick', 'Press Shift', 'Press B')} to shove them aside.`, 7);
        else this.once('turn', 'The tide is stirring. Surges sweep loose seahorses away, unless kelp or a lantern shelters them.', 7);
        if (run.act >= run.tuning.surgeFrom) this.once('surge', 'Watch the arrows: they show which way the water is about to run.', 5);
        break;
      case 'mate': this.once('mate', 'A second moray has joined the hunt.', 5); break;
      case 'full': {
        const left = 3 - run.full;
        if (left > 0) this.now(`That pen is full. ${left === 1 ? 'One pen' : 'Two pens'} to go.`, 3.5);
        break;
      }
      case 'noLantern': this.now('No pearl in hand. Open clams hold them, and your chart shows where.', 3.5); break;
      case 'tideLow': this.now('The tide is about to turn. Pen a seahorse to hold it off.', 4.5); break;
      default: break;
    }
  }
}
