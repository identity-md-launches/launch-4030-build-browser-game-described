// How hard a run is. A run has three acts, one for each pen's worth of
// seahorses brought in: slack water, when only the moray is about; the bloom,
// when jellies drift in; and the turn, when the water starts to surge. The
// tide chosen on the title screen says how each act plays.
export interface Tuning {
  /** Seconds of slack water at the start. Also the most the tide can be held off. */
  readonly tide: number;
  /** Seconds won back by each seahorse penned, by act. It shrinks, so the pressure rises. */
  readonly perHorse: readonly number[];
  /** Seconds won back by filling a pen. */
  readonly perPen: number;
  /** Seconds before the moray first comes out, and how long it rests after a hunt. */
  readonly firstHunt: number;
  readonly rest: number;
  /** The moray's temper by act: it swims faster and rests less. */
  readonly temper: readonly number[];
  /** The act in which a second moray joins, or 3 for never. */
  readonly mateFrom: number;
  /** Jellies in the basin, by act. */
  readonly jellies: readonly number[];
  readonly sting: number;
  /** The act in which the water starts to surge, how often, and how hard. */
  readonly surgeFrom: number;
  readonly surgeEvery: number;
  readonly surgePush: number;
  /** What the final score is multiplied by on a win. */
  readonly worth: number;
}

const GENTLE: Tuning = {
  tide: 116, perHorse: [8.5, 7.5, 6.5], perPen: 26, firstHunt: 24, rest: 12, temper: [0, 1, 1.8], mateFrom: 3,
  jellies: [0, 5, 7], sting: 0.08, surgeFrom: 2, surgeEvery: 24, surgePush: 3.2, worth: 1,
};
const STRONG: Tuning = {
  tide: 108, perHorse: [8, 7.2, 6.4], perPen: 24, firstHunt: 16, rest: 10, temper: [0.6, 1.6, 2.4], mateFrom: 2,
  jellies: [0, 7, 9], sting: 0.12, surgeFrom: 2, surgeEvery: 20, surgePush: 3.9, worth: 1.25,
};
const WILD: Tuning = {
  tide: 100, perHorse: [7.6, 6.8, 6.2], perPen: 22, firstHunt: 9, rest: 8, temper: [1, 1.6, 2.2], mateFrom: 1,
  jellies: [2, 7, 10], sting: 0.15, surgeFrom: 1, surgeEvery: 17, surgePush: 4.5, worth: 1.6,
};

export const tuningFor = (choice: string): Tuning => (choice === 'wild' ? WILD : choice === 'spring' ? STRONG : GENTLE);
