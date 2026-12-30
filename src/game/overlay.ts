// What is drawn over the view on the kit's HUD canvas: a round chart of the
// basin that turns with the camera, a count over each pen, a warning on the
// seahorse a moray wants, pointers and a row of followers around the diver,
// words that rise from what just happened, arrows for a surge, and the edges
// of the screen. Everything is placed from the kit's layout, so it keeps clear of
// the kit's own pieces on a wide view and on a phone, upright or on its side.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import type { Eel } from './eel';
import { CALL_HOLDS } from './flock';
import { LANTERN_GUARD } from './lanterns';
import type { Run } from './run';
import { KELP, PENS, PEN_SIZE, REACH } from './map';

/** A few words that rise from a place and fade. */
export interface Popup { x: number; y: number; z: number; text: string; tone: 'good' | 'bad'; age: number }
export const POPUP_LIFE = 1.5;

export interface OverlayState {
  popups: readonly Popup[];
  camera: THREE.PerspectiveCamera;
  /** The way the camera faces, as atan2(x, z). */
  yaw: number;
  run: Run;
  diverY: number;
  /** 1 right after a bite, falling to 0. */
  hurt: number;
  turn: number;
  reducedMotion: boolean;
  time: number;
}

const FACE = 'system-ui, -apple-system, Segoe UI, sans-serif';
const INK = 'rgba(234, 250, 244, 0.96)';
const PANEL = 'rgba(3, 22, 29, 0.72)';
const ALARM = '#ff6b5e';
const JELLY = '#c9a4ff';
const PEARL = '#fff3dc';
const css = PENS.map((p) => `#${p.color.toString(16).padStart(6, '0')}`);
const spot = new THREE.Vector3();

interface Chart { x: number; y: number; r: number }

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Chromium goes on showing the last picture after a frame that only clears, so the chart stayed up
  // behind the end screen. One dot too faint to see makes the empty frame count.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.01)';
  ctx.fillRect(0, 0, 1, 1);
}

/** The chart's place: the top right corner of what the kit leaves free. */
function chartAt(layout: HudLayout): Chart {
  const free = layout.free;
  const wide = free.right - free.left;
  const tall = free.bottom - free.top;
  const most = layout.shape === 'wide' ? 76 : 48;
  const r = Math.max(24, Math.min(most, wide * 0.2, tall * 0.34));
  const margin = layout.shape === 'wide' ? 20 : 10;
  return { x: free.right - margin - r, y: free.top + margin + r, r };
}

function edge(ctx: CanvasRenderingContext2D, w: number, h: number, from: number, rgb: string, alpha: number): void {
  if (alpha < 0.01) return;
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * from, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  g.addColorStop(0, `rgba(${rgb}, 0)`);
  g.addColorStop(1, `rgba(${rgb}, ${alpha.toFixed(3)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function drawChart(ctx: CanvasRenderingContext2D, chart: Chart, s: OverlayState): void {
  const { x, y, r } = chart;
  const scale = (r - 5) / REACH;
  const c = Math.cos(s.yaw);
  const n = Math.sin(s.yaw);
  // The way the camera faces is up.
  const px = (wx: number, wz: number): number => x + (-wx * c + wz * n) * scale;
  const py = (wx: number, wz: number): number => y - (wx * n + wz * c) * scale;
  ctx.fillStyle = PANEL;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(234, 250, 244, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = 'rgba(122, 170, 84, 0.34)';
  for (const k of KELP) {
    ctx.beginPath();
    ctx.arc(px(k.x, k.z), py(k.x, k.z), k.r * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  const run = s.run;
  PENS.forEach((pen, i) => {
    const cx = px(pen.x, pen.z);
    const cy = py(pen.x, pen.z);
    const size = Math.max(5, r * 0.13);
    ctx.lineWidth = Math.max(2, r * 0.045);
    ctx.strokeStyle = 'rgba(234, 250, 244, 0.28)';
    ctx.beginPath();
    ctx.arc(cx, cy, size, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = css[i];
    ctx.beginPath();
    ctx.arc(cx, cy, size, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * run.flock.inPen[i]) / PEN_SIZE);
    ctx.stroke();
    ctx.fillStyle = css[i];
    ctx.beginPath();
    ctx.arc(cx, cy, size * (run.flock.inPen[i] >= PEN_SIZE ? 0.75 : 0.32), 0, Math.PI * 2);
    ctx.fill();
  });
  for (const h of run.flock.horses) {
    if (h.state !== 'free' && h.state !== 'held') continue;
    ctx.fillStyle = h.state === 'held' ? ALARM : '#ffe9b0';
    ctx.beginPath();
    ctx.arc(px(h.x, h.z), py(h.x, h.z), Math.max(1.6, r * 0.032), 0, Math.PI * 2);
    ctx.fill();
  }
  const tri = (wx: number, wz: number, heading: number, size: number, color: string): void => {
    ctx.save();
    ctx.translate(px(wx, wz), py(wx, wz));
    ctx.rotate(s.yaw - heading);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.72, size * 0.8);
    ctx.lineTo(0, size * 0.4);
    ctx.lineTo(-size * 0.72, size * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  for (const l of run.lanterns.all) {
    if (l.left <= 0) continue;
    ctx.strokeStyle = '#ffd795';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(px(l.x, l.z), py(l.x, l.z), LANTERN_GUARD * scale, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Pearls are diamonds. Jellies are open squares, so neither rests on colour alone.
  for (const m of run.clams.all) {
    if (!m.pearl) continue;
    const cx = px(m.x, m.z);
    const cy = py(m.x, m.z);
    const k = Math.max(3.4, r * 0.062);
    ctx.fillStyle = PEARL;
    ctx.beginPath();
    ctx.moveTo(cx, cy - k); ctx.lineTo(cx + k, cy); ctx.lineTo(cx, cy + k); ctx.lineTo(cx - k, cy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = JELLY;
  ctx.lineWidth = 1.5;
  for (const j of run.bloom.jellies) {
    if (!j.here) continue;
    const k = Math.max(2, r * 0.036);
    ctx.strokeRect(px(j.x, j.z) - k, py(j.x, j.z) - k, k * 2, k * 2);
  }
  for (const eel of run.eels) {
    if (!eel.out) continue;
    const k = r * 0.075 * (s.reducedMotion ? 1 : 1 + Math.sin(s.time * 8) * 0.15);
    const ex = px(eel.x, eel.z);
    const ey = py(eel.x, eel.z);
    // The moray is a cross as well as red, so it does not rest on colour alone.
    ctx.strokeStyle = ALARM;
    ctx.lineWidth = Math.max(2, r * 0.05);
    ctx.beginPath();
    ctx.moveTo(ex - k, ey - k); ctx.lineTo(ex + k, ey + k);
    ctx.moveTo(ex + k, ey - k); ctx.lineTo(ex - k, ey + k);
    ctx.stroke();
  }
  tri(run.x, run.z, run.heading, Math.max(5, r * 0.11), INK);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const run = s.run;

  edge(ctx, w, h, 0.4, '1, 12, 18', 0.55);
  const throb = s.reducedMotion ? 0.8 : 0.75 + 0.25 * Math.sin(s.time * 5);
  edge(ctx, w, h, 0.35, '120, 40, 110', s.turn * 0.42 * throb);
  edge(ctx, w, h, 0.3, '200, 40, 30', Math.min(0.7, Math.max(0, 0.5 - run.health) * 0.8 * throb + (s.reducedMotion ? 0 : s.hurt * 0.5)));

  const chart = chartAt(layout);
  const free = layout.free;
  const project = (x: number, y: number, z: number): boolean => {
    spot.set(x, y, z).project(s.camera);
    if (spot.z > 1 || spot.z < -1) return false;
    spot.x = (spot.x * 0.5 + 0.5) * w;
    spot.y = (0.5 - spot.y * 0.5) * h;
    return true;
  };
  /** Whether a box that size, centred there, stands clear in the free room and off the chart. */
  const clear = (x: number, y: number, halfWide: number, halfTall: number): boolean =>
    x - halfWide > free.left + 6 && x + halfWide < free.right - 6 && y - halfTall > free.top + 6 && y + halfTall < free.bottom - 6
    && !(x + halfWide > chart.x - chart.r - 6 && y - halfTall < chart.y + chart.r + 6);

  /** Words already on the view. What rises later steps over them. */
  const taken: { x: number; y: number; half: number }[] = [];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 14px ${FACE}`;
  PENS.forEach((pen, i) => {
    const held = run.flock.inPen[i];
    const words = held >= PEN_SIZE ? 'Full' : `${held} of ${PEN_SIZE}`;
    // Half of the words, their dot, the gap between and the ends of the pill.
    const half = (ctx.measureText(words).width + 14 + 24) / 2;
    if (!project(pen.x, 5, pen.z) || !clear(spot.x, spot.y, half, 14)) return;
    taken.push({ x: spot.x, y: spot.y, half });
    ctx.fillStyle = PANEL;
    ctx.beginPath();
    ctx.roundRect(spot.x - half, spot.y - 13, half * 2, 26, 13);
    ctx.fill();
    ctx.fillStyle = css[i];
    ctx.beginPath();
    ctx.arc(spot.x - half + 16, spot.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(words, spot.x + 7, spot.y + 0.5);
  });

  // The seahorse a moray is after, or has.
  const mark = (eel: Eel): void => {
  const prey = run.flock.horses[eel.state === 'carry' ? eel.held : eel.target];
  if (prey && eel.out && (eel.hunting || eel.state === 'carry') && project(prey.x, 2, prey.z) && clear(spot.x, spot.y - 20, 18, 34)) {
    const near = eel.state !== 'seek';
    const beat = s.reducedMotion || !near ? 1 : 1 + Math.sin(s.time * 14) * 0.12;
    ctx.strokeStyle = ALARM;
    ctx.globalAlpha = near ? 1 : 0.65;
    ctx.lineWidth = near ? 3 : 2;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, 20 * beat, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (near) {
      ctx.fillStyle = ALARM;
      ctx.beginPath();
      ctx.arc(spot.x, spot.y - 34, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1c0504';
      ctx.fillText('!', spot.x, spot.y - 33);
    }
  }
  };
  for (const eel of run.eels) mark(eel);

  // Pointers around the diver: to the nearest open pen while leading, and to the moray while it hunts.
  if (project(run.x, s.diverY, run.z)) {
    const cx = spot.x;
    const cy = spot.y;
    /** How far out along `a` a mark may sit: as far as wanted, or as near as keeps it in the free room. 0: there is no room. */
    const reach = (a: number, wanted: number, half: number): number => {
      for (let d = wanted; d > 24; d -= 5) if (clear(cx + Math.cos(a) * d, cy + Math.sin(a) * d, half, half)) return d;
      return 0;
    };
    const point = (x: number, z: number, color: string, size: number): void => {
      const dx = x - run.x;
      const dz = z - run.z;
      const right = -dx * Math.cos(s.yaw) + dz * Math.sin(s.yaw);
      const ahead = dx * Math.sin(s.yaw) + dz * Math.cos(s.yaw);
      const a = Math.atan2(-ahead * 0.84, right);
      const r = reach(a, Math.min(w, h) * 0.13 + 14, size + 2);
      if (r === 0) return;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.rotate(a);
      ctx.fillStyle = color;
      ctx.strokeStyle = 'rgba(2, 16, 22, 0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(size, 0);
      ctx.lineTo(-size * 0.7, -size * 0.75);
      ctx.lineTo(-size * 0.3, 0);
      ctx.lineTo(-size * 0.7, size * 0.75);
      ctx.closePath();
      ctx.stroke();
      ctx.fill();
      ctx.restore();
    };
    if (run.flock.following > 0) {
      let best = Infinity;
      let to = -1;
      PENS.forEach((pen, i) => {
        const d = Math.hypot(pen.x - run.x, pen.z - run.z);
        if (run.flock.inPen[i] < PEN_SIZE && d < best) { best = d; to = i; }
      });
      if (to >= 0 && best > 9) point(PENS[to].x, PENS[to].z, css[to], 13);
    }
    for (const eel of run.eels) if (eel.out && (eel.hunting || eel.state === 'carry') && Math.hypot(eel.x - run.x, eel.z - run.z) > 7) point(eel.x, eel.z, ALARM, 11);

    // Who is following: a place for each seahorse the call can hold.
    if (run.calling || run.flock.following > 0) {
      const from = -(CALL_HOLDS - 1) / 2;
      const below = cy + Math.min(w, h) * 0.13;
      const y = clear(cx, below, 40, 10) ? below : cy - Math.min(w, h) * 0.13;
      ctx.fillStyle = PANEL;
      ctx.beginPath();
      ctx.roundRect(cx - CALL_HOLDS * 7 - 3, y - 9, CALL_HOLDS * 14 + 6, 18, 9);
      ctx.fill();
      for (let i = 0; i < CALL_HOLDS; i += 1) {
        ctx.beginPath();
        ctx.arc(cx + (from + i) * 14, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffe9b0';
        ctx.strokeStyle = 'rgba(234, 250, 244, 0.5)';
        ctx.lineWidth = 1.2;
        if (i < run.flock.following) ctx.fill(); else ctx.stroke();
      }
    }

    // Prising a pearl: a ring that closes round the clam.
    for (const m of run.clams.all) {
      if (m.prise <= 0 || !project(m.x, 1.4, m.z) || !clear(spot.x, spot.y, 36, 36)) continue;
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(234, 250, 244, 0.25)';
      ctx.beginPath(); ctx.arc(spot.x, spot.y, 34, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = m.shudder ? ALARM : PEARL;
      ctx.beginPath(); ctx.arc(spot.x, spot.y, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * m.prise); ctx.stroke();
    }

    // A surge: three arrows beside the diver, pointing the way the water runs.
    if (run.surge.phase !== 'calm') {
      const right = -run.surge.x * Math.cos(s.yaw) + run.surge.z * Math.sin(s.yaw);
      const ahead = run.surge.x * Math.sin(s.yaw) + run.surge.z * Math.cos(s.yaw);
      const a = Math.atan2(-ahead, right);
      const far = Math.max(40, reach(a, Math.min(w, h) * 0.13 + 44 + 34, 16) - 34);
      const running = run.surge.phase === 'run';
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < 3; i += 1) {
        const step = s.reducedMotion ? 0 : (s.time * (running ? 2.4 : 1.1)) % 1;
        const x = far + (i + step) * 15 - 15;
        ctx.globalAlpha = (running ? 1 : 0.75) * (s.reducedMotion ? 1 : Math.sin(Math.PI * Math.min(1, (i + step) / 3)));
        for (const [colour, width] of [['rgba(2, 16, 22, 0.8)', 8], ['#a9f1ff', 4]] as Array<[string, number]>) {
          ctx.strokeStyle = colour;
          ctx.lineWidth = width;
          ctx.beginPath();
          ctx.moveTo(x - 7, -13); ctx.lineTo(x + 4, 0); ctx.lineTo(x - 7, 13);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  // Words that rise from what just happened.
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  for (const p of s.popups) {
    const t = p.age / POPUP_LIFE;
    if (!project(p.x, p.y + (s.reducedMotion ? 1 : t * 2.4), p.z)) continue;
    const half = ctx.measureText(p.text).width / 2 + 4;
    for (let tries = 0; tries < 6 && taken.some((o) => Math.abs(o.y - spot.y) < 22 && Math.abs(o.x - spot.x) < o.half + half); tries += 1) spot.y -= 11;
    if (!clear(spot.x, spot.y, half, 10)) continue;
    taken.push({ x: spot.x, y: spot.y, half });
    ctx.globalAlpha = Math.min(1, (1 - t) * 3);
    ctx.strokeStyle = 'rgba(2, 16, 22, 0.9)';
    ctx.lineWidth = 5;
    ctx.strokeText(p.text, spot.x, spot.y);
    ctx.fillStyle = p.tone === 'good' ? '#ffe9b0' : '#ffb3ab';
    ctx.fillText(p.text, spot.x, spot.y);
  }
  ctx.globalAlpha = 1;

  drawChart(ctx, chart, s);
}
