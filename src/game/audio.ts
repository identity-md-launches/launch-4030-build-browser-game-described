// Every sound is made here from oscillators and noise. There is a bed that
// never stops (the weight of the water, slow chords), music that gains a part
// in each act (a harp, then a bass and a pulse, then drums) and a tune that
// grows as the pens fill, the creatures' own voices, and an effect for each
// event, placed left or right by where it happens. Everything goes through one
// limiter into the kit's output, so volume and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'kick' | 'flash' | 'dim' | 'winded' | 'full' | 'growl' | 'strike' | 'caught' | 'swallowed' | 'bite' | 'rescue' | 'repel' | 'ready' | 'tide' | 'shoal' | 'win' | 'lose' | 'sting' | 'startle' | 'shove' | 'clam' | 'pearl' | 'pinch' | 'lantern' | 'lanternOut' | 'surgeWarn' | 'surge' | 'act' | 'mate';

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
  /** 0 slack water, 1 the bloom, 2 the turn. */
  act: number;
  /** 0 to 1: how hard the water is surging. */
  surge: number;
  /** 0 to 1: how far a pearl has been worked loose. */
  prise: number;
  /** How many seahorses are following. */
  followers: number;
  /** 0 to 1: how close the nearest jelly is. */
  jelly: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** Where the next sounds come from: `pan` -1 left to 1 right, `near` 1 beside the diver, falling to 0. */
  place(pan: number, near: number): void;
  play(name: SoundName): void;
  /** A seahorse goes in: a bell note, higher for each one in a row. */
  chime(step: number): void;
}

/** C below middle C. Notes are counted in semitones from here. */
const ROOT = 130.81;
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
const CHORDS: number[][] = [[-12, -5, 2, 4], [-15, -8, 0, 7], [-17, -5, -1, 4], [-10, -3, 2, 5]];
const SCALE = [0, 2, 4, 7, 9];
/** Seconds between eighth notes, by act. */
const BEAT = [0.46, 0.4, 0.33];
/** Which voice of the chord the harp plucks on each of sixteen eighths, by act. -1 rests, 4 and up are an octave higher. */
const HARP = [
  [0, -1, 2, -1, 3, -1, 6, -1, -1, 1, -1, 3, -1, -1, 5, -1],
  [0, 2, 1, 3, 6, -1, 3, 2, 0, 2, 1, 3, 7, -1, 6, 3],
  [0, 3, 2, 6, 1, 3, 7, 3, 0, 3, 2, 6, 5, 7, 6, 3],
];
/** The tune: when each note starts in sixty-four eighths, its pitch and how long it is held. */
const TUNE: Array<[number, number, number]> = [
  [0, 19, 5], [6, 16, 2], [8, 14, 7], [16, 12, 4], [20, 16, 3], [24, 14, 7],
  [32, 24, 4], [36, 21, 3], [40, 19, 6], [48, 16, 3], [51, 19, 4], [56, 14, 7],
];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Loud moments lean on each other here instead of clipping.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -16;
  limiter.knee.value = 14;
  limiter.ratio.value = 5;
  limiter.attack.value = 0.004;
  limiter.release.value = 0.2;
  limiter.connect(out);
  const dry = ctx.createGain();
  dry.connect(limiter);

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
  wet.gain.value = 0.42;
  reverb.connect(wet).connect(limiter);
  const send = ctx.createGain();
  send.connect(reverb);
  // The harp also repeats itself, softer each time.
  const echo = ctx.createDelay(1);
  echo.delayTime.value = 0.36;
  const again = ctx.createGain();
  again.gain.value = 0.36;
  const echoTone = ctx.createBiquadFilter();
  echoTone.type = 'lowpass';
  echoTone.frequency.value = 1500;
  echo.connect(echoTone).connect(again).connect(echo);
  again.connect(dry);
  const harp = ctx.createGain();
  harp.connect(dry);
  harp.connect(send);
  harp.connect(echo);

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

  /** Notes that are always sounding, at no strength until they are wanted. */
  const drone = (notes: Array<[number, number, OscillatorType]>, cut: number, echoes: boolean, wavers: number): GainNode => {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cut;
    filter.connect(gain).connect(dry);
    if (echoes) gain.connect(send);
    const waver = ctx.createOscillator();
    waver.frequency.value = 5.2;
    const depth = ctx.createGain();
    depth.gain.value = wavers;
    waver.connect(depth);
    waver.start();
    for (const [n, level, type] of notes) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = note(n);
      depth.connect(osc.detune);
      const g = ctx.createGain();
      g.gain.value = level;
      osc.connect(g).connect(filter);
      osc.start();
    }
    return gain;
  };
  // The call: a hummed fifth with a slow waver, held as long as the breath lasts.
  const callGain = drone([[12, 0.5, 'triangle'], [19, 0.3, 'sine'], [24, 0.18, 'sine']], 1200, true, 9);
  // Danger: two low notes a semitone apart, beating against each other.
  const dreadGain = drone([[-19, 1, 'sawtooth'], [-18, 1, 'sawtooth']], 260, false, 0);
  // A jelly close by: a thin glassy ring, a little out of tune with everything.
  const jellyGain = drone([[30.4, 0.5, 'sine'], [37.2, 0.3, 'sine'], [30.9, 0.4, 'sine']], 4000, true, 22);

  // Where one-off sounds go. `place` points them left or right.
  const panner = ctx.createStereoPanner();
  panner.connect(dry);
  const pannedSend = ctx.createGain();
  panner.connect(pannedSend).connect(send);
  pannedSend.gain.value = 0.5;
  let louder = 1;
  let placed = false;

  /** One note: up in `attack`, away by `length`, sliding from one pitch to another. `through` sends it to one of the instruments. */
  const tone = (type: OscillatorType, from: number, to: number, length: number, level: number, delay = 0, attack = 0.008, echoes = 0.6, through: GainNode | null = null): void => {
    const at = ctx.currentTime + Math.max(0, delay);
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(10, from), at);
    osc.frequency.exponentialRampToValueAtTime(Math.max(10, to), at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * (through ? 1 : louder)), at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(g);
    if (through) g.connect(through);
    else if (placed) g.connect(panner);
    else {
      g.connect(dry);
      const s = ctx.createGain();
      s.gain.value = echoes;
      g.connect(s).connect(send);
    }
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const burst = (type: BiquadFilterType, from: number, to: number, q: number, length: number, level: number, delay = 0, through: GainNode | null = null): void => {
    const at = ctx.currentTime + Math.max(0, delay);
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + length);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * (through ? 1 : louder)), at + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(g);
    if (through) g.connect(through);
    else if (placed) g.connect(panner);
    else { g.connect(dry); g.connect(send); }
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

  /** One eighth note of the music, `delay` seconds from now. */
  const playStep = (step: number, delay: number, s: SoundState): void => {
    const act = Math.min(2, Math.max(0, s.act));
    const bar = step % 16;
    const now = CHORDS[Math.floor(step / 16) % CHORDS.length];
    const beat = BEAT[act];
    if (bar === 0) {
      const t = ctx.currentTime + delay;
      now.forEach((n, i) => { for (const osc of voices[i]) osc.frequency.setTargetAtTime(note(n - (s.turn > 0.5 && i === 2 ? 1 : 0)), t, 0.5); });
    }
    const pluck = HARP[act][bar];
    if (pluck >= 0) {
      const f = note(now[pluck % 4] + (pluck > 3 ? 12 : 0) + 12);
      const level = (bar % 8 === 0 ? 0.075 : 0.05) * (0.75 + s.warmth * 0.5);
      tone('triangle', f, f, 0.7, level, delay, 0.004, 0, harp);
      tone('sine', f * 2, f * 2, 0.25, level * 0.4, delay, 0.003, 0, harp);
    }
    // The bloom brings a bass, the turn brings drums.
    if (act > 0 && (bar % 8 === 0 || bar % 8 === 5 || (act > 1 && bar % 8 === 3))) {
      const f = note(now[0]);
      tone('triangle', f, f, beat * 2.2, 0.13, delay, 0.012, 0.1);
      tone('sine', f / 2, f / 2, beat * 2.2, 0.12, delay, 0.012, 0);
    }
    if (act > 0 && bar % 4 === 2) burst('highpass', 5200, 4200, 0.7, 0.06, act > 1 ? 0.035 : 0.018, delay, harp);
    if (act > 1) {
      if (bar % 8 === 0 || bar % 8 === 6) tone('sine', 118, 46, 0.24, 0.24, delay, 0.005, 0.15);
      if (bar % 8 === 4) { tone('sine', 196, 92, 0.18, 0.12, delay, 0.004, 0.4); burst('bandpass', 1400, 700, 0.8, 0.12, 0.05, delay); }
      if (bar % 2 === 1) burst('highpass', 7000, 6000, 0.7, 0.035, 0.014, delay);
    }
    // The tune comes in once a few are home, and holds its breath while the moray is close.
    if (s.warmth > 0.08 && s.danger < 0.6) {
      for (const [when, n, held] of TUNE) {
        if (when !== step % 64) continue;
        const level = 0.03 + s.warmth * 0.045;
        tone('sine', note(n + 12), note(n + 12), held * beat * 1.15, level, delay, 0.07, 1);
        tone('triangle', note(n), note(n), held * beat * 1.1, level * 0.55, delay, 0.09, 0.8);
      }
    }
  };

  let clock = 0;
  let step = 0;
  /** When the next eighth note is due, on the sound clock. */
  let due = 0;
  let last = -1;
  let bubbleIn = 3;
  let beatIn = 0;
  let tickIn = 0;
  let chirpIn = 0.5;
  return {
    update(dt, state) {
      const t = ctx.currentTime;
      // Until the browser lets sound start, the clock stands still and nothing is queued up.
      if (t === last) return;
      last = t;
      clock += dt;
      deep.gain.gain.setTargetAtTime(0.3 + Math.sin(clock * 0.23) * 0.07 + state.turn * 0.25, t, 0.4);
      wash.gain.gain.setTargetAtTime(0.045 + Math.sin(clock * 0.37) * 0.02 + state.turn * 0.12 + state.surge * 0.4, t, state.surge > 0.2 ? 0.15 : 0.4);
      wash.filter.frequency.setTargetAtTime(400 + Math.sin(clock * 0.19) * 140 + state.turn * 380 + state.surge * 700, t, 0.4);
      swim.gain.gain.setTargetAtTime(state.speed * 0.055 * (0.7 + 0.3 * Math.sin(clock * 9)), t, 0.08);
      callGain.gain.setTargetAtTime(state.calling ? 0.12 : 0, t, state.calling ? 0.06 : 0.16);
      dreadGain.gain.setTargetAtTime(state.danger * 0.17, t, 0.25);
      jellyGain.gain.setTargetAtTime(state.jelly * state.jelly * 0.028, t, 0.2);
      padGain.gain.setTargetAtTime(0.03 + state.warmth * 0.02, t, 1);
      padFilter.frequency.setTargetAtTime(380 + state.warmth * 900 + Math.sin(clock * 0.3) * 90, t, 0.8);
      if (due < t - 0.3) due = t + 0.05;
      while (due < t + 0.12) {
        playStep(step, due - t, state);
        due += BEAT[Math.min(2, Math.max(0, state.act))] * (1 - state.turn * 0.12);
        step += 1;
      }
      // Followers answer the call in small bright chirps, more of them the more there are.
      chirpIn -= dt;
      if (chirpIn <= 0) {
        chirpIn = 0.25 + Math.random() * 1.1 / Math.max(1, state.followers);
        if (state.followers > 0) { const f = note(SCALE[Math.floor(Math.random() * 5)] + 36); tone('sine', f, f * 1.12, 0.1, 0.016, 0, 0.01, 1); if (Math.random() < 0.5) tone('sine', f * 1.12, f * 1.34, 0.08, 0.012, 0.09, 0.01, 1); }
      }
      // The pearl creaks as it comes loose.
      tickIn -= dt;
      if (state.prise > 0 && tickIn <= 0) { tickIn = 0.11; tone('square', 260 + state.prise * 420, 240 + state.prise * 420, 0.05, 0.03, 0, 0.004, 0.2); }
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
    place(pan, near) {
      placed = Math.abs(pan) > 0.05 || near < 0.98;
      louder = 0.25 + 0.75 * Math.min(1, Math.max(0, near));
      if (placed) panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, pan)), ctx.currentTime);
    },
    chime(count) {
      const n = SCALE[(count - 1) % SCALE.length] + 12 + Math.min(1, Math.floor((count - 1) / SCALE.length)) * 12;
      bell(n, 0.13);
      bell(n + 7, 0.05, 0.07);
    },
    play(name) {
      if (ctx.currentTime === 0) return;
      switch (name) {
        case 'kick': burst('bandpass', 500, 1500, 0.8, 0.32, 0.26); bubbles(6, 0.035); break;
        case 'flash': burst('highpass', 3000, 900, 0.5, 0.5, 0.2); tone('triangle', 1500, 220, 0.5, 0.2); tone('sine', 110, 45, 0.4, 0.34); break;
        case 'dim': tone('square', 210, 150, 0.1, 0.035); break;
        case 'winded': bubbles(9, 0.045); tone('sine', 260, 130, 0.35, 0.07); break;
        case 'full': [0, 4, 7, 12, 16].forEach((n, i) => bell(n + 12, 0.11, i * 0.11)); tone('triangle', note(-12), note(-12), 2.4, 0.16, 0, 0.05); burst('bandpass', 700, 3200, 0.6, 1.3, 0.09); break;
        case 'growl': tone('sawtooth', 70, 112, 0.7, 0.15, 0, 0.12); tone('sawtooth', 74, 119, 0.7, 0.12, 0, 0.12); burst('lowpass', 300, 160, 2, 0.7, 0.3); break;
        case 'strike': burst('bandpass', 260, 1300, 1.1, 0.35, 0.4); tone('sawtooth', 160, 55, 0.35, 0.15); break;
        case 'caught': tone('square', 720, 210, 0.3, 0.07); burst('lowpass', 900, 200, 1, 0.18, 0.4); break;
        case 'swallowed': tone('sine', 190, 52, 0.7, 0.24); tone('triangle', note(3), note(-4), 0.9, 0.08, 0.1); break;
        case 'bite': burst('lowpass', 1300, 130, 1, 0.28, 0.55); tone('sine', 130, 38, 0.4, 0.4); break;
        case 'rescue': [7, 12, 19].forEach((n, i) => bell(n + 12, 0.1, i * 0.08)); break;
        case 'repel': tone('sawtooth', 210, 62, 0.55, 0.13, 0, 0.02); burst('bandpass', 1600, 300, 1.4, 0.4, 0.2); break;
        case 'ready': bell(24, 0.04); break;
        case 'tide': tone('triangle', note(-5), note(-6), 2.2, 0.17, 0, 0.3); tone('triangle', note(1), note(0), 2.2, 0.1, 0, 0.3); break;
        case 'shoal': [16, 14, 19, 21].forEach((n, i) => bell(n + 12, 0.035, i * 0.14)); break;
        case 'sting': burst('highpass', 2600, 7000, 0.8, 0.22, 0.3); tone('square', 940, 180, 0.24, 0.08); tone('sine', 1900, 1300, 0.4, 0.06, 0.03); break;
        case 'startle': tone('sine', 1150, 1750, 0.09, 0.06); tone('sine', 1350, 2050, 0.09, 0.05, 0.07); break;
        case 'shove': tone('sine', 240, 520, 0.22, 0.14); tone('sine', 360, 170, 0.3, 0.09, 0.08); break;
        case 'clam': tone('triangle', 96, 150, 0.4, 0.13, 0, 0.05); bubbles(5, 0.03); bell(19, 0.03, 0.2); break;
        case 'pearl': [12, 16, 19, 24, 28].forEach((n, i) => bell(n + 5, 0.08, i * 0.06)); burst('highpass', 4000, 8000, 0.5, 0.3, 0.05); break;
        case 'pinch': burst('lowpass', 2200, 240, 1, 0.16, 0.55); tone('square', 190, 60, 0.2, 0.12); break;
        case 'lantern': tone('sine', 90, 60, 0.3, 0.3); burst('bandpass', 900, 2600, 0.7, 0.5, 0.12); [0, 7, 12].forEach((n, i) => bell(n + 5, 0.08, 0.08 + i * 0.1)); break;
        case 'lanternOut': tone('triangle', note(12), note(5), 0.7, 0.09, 0, 0.02); burst('lowpass', 1400, 300, 0.6, 0.4, 0.07); break;
        case 'surgeWarn': tone('sawtooth', 58, 87, 1.6, 0.11, 0, 0.5); burst('bandpass', 200, 620, 0.9, 2.2, 0.16); break;
        case 'surge': burst('bandpass', 420, 1100, 0.5, 1.6, 0.5); tone('sine', 62, 34, 1.2, 0.34, 0, 0.05); break;
        case 'act': tone('triangle', note(-12), note(-12), 2.6, 0.17, 0, 0.12); tone('triangle', note(-5), note(-5), 2.6, 0.12, 0.25, 0.12); bell(16, 0.06, 0.5); bell(14, 0.05, 0.95); break;
        case 'mate': tone('sawtooth', 58, 92, 0.9, 0.14, 0, 0.14); tone('sawtooth', 84, 130, 0.9, 0.1, 0.5, 0.14); break;
        case 'win': [0, 4, 7, 11, 12, 16, 19, 24].forEach((n, i) => bell(n + 12, 0.1, i * 0.14)); tone('triangle', note(-12), note(-12), 4, 0.15, 0, 0.2); [12, 16, 19].forEach((n) => tone('triangle', note(n), note(n), 3.6, 0.05, 1.1, 0.5)); break;
        default: [7, 3, 0, -5].forEach((n, i) => tone('triangle', note(n), note(n - 1), 1.3, 0.12, i * 0.34, 0.04)); burst('lowpass', 500, 90, 0.5, 2.4, 0.4); break;
      }
    },
  };
}
