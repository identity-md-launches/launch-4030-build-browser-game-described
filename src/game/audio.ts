// Every sound is made here from oscillators and noise: the weight of the
// water, slow chords that brighten as the pens fill, the shepherd's call, the
// moray's growl, and each effect. Everything connects to the kit's output, so
// volume and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'kick' | 'flash' | 'dim' | 'winded' | 'full' | 'growl' | 'strike' | 'caught' | 'swallowed' | 'bite' | 'rescue' | 'repel' | 'ready' | 'tide' | 'shoal' | 'win' | 'lose';

export interface SoundState {
  /** 0 to 1: how much of the flock is penned. */
  warmth: number;
  /** 0 to 1: how fast the diver swims. */
  speed: number;
  calling: boolean;
  /** 0 to 1: how close the hunting moray is. */
  danger: number;
  /** 0 to 1: how near the tide is to turning. */
  turn: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
  /** A seahorse goes in: a bell note, higher for each one in a row. */
  chime(step: number): void;
}

const ROOT = 130.81;
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
const CHORDS: number[][] = [[-12, -5, 2, 4], [-15, -8, 0, 7], [-17, -5, -1, 4], [-10, -3, 2, 5]];
const SCALE = [0, 2, 4, 7, 9];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.connect(out);

  // A generated space: decaying noise, dark, as water is.
  const seconds = 3;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let soft = 0;
    for (let i = 0; i < data.length; i += 1) {
      const t = i / data.length;
      soft += ((Math.random() * 2 - 1) - soft) * (0.5 - t * 0.4);
      data[i] = soft * Math.pow(1 - t, 2.8) * 1.6;
    }
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.4;
  reverb.connect(wet).connect(out);
  const send = ctx.createGain();
  send.connect(reverb);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const noiseData = noise.getChannelData(0);
  for (let i = 0; i < noiseData.length; i += 1) noiseData[i] = Math.random() * 2 - 1;

  /** A bed of filtered noise that never stops. Returns its gain and its filter. */
  const bed = (type: BiquadFilterType, frequency: number, q: number, level: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(dry);
    source.start();
    return { gain, filter };
  };
  const deep = bed('lowpass', 130, 0.4, 0.34);
  const wash = bed('bandpass', 420, 0.6, 0.05);
  const swim = bed('bandpass', 700, 0.8, 0);

  // Pad: four voices, two detuned oscillators each, through one filter.
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 420;
  const padGain = ctx.createGain();
  padGain.gain.value = 0.035;
  padFilter.connect(padGain).connect(dry);
  padGain.connect(send);
  const voices = CHORDS[0].map((n) => [-6, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = note(n);
    osc.detune.value = cents;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

  // The call: a hummed fifth with a slow waver, held as long as the breath lasts.
  const callGain = ctx.createGain();
  callGain.gain.value = 0;
  const callFilter = ctx.createBiquadFilter();
  callFilter.type = 'lowpass';
  callFilter.frequency.value = 1200;
  callFilter.connect(callGain).connect(dry);
  callGain.connect(send);
  const waver = ctx.createOscillator();
  waver.frequency.value = 5.2;
  const waverDepth = ctx.createGain();
  waverDepth.gain.value = 9;
  waver.connect(waverDepth);
  waver.start();
  for (const [n, level, type] of [[12, 0.5, 'triangle'], [19, 0.3, 'sine'], [24, 0.18, 'sine']] as Array<[number, number, OscillatorType]>) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = note(n);
    waverDepth.connect(osc.detune);
    const g = ctx.createGain();
    g.gain.value = level;
    osc.connect(g).connect(callFilter);
    osc.start();
  }

  // Danger: two low notes a semitone apart, beating against each other.
  const dreadGain = ctx.createGain();
  dreadGain.gain.value = 0;
  const dreadFilter = ctx.createBiquadFilter();
  dreadFilter.type = 'lowpass';
  dreadFilter.frequency.value = 260;
  dreadFilter.connect(dreadGain).connect(dry);
  for (const n of [-19, -18]) {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = note(n);
    osc.connect(dreadFilter);
    osc.start();
  }

  /** One note: up in `attack`, away by `length`, sliding from one pitch to another. */
  const tone = (type: OscillatorType, from: number, to: number, length: number, level: number, delay = 0, attack = 0.008, echo = 0.6): void => {
    const at = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(10, from), at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(10, to), at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    const s = ctx.createGain();
    s.gain.value = echo;
    osc.connect(g).connect(dry);
    g.connect(s).connect(send);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const burst = (type: BiquadFilterType, from: number, to: number, q: number, length: number, level: number, delay = 0): void => {
    const at = ctx.currentTime + delay;
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(g).connect(dry);
    g.connect(send);
    source.start(at, Math.random());
    source.stop(at + length + 0.05);
  };
  const bell = (n: number, level: number, delay = 0): void => {
    tone('sine', note(n), note(n), 1.5, level, delay, 0.004, 0.9);
    tone('sine', note(n) * 2.76, note(n) * 2.76, 0.5, level * 0.35, delay, 0.003);
  };
  const bubbles = (count: number, level: number): void => {
    for (let i = 0; i < count; i += 1) { const f = 300 + Math.random() * 600; tone('sine', f, f * 1.9, 0.09, level, i * 0.05 + Math.random() * 0.04, 0.006, 0.3); }
  };

  let clock = 0;
  let chord = 0;
  let chordIn = 9;
  let bubbleIn = 3;
  let beatIn = 0;
  return {
    update(dt, state) {
      clock += dt;
      const t = ctx.currentTime;
      deep.gain.gain.setTargetAtTime(0.3 + Math.sin(clock * 0.23) * 0.07 + state.turn * 0.25, t, 0.4);
      wash.gain.gain.setTargetAtTime(0.045 + Math.sin(clock * 0.37) * 0.02 + state.turn * 0.12, t, 0.4);
      wash.filter.frequency.setTargetAtTime(400 + Math.sin(clock * 0.19) * 140 + state.turn * 380, t, 0.5);
      swim.gain.gain.setTargetAtTime(state.speed * 0.055 * (0.7 + 0.3 * Math.sin(clock * 9)), t, 0.08);
      callGain.gain.setTargetAtTime(state.calling ? 0.13 : 0, t, state.calling ? 0.06 : 0.16);
      dreadGain.gain.setTargetAtTime(state.danger * 0.17, t, 0.25);
      padGain.gain.setTargetAtTime(0.03 + state.warmth * 0.02, t, 1);
      padFilter.frequency.setTargetAtTime(380 + state.warmth * 900 + Math.sin(clock * 0.3) * 90, t, 0.8);
      chordIn -= dt;
      if (chordIn <= 0) {
        chordIn = 9;
        chord = (chord + 1) % CHORDS.length;
        CHORDS[chord].forEach((n, i) => { for (const osc of voices[i]) osc.frequency.setTargetAtTime(note(n - (state.turn > 0.5 && i === 2 ? 1 : 0)), t, 0.7); });
        if (state.warmth > 0.1) bell(CHORDS[chord][3] + 12, 0.02, 1.4);
        if (state.warmth > 0.4) bell(CHORDS[chord][2] + 24, 0.014, 2.9);
      }
      bubbleIn -= dt;
      if (bubbleIn <= 0) { bubbleIn = 2.4 + Math.random() * 3; bubbles(3 + Math.floor(Math.random() * 4), 0.022); }
      // As the tide is about to turn, a heartbeat that quickens.
      beatIn -= dt;
      if (state.turn > 0.05 && beatIn <= 0) {
        beatIn = 1.25 - state.turn * 0.65;
        tone('sine', 74, 42, 0.22, 0.3 * (0.4 + state.turn * 0.6), 0, 0.01, 0.1);
        tone('sine', 66, 40, 0.2, 0.2 * (0.4 + state.turn * 0.6), 0.17, 0.01, 0.1);
      }
    },
    chime(step) {
      const n = SCALE[(step - 1) % SCALE.length] + 12 + Math.floor((step - 1) / SCALE.length) * 12;
      bell(n, 0.13);
      bell(n + 7, 0.05, 0.07);
    },
    play(name) {
      switch (name) {
        case 'kick': burst('bandpass', 500, 1500, 0.8, 0.32, 0.26); bubbles(6, 0.035); break;
        case 'flash': burst('highpass', 3000, 900, 0.5, 0.5, 0.2); tone('triangle', 1500, 220, 0.5, 0.2); tone('sine', 110, 45, 0.4, 0.34); break;
        case 'dim': tone('square', 210, 150, 0.1, 0.035); break;
        case 'winded': bubbles(9, 0.045); tone('sine', 260, 130, 0.35, 0.07); break;
        case 'full': [0, 4, 7, 12, 16].forEach((n, i) => bell(n + 12, 0.11, i * 0.11)); tone('triangle', note(-12), note(-12), 2.4, 0.16, 0, 0.05); break;
        case 'growl': tone('sawtooth', 70, 112, 0.7, 0.13, 0, 0.12); tone('sawtooth', 74, 119, 0.7, 0.1, 0, 0.12); break;
        case 'strike': burst('bandpass', 260, 1300, 1.1, 0.35, 0.4); tone('sawtooth', 160, 55, 0.35, 0.15); break;
        case 'caught': tone('square', 720, 210, 0.3, 0.07); burst('lowpass', 900, 200, 1, 0.18, 0.4); break;
        case 'swallowed': tone('sine', 190, 52, 0.7, 0.24); tone('triangle', note(3), note(-4), 0.9, 0.08, 0.1); break;
        case 'bite': burst('lowpass', 1300, 130, 1, 0.28, 0.55); tone('sine', 130, 38, 0.4, 0.4); break;
        case 'rescue': [7, 12, 19].forEach((n, i) => bell(n + 12, 0.1, i * 0.08)); break;
        case 'repel': tone('sawtooth', 210, 62, 0.55, 0.13, 0, 0.02); break;
        case 'ready': bell(24, 0.04); break;
        case 'tide': tone('triangle', note(-5), note(-6), 2.2, 0.17, 0, 0.3); tone('triangle', note(1), note(0), 2.2, 0.1, 0, 0.3); break;
        case 'shoal': [16, 14, 19, 21].forEach((n, i) => bell(n + 12, 0.035, i * 0.14)); break;
        case 'win': [0, 4, 7, 11, 12, 16, 19, 24].forEach((n, i) => bell(n + 12, 0.1, i * 0.14)); tone('triangle', note(-12), note(-12), 4, 0.15, 0, 0.2); break;
        default: [7, 3, 0, -5].forEach((n, i) => tone('triangle', note(n), note(n - 1), 1.3, 0.12, i * 0.34, 0.04)); break;
      }
    },
  };
}
