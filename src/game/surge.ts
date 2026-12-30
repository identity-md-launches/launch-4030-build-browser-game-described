// Surges: as the tide starts to turn, the water leans one way, then sweeps the
// whole basin. It carries the diver a little, and loose seahorses and jellies
// a lot. Kelp and lanterns shelter seahorses from it.
export type SurgeNews = 'none' | 'warn' | 'run';

const WARN = 2.8;
const RUN = 3.4;

export class Surge {
  phase: 'calm' | 'warn' | 'run' = 'calm';
  /** The way it runs, 1 long. */
  x = 1;
  z = 0;
  /** 0 to 1: how hard it is running now. */
  power = 0;
  private timer = 9;

  reset(): void { this.phase = 'calm'; this.power = 0; this.timer = 9; }

  step(dt: number, every: number): SurgeNews {
    this.timer -= dt;
    const want = this.phase === 'run' ? 1 : this.phase === 'warn' ? 0.1 : 0;
    this.power += (want - this.power) * Math.min(1, dt * (this.phase === 'run' ? 3 : 1.8));
    if (this.timer > 0) return 'none';
    if (this.phase === 'calm') {
      const a = Math.random() * Math.PI * 2;
      this.x = Math.sin(a);
      this.z = Math.cos(a);
      this.phase = 'warn';
      this.timer = WARN;
      return 'warn';
    }
    if (this.phase === 'warn') { this.phase = 'run'; this.timer = RUN; return 'run'; }
    this.phase = 'calm';
    this.timer = every * (0.8 + Math.random() * 0.4);
    return 'none';
  }
}
