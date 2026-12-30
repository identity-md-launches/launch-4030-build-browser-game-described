// The basin: where everything stands, how high the sea floor is, and what
// blocks the way. Plain numbers only, so the rules of the run (run.ts) can be
// played without drawing anything.
//
// Distances are metres. The middle of the basin is 0, 0 and north is -z.

/** How far from the middle the diver can swim. */
export const REACH = 42;
export const PEN_RADIUS = 5.2;
/** Half the width of a pen's gate, as an angle seen from the pen's middle. */
export const GATE_HALF = 0.62;
export const PEN_SIZE = 12;

export interface Circle { readonly x: number; readonly z: number; readonly r: number }
export interface PenSite {
  readonly x: number;
  readonly z: number;
  /** Direction from the pen's middle to its gate, as atan2(x, z). It faces the middle of the basin. */
  readonly gate: number;
  readonly name: string;
  readonly color: number;
}

const penAt = (degrees: number, name: string, color: number): PenSite => {
  const a = (degrees * Math.PI) / 180;
  const x = Math.sin(a) * 30;
  const z = -Math.cos(a) * 30;
  return { x, z, gate: Math.atan2(-x, -z), name, color };
};

export const PENS: readonly PenSite[] = [
  penAt(0, 'Amber', 0xffb84d),
  penAt(120, 'Rose', 0xff7d9c),
  penAt(240, 'Jade', 0x5fe8b0),
];

/** Where the moray lives: three holes in the rim, each between two pens. The angle is atan2(x, z). */
export const DENS: readonly { readonly x: number; readonly z: number; readonly angle: number }[] = [60, 180, 300].map((degrees) => {
  const a = (degrees * Math.PI) / 180;
  const x = Math.sin(a) * 43;
  const z = -Math.cos(a) * 43;
  return { x, z, angle: Math.atan2(x, z) };
});

/** Stands of tall kelp. Seahorses shelter here; swimming through is slow. */
export const KELP: readonly Circle[] = [
  { x: -13, z: -12, r: 6 },
  { x: 14, z: -13, r: 6.5 },
  { x: 1, z: 15, r: 5.8 },
  { x: -35, z: -4, r: 5.5 },
  { x: 35, z: -5, r: 5.5 },
  { x: 13, z: 31, r: 6 },
  { x: -14, z: 31, r: 6.2 },
  { x: -20, z: -30, r: 6 },
  { x: 20, z: -31, r: 5.8 },
  { x: -16, z: 6, r: 4.4 },
  { x: 17, z: 4, r: 3.8 },
];

/** Boulders on the sea floor. */
export const ROCKS: readonly Circle[] = [
  { x: 8.5, z: -21.5, r: 2.2 },
  { x: -8, z: -22.5, r: 1.8 },
  { x: 25, z: -14, r: 2.6 },
  { x: -25, z: -14, r: 2.2 },
  { x: -6, z: 24, r: 2 },
  { x: 7, z: 24.5, r: 1.6 },
  { x: 32, z: 26, r: 2.4 },
  { x: -32, z: 26, r: 2.3 },
  { x: 38, z: 8, r: 2 },
  { x: -38, z: 8, r: 1.8 },
  { x: 7.5, z: -6.5, r: 1.3 },
  { x: -7, z: -1.5, r: 1.1 },
  { x: -4, z: -39, r: 1.8 },
];

/** Beds of giant clams. The first is near where a run starts; two lie at the mouths of the moray's holes. */
export const CLAMS: readonly { readonly x: number; readonly z: number }[] = [
  { x: 1.5, z: -11 },
  { x: 31, z: -20 },
  { x: -31, z: -20 },
  { x: 0, z: 36.5 },
  { x: -8.5, z: 12.5 },
  { x: 36.5, z: 17 },
  { x: -36.5, z: 17 },
];

const hash = (x: number, z: number): number => {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** Smooth noise, 0 to 1. */
export function noise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  let fx = x - ix;
  let fz = z - iz;
  fx = fx * fx * (3 - 2 * fx);
  fz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz);
  const b = hash(ix + 1, iz);
  const c = hash(ix, iz + 1);
  const d = hash(ix + 1, iz + 1);
  return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
}

/** Height of the sea floor. Level inside the pens, dunes between, cliffs outside the basin. */
export function floorAt(x: number, z: number): number {
  let h = (noise(x * 0.09 + 4, z * 0.09) - 0.5) * 2.2 + (noise(x * 0.26, z * 0.26 + 9) - 0.5) * 0.7;
  for (const pen of PENS) {
    const d = Math.hypot(x - pen.x, z - pen.z);
    if (d < 11) h *= Math.min(1, Math.max(0, (d - 6) / 5));
  }
  const r = Math.hypot(x, z);
  if (r > 42.5) {
    const up = Math.min(1, (r - 42.5) / 9);
    h += up * up * (3 - 2 * up) * (7 + noise(x * 0.16, z * 0.16) * 6) + Math.max(0, r - 51) * 0.12;
  }
  return h;
}

/** How deep in a stand of kelp a place is: 0 outside, 1 well inside. */
export function kelpAt(x: number, z: number): number {
  let most = 0;
  for (const k of KELP) {
    const d = Math.hypot(x - k.x, z - k.z);
    if (d < k.r) most = Math.max(most, Math.min(1, (k.r - d) / 1.6));
  }
  return most;
}

/** Shortest turn from one heading to another. */
export function turnTo(from: number, to: number): number {
  let d = to - from;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export interface Body { x: number; z: number }

/** Keeps something inside the basin and out of the boulders. */
export function resolve(body: Body, radius: number, reach = REACH): void {
  for (const rock of ROCKS) {
    const dx = body.x - rock.x;
    const dz = body.z - rock.z;
    const d = Math.hypot(dx, dz);
    const least = rock.r + radius;
    if (d < least) {
      const k = d > 0.001 ? least / d : 1;
      body.x = rock.x + (d > 0.001 ? dx * k : least);
      body.z = rock.z + dz * k;
    }
  }
  const r = Math.hypot(body.x, body.z);
  if (r > reach) { body.x *= reach / r; body.z *= reach / r; }
}
