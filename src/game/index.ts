// Kelp Shepherd: a diver herds glowing seahorses through a kelp forest into
// three pens before the tide turns, while a moray hunts the strays.
//
// This file puts the pieces together: it turns the player's input into a step
// of the run, and what happened in the step into light, sound and words. The
// rules are in run.ts (with flock.ts, eel.ts, jellies.ts, clams.ts, lanterns.ts
// and surge.ts, and the numbers in tuning.ts), the map in map.ts, the place in
// reef.ts, pens.ts, shells.ts and lamps.ts, the creatures in diver.ts,
// seahorses.ts, moray.ts and medusae.ts, sound in audio.ts, what is said in
// coach.ts and what is drawn over the view in overlay.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Coach } from './coach';
import { buildDiver } from './diver';
import { CALL_HOLDS, CALL_RANGE } from './flock';
import { buildLamps } from './lamps';
import { LANTERN_GUARD, LANTERN_LIFE, MOST_LANTERNS } from './lanterns';
import { floorAt, PENS, PEN_SIZE } from './map';
import { buildMedusae } from './medusae';
import { buildMoray } from './moray';
import { clearOverlay, drawOverlay, POPUP_LIFE, type Popup } from './overlay';
import { Particles } from './particles';
import { buildPens } from './pens';
import { buildReef, reflections } from './reef';
import { FLASH_RANGE, GOAL, KICK_SPEED, Run, SWIM_SPEED, type Ending, type RunEvent } from './run';
import { buildSeahorses } from './seahorses';
import { buildShells } from './shells';
import { water } from './water';

const minutes = (seconds: number): string => `${Math.floor(Math.max(0, seconds) / 60)}:${String(Math.floor(Math.max(0, seconds) % 60)).padStart(2, '0')}`;

/** Camera height over the diver: how far down it looks, in radians. */
const PITCH = 1.0;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.5, 220);
  kit.renderer.toneMappingExposure = 1.12;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.42;

  const reef = buildReef(kit, scene);
  const pens = buildPens(kit, scene, reef);
  const herd = buildSeahorses(kit, scene);
  const medusae = buildMedusae(kit, scene);
  const lamps = buildLamps(kit, scene, MOST_LANTERNS);
  const diver = buildDiver(kit);
  scene.add(diver.group);
  const particles = new Particles(kit.quality === 'low' ? 700 : 1600);
  scene.add(particles.points);
  const sound = createSound(kit);
  const run = new Run();
  run.start('');
  const morays = run.eels.map((eel) => { const view = buildMoray(kit, scene); view.reset(eel); return view; });
  const shells = buildShells(kit, scene, run.clams.all);
  const coach = new Coach(kit);
  let popups: Popup[] = [];

  // Rings that run out along the sea floor: three for the call, one for the flash.
  const ringShape = new THREE.RingGeometry(0.955, 1, 96).rotateX(-Math.PI / 2);
  const makeRing = (color: number) => {
    const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(ringShape, material);
    mesh.visible = false;
    mesh.renderOrder = 3;
    scene.add(mesh);
    return { mesh, material };
  };
  const callRings = [0, 1, 2].map(() => makeRing(0xffd58a));
  const flashRing = makeRing(0xf4fff0);
  let callShown = 0;
  let flash = 0;
  let flashAge = 1;

  // ---- the view --------------------------------------------------------------
  const focus = new THREE.Vector3();
  const wanted = new THREE.Vector3();
  const lampAt = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  let camYaw = Math.PI; // the way the camera faces, as atan2(x, z): north
  let camPitch = PITCH;
  let camFar = 25;
  let shake = 0;
  let clock = 0;
  let hurt = 0;
  let turn = 0;
  let lastHeading = 0;
  let turning = 0;
  let playing = false;
  /** Seconds left of a hit's short slowing of time. */
  let slow = 0;
  /** 1 on a kick, falling to 0: the view draws back a little. */
  let rush = 0;
  let bubbleIn = 0;

  const placeCamera = (dt: number, snap: boolean): void => {
    wanted.set(run.x + run.vx * 0.35, 1.5, run.z + run.vz * 0.35);
    if (snap) focus.copy(wanted); else focus.lerp(wanted, 1 - Math.exp(-dt * 5));
    // A narrow view stands further back, so as much of the basin fits across it.
    const far = ((playing ? 24 : 19) + rush * 2.4) * Math.max(1, Math.min(1.45, 0.8 / camera.aspect));
    camFar += (far - camFar) * (snap ? 1 : 1 - Math.exp(-dt * (rush > 0 ? 6 : 2)));
    const flat = Math.cos(camPitch) * camFar;
    camera.position.set(focus.x - Math.sin(camYaw) * flat, focus.y + Math.sin(camPitch) * camFar, focus.z - Math.cos(camYaw) * flat);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.z += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 7);
    }
    camera.lookAt(focus.x, focus.y, focus.z);
    camera.updateMatrixWorld();
  };
  const diverY = (): number => Math.max(1.5, floorAt(run.x, run.z) + 2.3);

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    hurt = Math.max(0, hurt - dt * 1.8);
    flash = Math.max(0, flash - dt * 2.6);
    rush = Math.max(0, rush - dt * 2.4);
    for (const p of popups) p.age += dt;
    popups = popups.filter((p) => p.age < POPUP_LIFE);
    const near = playing ? Math.min(1, Math.max(0, 1 - run.tide / 25)) : run.ending === 'tide' ? 1 : 0;
    turn += (near - turn) * Math.min(1, dt * 1.5);
    const spin = Math.atan2(Math.sin(run.heading - lastHeading), Math.cos(run.heading - lastHeading)) / Math.max(dt, 0.001);
    lastHeading = run.heading;
    turning += (spin - turning) * Math.min(1, dt * 8);
    const y = diverY();
    diver.group.position.set(run.x, y, run.z);
    diver.group.rotation.y = run.heading;
    diver.group.visible = !(run.safe > 0.45 && !kit.reducedMotion && Math.floor(clock * 12) % 2 === 0);
    diver.update(dt, { clock, speed: Math.min(1, run.speed / SWIM_SPEED), kicking: run.kicking > 0, calling: run.calling, hurt, lamp: run.lamp, flash: kit.reducedMotion ? flash * 0.3 : flash, turning });
    diver.lampAt.getWorldPosition(lampAt);

    water.uDiver.value.set(run.x, y, run.z);
    water.uEye.value.copy(camera.position);
    // Plants bend with the water, and only so far.
    const flow = Math.hypot(run.current.x, run.current.z);
    const bend = flow > 1.5 ? 1.5 / flow : 1;
    water.uCurrent.value.set(run.current.x * bend, run.current.z * bend);
    reef.update(dt, clock, focus, turn);
    pens.update(dt, clock, run.flock.inPen);
    herd.update(dt, clock, run.flock.horses, run.eels);
    run.eels.forEach((eel, i) => morays[i].update(dt, clock, eel));
    medusae.update(clock, run.bloom.jellies);
    shells.update(dt, clock, run.clams.all);
    lamps.update(dt, clock, run.lanterns.all);

    callShown += ((run.calling ? 1 : 0) - callShown) * Math.min(1, dt * 8);
    callRings.forEach((ring, i) => {
      const t = (clock * 0.75 + i / 3) % 1;
      ring.mesh.visible = callShown > 0.02;
      ring.mesh.position.set(run.x, 0.9, run.z);
      ring.mesh.scale.setScalar(1 + t * (CALL_RANGE - 1));
      ring.material.opacity = callShown * (1 - t) * 0.5;
    });
    flashAge = Math.min(1, flashAge + dt * 2.2);
    flashRing.mesh.visible = flashAge < 1;
    flashRing.mesh.scale.setScalar(1 + (1 - Math.pow(1 - flashAge, 3)) * FLASH_RANGE);
    flashRing.material.opacity = (1 - flashAge) * 0.9;

    // The diver's breath, silt that shows the current, and plankton.
    bubbleIn -= dt;
    if (bubbleIn <= 0) {
      bubbleIn = run.calling ? 0.07 : run.speed > 4 ? 0.22 : 0.4;
      particles.emit({ x: run.x + (Math.random() - 0.5) * 0.4, y: y + 0.6, z: run.z + (Math.random() - 0.5) * 0.4, vx: (Math.random() - 0.5) * 0.4, vy: 1.4 + Math.random(), vz: (Math.random() - 0.5) * 0.4, life: 1.8 + Math.random(), size: 0.16 + Math.random() * 0.14, r: 0.3, g: 0.55, b: 0.6, lift: 0.8, drag: 0.4 });
    }
    if (Math.random() < dt * 26) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 20;
      particles.emit({ x: focus.x + Math.cos(a) * r, y: 0.6 + Math.random() * 6, z: focus.z + Math.sin(a) * r, vx: run.current.x * 1.6, vy: 0.05, vz: run.current.z * 1.6, life: 5, size: 0.12, r: 0.2, g: 0.42, b: 0.4 });
    }
    // A surge drives silt across the whole view.
    const gusts = run.surge.power * 170 * dt * (kit.quality === 'low' ? 0.4 : 1);
    for (let i = Math.floor(gusts + Math.random()); i > 0; i -= 1) {
      const side = (Math.random() - 0.5) * 44;
      const back = -6 - Math.random() * 18;
      const pace = 13 + Math.random() * 7;
      const { x, z } = run.surge;
      particles.emit({ x: focus.x + x * back + z * side, y: 0.5 + Math.random() * 4.5, z: focus.z + z * back - x * side, vx: x * pace, vy: 0.1, vz: z * pace, life: 1.5, size: 0.24, r: 0.24, g: 0.5, b: 0.5 });
    }
    // What a moray carries leaves a trail to follow, and a lit lantern sheds sparks.
    for (const eel of run.eels) if (eel.state === 'carry' && Math.random() < dt * 24) particles.emit({ x: eel.x, y: eel.y, z: eel.z, vx: (Math.random() - 0.5) * 0.6, vy: 0.6, vz: (Math.random() - 0.5) * 0.6, life: 1.6, size: 0.3, r: 1.2, g: 0.35, b: 0.25, drag: 1 });
    for (const l of run.lanterns.all) if (l.left > 0 && Math.random() < dt * 7) particles.emit({ x: l.x + 0.6, y: floorAt(l.x, l.z) + 2.3, z: l.z, vx: (Math.random() - 0.5) * 0.7, vy: 0.9, vz: (Math.random() - 0.5) * 0.7, life: 1.5, size: 0.2, r: 1, g: 0.75, b: 0.4, lift: 0.4 });
    // Followers trail light, so it is plain who is coming along.
    run.flock.horses.forEach((h, i) => {
      if (h.state !== 'free' || h.herded <= 0 || Math.random() > dt * 9) return;
      const c = herd.colorOf(i);
      particles.emit({ x: h.x, y: herd.heightOf(h, i, clock) - 0.4, z: h.z, vx: (Math.random() - 0.5) * 0.5, vy: 0.2, vz: (Math.random() - 0.5) * 0.5, life: 0.9, size: 0.28, r: c.r, g: c.g, b: c.b, drag: 1 });
    });
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
  };

  const burst = (e: RunEvent, count: number, speed: number, color: THREE.Color, k: number): void => particles.burst(e.x, 1.8, e.z, count, speed, 0.9, 0.4, color.r * k, color.g * k, color.b * k, 0.6);
  const PALE = new THREE.Color(0xeafff6);
  const BLOOD = new THREE.Color(0xff4a3a);
  const GOLD = new THREE.Color(0xffc978);
  const VIOLET = new THREE.Color(0xb98cff);
  const pop = (e: RunEvent, text: string, tone: 'good' | 'bad' = 'good'): void => {
    // The same words from the same moment are said once, a little higher each time.
    const stacked = popups.filter((p) => p.age < 0.5 && Math.hypot(p.x - e.x, p.z - e.z) < 3).length;
    if (popups.length < 12) popups.push({ x: e.x, y: 3.2 + stacked * 1.1, z: e.z, text, tone, age: 0 });
  };
  /** A blow: the view jolts and time drags for a moment. */
  const jolt = (force: number, drag: number): void => {
    hurt = Math.max(hurt, force);
    if (kit.reducedMotion) return;
    shake = Math.max(shake, force * 1.1);
    slow = drag;
  };

  const show = (e: RunEvent, input: InputState): void => {
    coach.hear(e, run, input);
    switch (e.kind) {
      case 'kick': sound.play('kick'); if (!kit.reducedMotion) rush = 1; particles.burst(e.x, diverY(), e.z, 16, 3, 0.8, 0.22, 0.4, 0.7, 0.75, 1.5); break;
      case 'flash':
        sound.play('flash');
        flash = 1;
        flashAge = 0;
        flashRing.mesh.position.set(e.x, 1.4, e.z);
        burst(e, 34, 12, PALE, 1.4);
        break;
      case 'dim': sound.play('dim'); pop(e, 'Lamp recharging', 'bad'); break;
      case 'winded': sound.play('winded'); pop(e, 'Out of breath', 'bad'); break;
      case 'ready': sound.play('ready'); break;
      case 'pen': sound.chime(e.n); burst(e, 18, 4, PALE, 0.9); pop(e, e.n > 1 ? `+${Math.round(e.gain)} s, ${e.n} in a row` : `+${Math.round(e.gain)} s`); break;
      case 'full': {
        sound.play('full');
        const color = new THREE.Color(PENS[e.n]?.color ?? 0xffffff);
        particles.burst(e.x, 1.5, e.z, 90, 9, 1.8, 0.5, color.r * 1.8, color.g * 1.8, color.b * 1.8, 1.4);
        pop(e, `Pen full, +${Math.round(e.gain)} s`);
        if (!kit.reducedMotion) shake = 0.35;
        break;
      }
      case 'shoal': sound.play('shoal'); coach.once('shoal', 'Another shoal has come into the kelp. Your chart shows where.', 5); break;
      case 'eelOut':
        sound.play('growl');
        break;
      case 'rear': sound.play('growl'); break;
      case 'strike': sound.play('strike'); break;
      case 'caught': sound.play('caught'); burst(e, 22, 5, BLOOD, 1.3); break;
      case 'swallowed': {
        sound.play('swallowed');
        break;
      }
      case 'rescue': sound.play('rescue'); burst(e, 30, 6, PALE, 1.3); pop(e, 'Saved, +150'); break;
      case 'repel': sound.play('repel'); burst(e, 24, 8, PALE, 1.1); pop(e, 'Driven off, +60'); if (!kit.reducedMotion) slow = 0.1; break;
      case 'bite':
        sound.play('bite');
        jolt(1, 0.16);
        burst(e, 26, 6, BLOOD, 1.4);
        break;
      case 'sting':
        sound.play('sting');
        jolt(0.6, 0.1);
        burst(e, 34, 7, VIOLET, 1.6);
        pop(e, 'Stung', 'bad');
        break;
      case 'startle': sound.play('startle'); burst(e, 8, 3.5, VIOLET, 1.1); break;
      case 'shove': sound.play('shove'); burst(e, 20, 7, VIOLET, 0.9); break;
      case 'eelStung': sound.play('sting'); sound.play('repel'); burst(e, 60, 9, VIOLET, 1.8); pop(e, 'Stung it, +100'); if (!kit.reducedMotion) slow = 0.12; break;
      case 'clam': sound.play('clam'); particles.burst(e.x, 1.6, e.z, 12, 1.6, 1.4, 0.18, 0.4, 0.7, 0.75, 2); break;
      case 'pearl': sound.play('pearl'); burst(e, 36, 6, GOLD, 1.5); pop(e, 'Pearl, breath full'); break;
      case 'pinch': sound.play('pinch'); jolt(0.6, 0.1); burst(e, 16, 5, BLOOD, 1.1); break;
      case 'lantern': sound.play('lantern'); burst(e, 44, 8, GOLD, 1.5); if (!kit.reducedMotion) shake = 0.25; break;
      case 'noLantern': sound.play('dim'); pop(e, 'No pearl', 'bad'); break;
      case 'lanternOut': sound.play('lanternOut'); burst(e, 16, 3, GOLD, 0.7); break;
      case 'surgeWarn': sound.play('surgeWarn'); break;
      case 'surge': sound.play('surge'); if (!kit.reducedMotion) shake = 0.45; break;
      case 'act': sound.play('act'); break;
      case 'mate': sound.play('mate'); break;
      case 'tideLow': sound.play('tide'); break;
      case 'won': sound.play('win'); break;
      case 'lost': sound.play('lose'); break;
    }
  };

  let goalShown = '';
  const readouts = (): void => {
    const hud = kit.hud;
    const penned = run.flock.penned;
    const taken = run.eels.some((eel) => eel.state === 'carry');
    const goal = taken ? 'Flash the moray before it gets home' : run.flock.following > 0 ? 'Lead them through a pen gate' : `Fill the three pens: ${run.full} of ${PENS.length}`;
    // Only when it changes: writing the same words again makes the page lay itself out again.
    if (goal !== goalShown) { goalShown = goal; hud.objective(goal); }
    hud.meter('health', 'Health', run.health);
    hud.meter('breath', 'Breath', run.breath);
    hud.meter('lamp', 'Lamp', run.lamp);
    hud.counter('tide', 'Tide turns', minutes(Math.ceil(run.tide)));
    hud.counter('penned', 'Penned', `${penned} / ${GOAL}`);
    hud.counter('pearls', 'Lanterns', String(run.pearls));
    hud.counter('score', 'Score', String(run.score));
    drawOverlay(hud.canvas, hud.layout(), { popups, camera, yaw: camYaw, run, diverY: diverY(), hurt, turn, reducedMotion: kit.reducedMotion, time: clock });
  };

  const finish = (ending: Ending): void => {
    const lost = run.lost === 1 ? 'one seahorse' : `${run.lost} seahorses`;
    const words = new Map<Ending, { title: string; reason: string }>([
      ['won', { title: 'Home before the tide', reason: run.lost === 0 ? 'Three full pens, and not one seahorse lost.' : `Three full pens with ${minutes(run.tide)} of slack water left. You lost ${lost}.` }],
      ['tide', { title: 'The tide turned', reason: `The current swept the basin with ${run.flock.penned} of ${GOAL} seahorses penned.` }],
      ['eel', { title: 'The reef had you', reason: 'Too many bites and stings. Flash the moray when it rears, and kick jellies aside.' }],
      ['few', { title: 'Too few left', reason: `The moray took ${lost}, and what is left cannot fill three pens.` }],
    ]);
    const said = words.get(ending);
    kit.end({
      won: ending === 'won',
      title: said?.title,
      reason: said?.reason,
      results: [
        { label: 'Time', value: minutes(run.time) },
        { label: 'Seahorses penned', value: `${run.flock.penned} of ${GOAL}` },
        { label: 'Pens filled', value: `${run.full} of ${PENS.length}` },
        { label: 'Lost to the morays', value: String(run.lost) },
        { label: 'Pulled from their jaws', value: String(run.rescued) },
        { label: 'Lanterns planted', value: String(run.planted) },
      ],
    });
  };

  // ---- drawing, with a soft glow on everything bright ------------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const sized = new THREE.Vector2();
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.5, 0.75, 0.95));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      run.start(options.water ?? '');
      playing = true;
      popups = [];
      goalShown = '';
      slow = 0; rush = 0;
      coach.start();
      camYaw = Math.PI;
      camPitch = PITCH;
      shake = 0; hurt = 0; flash = 0; flashAge = 1; turn = 0; callShown = 0;
      lastHeading = run.heading;
      particles.clear();
      run.eels.forEach((eel, i) => morays[i].reset(eel));
      placeCamera(0, true);
    },
    update(dt: number, input: InputState) {
      if (run.ending !== 'playing') return;
      camYaw -= input.look.x;
      camPitch = Math.max(0.72, Math.min(1.38, camPitch - input.look.y));
      const s = Math.sin(camYaw);
      const c = Math.cos(camYaw);
      slow = Math.max(0, slow - dt);
      run.step(slow > 0 ? dt * 0.25 : dt, {
        x: s * input.move.y - c * input.move.x,
        z: c * input.move.y + s * input.move.x,
        aim: camYaw,
        call: input.held('primary'),
        kick: input.pressed('dash'),
        flash: input.pressed('secondary'),
        plant: input.pressed('use'),
      });
      for (const e of run.events) show(e, input);
      run.events.length = 0;
      coach.step(dt, run, input);

      placeCamera(dt, false);
      animate(dt);
      const danger = Math.max(...run.eels.map((eel) => (eel.out && eel.state !== 'flee' ? 1 - Math.hypot(eel.x - run.x, eel.z - run.z) / 24 : 0)), 0);
      const prise = Math.max(...run.clams.all.map((c) => c.prise));
      sound.update(dt, { warmth: run.progress, speed: Math.min(1, run.speed / SWIM_SPEED), calling: run.calling, danger, turn, act: run.act, surge: run.surge.power, prise });
      readouts();
      if (run.ending !== 'playing') { playing = false; finish(run.ending); }
    },
    idle(dt: number) {
      // Title and end screens: the reef stays alive and the camera drifts around the diver.
      playing = false;
      camYaw += dt * 0.06;
      camPitch += (0.74 - camPitch) * Math.min(1, dt);
      run.vx = 0; run.vz = 0;
      run.calling = false;
      run.kicking = 0;
      run.safe = 0;
      run.surge.power = Math.max(0, run.surge.power - dt);
      run.drift(clock);
      run.bloom.step(dt, clock, run, run.current, run.lanterns.all);
      run.flock.step(dt, clock, { x: run.x, z: run.z, speed: 0, calling: false }, [], run.current, run.lanterns.all, () => undefined);
      placeCamera(dt, false);
      animate(dt);
      sound.update(dt, { warmth: run.progress, speed: 0, calling: false, danger: 0, turn: 0, act: 0, surge: 0, prise: 0 });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(run.score)),
        progress: run.progress,
        health: run.health,
        stats: {
          swimSpeed: SWIM_SPEED, kickSpeed: KICK_SPEED, callRange: CALL_RANGE, callHolds: CALL_HOLDS, flashRange: FLASH_RANGE, bitesToFall: 4,
          penSize: PEN_SIZE, lanternGuard: LANTERN_GUARD, lanternLife: LANTERN_LIFE, lanterns: run.pearls,
          act: run.act + 1, jellies: run.bloom.count, surge: Math.round(run.surge.power * 100) / 100,
          breath: Math.round(run.breath * 100) / 100, lamp: Math.round(run.lamp * 100) / 100, lost: run.lost, tide: Math.max(0, Math.round(run.tide)),
        },
      };
    },
  };

  camYaw = Math.PI - 0.5;
  camPitch = 0.74;
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Kelp Shepherd',
  tagline: 'Bring them in before the tide turns',
  briefing: 'You are the diver with the lamp. Call glowing seahorses out of the kelp and lead them into three pens before slack water ends. A moray eel hunts any that stray, and jellies drift in as the water wakes.',
  theme: { accent: '#ffb84d', ink: '#eafaf4', surface: '#04181f' },
  actions: { primary: 'Call', secondary: 'Flash', dash: 'Kick', use: 'Plant' },
  options: [
    { id: 'water', label: 'Tide', choices: [{ id: 'neap', label: 'Gentle' }, { id: 'spring', label: 'Strong' }, { id: 'wild', label: 'Wild' }] },
  ],
  setup,
};
