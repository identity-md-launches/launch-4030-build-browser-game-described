// Kelp Shepherd: a diver herds glowing seahorses through a kelp forest into
// three pens before the tide turns, while a moray hunts the strays.
//
// This file puts the pieces together: it turns the player's input into a step
// of the run, and what happened in the step into light, sound and words. The
// rules are in run.ts (with flock.ts and eel.ts), the map in map.ts, the place
// in reef.ts and pens.ts, the creatures in diver.ts, seahorses.ts and
// moray.ts, sound in audio.ts and what is drawn over the view in overlay.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { buildDiver } from './diver';
import { CALL_HOLDS, CALL_RANGE } from './flock';
import { floorAt, PENS, PEN_SIZE } from './map';
import { buildMoray } from './moray';
import { clearOverlay, drawOverlay } from './overlay';
import { Particles } from './particles';
import { buildPens } from './pens';
import { buildReef, reflections } from './reef';
import { FLASH_RANGE, GOAL, KICK_SPEED, Run, SWIM_SPEED, type Ending, type RunEvent } from './run';
import { buildSeahorses } from './seahorses';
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
  const moray = buildMoray(kit, scene);
  const diver = buildDiver(kit);
  scene.add(diver.group);
  const particles = new Particles(kit.quality === 'low' ? 700 : 1600);
  scene.add(particles.points);
  const sound = createSound(kit);
  const run = new Run();
  run.start(false);
  moray.reset(run.eel);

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
  let toldFlash = false;
  let bubbleIn = 0;

  const placeCamera = (dt: number, snap: boolean): void => {
    wanted.set(run.x + run.vx * 0.35, 1.5, run.z + run.vz * 0.35);
    if (snap) focus.copy(wanted); else focus.lerp(wanted, 1 - Math.exp(-dt * 5));
    // A narrow view stands further back, so as much of the basin fits across it.
    const far = (playing ? 24 : 19) * Math.max(1, Math.min(1.45, 0.8 / camera.aspect));
    camFar += (far - camFar) * (snap ? 1 : 1 - Math.exp(-dt * 2));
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
    water.uCurrent.value.set(run.current.x, run.current.z);
    reef.update(dt, clock, focus, turn);
    pens.update(dt, clock, run.flock.inPen);
    herd.update(dt, clock, run.flock.horses, run.eel.y + 0.1);
    moray.update(dt, clock, run.eel);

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
  const word = (input: InputState, touch: string, keys: string, pad: string): string => (input.device === 'touch' ? touch : input.device === 'gamepad' ? pad : keys);

  const show = (e: RunEvent, input: InputState): void => {
    const say = kit.hud.say;
    switch (e.kind) {
      case 'kick': sound.play('kick'); particles.burst(e.x, diverY(), e.z, 16, 3, 0.8, 0.22, 0.4, 0.7, 0.75, 1.5); break;
      case 'flash':
        sound.play('flash');
        flash = 1;
        flashAge = 0;
        flashRing.mesh.position.set(e.x, 1.4, e.z);
        burst(e, 34, 12, PALE, 1.4);
        break;
      case 'dim': sound.play('dim'); break;
      case 'winded': sound.play('winded'); break;
      case 'ready': sound.play('ready'); break;
      case 'pen': sound.chime(e.n); burst(e, 18, 4, PALE, 0.9); break;
      case 'full': {
        sound.play('full');
        const color = new THREE.Color(PENS[e.n]?.color ?? 0xffffff);
        particles.burst(e.x, 1.5, e.z, 90, 9, 1.8, 0.5, color.r * 1.8, color.g * 1.8, color.b * 1.8, 1.4);
        const left = PENS.length - run.full;
        if (left > 0) say(`${PENS[e.n]?.name ?? 'The'} pen is full. The tide holds a little longer. ${left === 1 ? 'One pen' : 'Two pens'} to go.`, 5);
        break;
      }
      case 'shoal': sound.play('shoal'); say('Another shoal has come into the kelp. Your chart shows where.', 5); break;
      case 'eelOut':
        sound.play('growl');
        say(toldFlash ? 'The moray is out.' : `The moray is out, and it takes strays. ${word(input, 'Tap Flash', 'Right click or press G', 'Pull the left trigger')} to drive it off.`, toldFlash ? 2.5 : 6);
        toldFlash = true;
        break;
      case 'rear': sound.play('growl'); break;
      case 'strike': sound.play('strike'); break;
      case 'caught': sound.play('caught'); burst(e, 22, 5, BLOOD, 1.3); say('It has one. Flash it before it gets home.', 3.5); break;
      case 'swallowed': {
        sound.play('swallowed');
        say(e.n > 0 ? `Lost one. You can lose ${e.n} more and still fill the pens.` : e.n === 0 ? 'Lost one. You need every seahorse that is left.' : '', 4);
        break;
      }
      case 'rescue': sound.play('rescue'); burst(e, 30, 6, PALE, 1.3); say('It let go.', 2); break;
      case 'repel': sound.play('repel'); break;
      case 'bite':
        sound.play('bite');
        hurt = 1;
        if (!kit.reducedMotion) shake = 1.1;
        burst(e, 26, 6, BLOOD, 1.4);
        break;
      case 'tideLow': sound.play('tide'); say('The tide is about to turn. Pen a seahorse to hold it off.', 4.5); break;
      case 'won': sound.play('win'); break;
      case 'lost': sound.play('lose'); break;
    }
  };

  const readouts = (): void => {
    const hud = kit.hud;
    const penned = run.flock.penned;
    hud.objective(run.flock.following > 0 ? 'Lead them through a pen gate' : `Fill the three pens: ${run.full} of ${PENS.length}`);
    hud.meter('health', 'Health', run.health);
    hud.meter('breath', run.winded ? 'Catching breath' : 'Breath', run.breath);
    hud.meter('lamp', 'Lamp', run.lamp);
    hud.counter('tide', 'Tide turns', minutes(Math.ceil(run.tide)));
    hud.counter('penned', 'Penned', `${penned} / ${GOAL}`);
    hud.counter('score', 'Score', String(run.score));
    drawOverlay(hud.canvas, hud.layout(), { camera, yaw: camYaw, run, diverY: diverY(), hurt, turn, reducedMotion: kit.reducedMotion, time: clock });
  };

  const finish = (ending: Ending): void => {
    const lost = run.lost === 1 ? 'one seahorse' : `${run.lost} seahorses`;
    const words = new Map<Ending, { title: string; reason: string }>([
      ['won', { title: 'Home before the tide', reason: run.lost === 0 ? 'Three full pens, and the moray went hungry.' : `Three full pens with ${minutes(run.tide)} of slack water left. The moray took ${lost}.` }],
      ['tide', { title: 'The tide turned', reason: `The current swept the basin with ${run.flock.penned} of ${GOAL} seahorses penned.` }],
      ['eel', { title: 'The moray had you', reason: 'One bite too many. Keep your distance when it rears back, or flash first.' }],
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
        { label: 'Lost to the moray', value: String(run.lost) },
        { label: 'Pulled from its jaws', value: String(run.rescued) },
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
      run.start(options.water === 'spring');
      playing = true;
      toldFlash = false;
      camYaw = Math.PI;
      camPitch = PITCH;
      shake = 0; hurt = 0; flash = 0; flashAge = 1; turn = 0; callShown = 0;
      lastHeading = run.heading;
      particles.clear();
      moray.reset(run.eel);
      placeCamera(0, true);
      hinted = 0;
    },
    update(dt: number, input: InputState) {
      if (run.ending !== 'playing') return;
      camYaw -= input.look.x;
      camPitch = Math.max(0.72, Math.min(1.38, camPitch - input.look.y));
      const s = Math.sin(camYaw);
      const c = Math.cos(camYaw);
      run.step(dt, {
        x: s * input.move.y - c * input.move.x,
        z: c * input.move.y + s * input.move.x,
        aim: camYaw,
        call: input.held('primary'),
        kick: input.pressed('dash'),
        flash: input.pressed('secondary'),
      });
      hints(input);
      for (const e of run.events) show(e, input);
      run.events.length = 0;

      placeCamera(dt, false);
      animate(dt);
      const eel = run.eel;
      const danger = eel.out && eel.state !== 'flee' ? Math.max(0, 1 - Math.hypot(eel.x - run.x, eel.z - run.z) / 24) : 0;
      sound.update(dt, { warmth: run.progress, speed: Math.min(1, run.speed / SWIM_SPEED), calling: run.calling, danger, turn });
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
      run.drift(clock);
      run.flock.step(dt, clock, { x: run.x, z: run.z, speed: 0, calling: false }, { x: 0, z: 0, fearsome: false }, run.current, () => undefined);
      placeCamera(dt, false);
      animate(dt);
      sound.update(dt, { warmth: run.progress, speed: 0, calling: false, danger: 0, turn: 0 });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(run.score)),
        progress: run.progress,
        health: run.health,
        stats: { swimSpeed: SWIM_SPEED, kickSpeed: KICK_SPEED, callRange: CALL_RANGE, callHolds: CALL_HOLDS, flashRange: FLASH_RANGE, bitesToFall: 4, penSize: PEN_SIZE, breath: Math.round(run.breath * 100) / 100, lamp: Math.round(run.lamp * 100) / 100, lost: run.lost, tide: Math.max(0, Math.round(run.tide)) },
      };
    },
  };

  // The first lessons, one at a time, each when it is needed.
  let hinted = 0;
  const hints = (input: InputState): void => {
    if (hinted === 0 && run.time > 0.4) {
      hinted = 1;
      kit.hud.say('Seahorses are sheltering in the kelp. Swim up to a glow.', 6);
    } else if (hinted === 1 && run.flock.horses.some((h) => h.state === 'free' && Math.hypot(h.x - run.x, h.z - run.z) < CALL_RANGE - 3)) {
      hinted = 2;
      kit.hud.say(`${word(input, 'Hold Call', 'Hold the left mouse button or F', 'Hold the right trigger')} and up to ${CALL_HOLDS} will follow you. Swim at the rest to drive them.`, 7);
    } else if (hinted === 2 && run.flock.following >= 3) {
      hinted = 3;
      kit.hud.say('Lead them through the lit gate of a pen. The arrow points to the nearest one.', 6);
    }
  };

  camYaw = Math.PI - 0.5;
  camPitch = 0.74;
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Kelp Shepherd',
  tagline: 'Bring them in before the tide turns',
  briefing: 'You are the diver with the lamp. Call glowing seahorses out of the kelp and lead them into three pens before slack water ends. A moray eel hunts any that stray.',
  theme: { accent: '#ffb84d', ink: '#eafaf4', surface: '#04181f' },
  actions: { primary: 'Call', secondary: 'Flash', dash: 'Kick' },
  options: [
    { id: 'water', label: 'Tide', choices: [{ id: 'neap', label: 'Gentle' }, { id: 'spring', label: 'Strong' }] },
  ],
  setup,
};
