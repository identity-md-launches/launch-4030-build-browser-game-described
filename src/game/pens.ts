// The three pens: a ring of whale ribs on a low wall of stones, a gate that
// faces the middle of the basin, and twelve shell lamps on the floor that light
// one by one as seahorses come in. A full pen closes its gate and shines.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { GATE_HALF, PENS, PEN_RADIUS, PEN_SIZE, noise } from './map';
import type { Reef } from './reef';
import { boulder, join, part, sweep, v, weld } from './shapes';
import { coralSurface, glowTexture } from './textures';
import { underwater } from './water';

/** A round column of light, streaked, soft at its sides and fading toward the surface. */
function beamOf(color: THREE.Color) {
  const uniforms = { uColor: { value: color }, uPower: { value: 0 }, uTime: { value: 0 } };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
varying vec2 vUv;
varying float vFace;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vFace = abs(dot(normalize(normalMatrix * normal), normalize(mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`,
    fragmentShader: `
uniform vec3 uColor;
uniform float uPower;
uniform float uTime;
varying vec2 vUv;
varying float vFace;
void main() {
  float a = vUv.x * 6.2832;
  float streak = 0.6 + 0.25 * sin(a * 7.0 + uTime * 0.5) + 0.2 * sin(a * 12.0 - uTime * 0.8);
  gl_FragColor = vec4(uColor * streak * vFace * vFace * pow(1.0 - vUv.y, 1.5) * uPower, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  return { uniforms, material };
}

export interface Pens { update(dt: number, clock: number, inPen: readonly number[], focus: THREE.Vector3): void }

export function buildPens(kit: Kit, scene: THREE.Scene, reef: Reef): Pens {
  const skin = coralSurface(kit);
  const bone = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 0.8, color: 0xf0e6cd, vertexColors: true, roughness: 0.55 }), { caustic: 0.6 });
  const glow = glowTexture(kit);
  const stoneShape = weld(boulder(4, 2, 0.6, noise));

  // One pen, built with its gate toward +z, then turned for each site.
  const ribs: THREE.BufferGeometry[] = [];
  const stones: THREE.Matrix4[] = [];
  const count = 15;
  for (let i = 0; i <= count; i += 1) {
    const a = GATE_HALF + 0.05 + (i / count) * (Math.PI * 2 - GATE_HALF * 2 - 0.1);
    const s = Math.sin(a);
    const c = Math.cos(a);
    const post = i === 0 || i === count;
    const tall = post ? 4.4 : 2.7 + Math.sin(i * 2.1) * 0.35;
    const lean = (r: number, y: number) => v(s * r, y, c * r);
    ribs.push(part(sweep([lean(PEN_RADIUS, -0.3), lean(PEN_RADIUS + 0.65, tall * 0.4), lean(PEN_RADIUS + 0.55, tall * 0.75), lean(PEN_RADIUS - 0.25, tall)], post ? [0.32, 0.3, 0.22, 0.08] : [0.2, 0.19, 0.14, 0.05], 7, 12), 0xffffff));
  }
  for (let i = 0; i < 34; i += 1) {
    const a = GATE_HALF + 0.02 + (i / 33) * (Math.PI * 2 - GATE_HALF * 2 - 0.04);
    const r = PEN_RADIUS + Math.sin(i * 5.3) * 0.12;
    const k = 0.52 + Math.abs(Math.sin(i * 3.1)) * 0.22;
    stones.push(new THREE.Matrix4().compose(v(Math.sin(a) * r, 0.12, Math.cos(a) * r), new THREE.Quaternion().setFromAxisAngle(v(0, 1, 0), i), v(k, k * 0.85, k)));
  }
  const ribShape = join(ribs);
  const shellShape = new THREE.SphereGeometry(0.42, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2);
  const sp = shellShape.getAttribute('position');
  for (let i = 0; i < sp.count; i += 1) {
    const k = 1 + Math.sin(Math.atan2(sp.getX(i), sp.getZ(i)) * 8) * 0.07;
    sp.setXYZ(i, sp.getX(i) * k, sp.getY(i) * 0.55, sp.getZ(i) * k);
  }
  shellShape.computeVertexNormals();

  const beamShape = new THREE.CylinderGeometry(PEN_RADIUS * 0.94, PEN_RADIUS * 0.72, 15, 40, 1, true).translate(0, 7.5, 0);

  const built = PENS.map((site) => {
    const group = new THREE.Group();
    group.position.set(site.x, 0, site.z);
    group.rotation.y = site.gate;
    const color = new THREE.Color(site.color);
    const wall = new THREE.Mesh(ribShape, bone);
    wall.castShadow = true;
    wall.receiveShadow = true;
    const low = new THREE.InstancedMesh(stoneShape, reef.rockMaterial, stones.length);
    stones.forEach((m, i) => { low.setMatrixAt(i, m); low.setColorAt(i, new THREE.Color(0xc4bcc8)); });
    low.castShadow = true;
    low.receiveShadow = true;
    group.add(wall, low);

    // The shell lamps, in an arc across the back.
    const lamps: THREE.MeshStandardMaterial[] = [];
    for (let i = 0; i < PEN_SIZE; i += 1) {
      const a = Math.PI + ((i - (PEN_SIZE - 1) / 2) / (PEN_SIZE - 1)) * 3.5;
      const material = underwater(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, color: 0x9a948c, emissive: color, emissiveMap: skin.bump, emissiveIntensity: 0, roughness: 0.45 }), { caustic: 0.5 });
      const shell = new THREE.Mesh(shellShape, material);
      shell.position.set(Math.sin(a) * 3.9, 0.02, Math.cos(a) * 3.9);
      shell.rotation.y = a;
      shell.receiveShadow = true;
      lamps.push(material);
      group.add(shell);
    }
    // A pool of the pen's own colour on its floor, and a lit path through the gate.
    const poolMaterial = new THREE.MeshBasicMaterial({ map: glow, color, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
    const pool = new THREE.Mesh(new THREE.CircleGeometry(PEN_RADIUS + 2, 40).rotateX(-Math.PI / 2), poolMaterial);
    pool.position.y = 0.12;
    const pathMaterial = new THREE.MeshBasicMaterial({ map: glow, color, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
    const path = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 8).rotateX(-Math.PI / 2), pathMaterial);
    path.position.set(0, 0.6, PEN_RADIUS + 2);
    // The gate: cords of light that draw across when the pen is full.
    const cords: THREE.BufferGeometry[] = [];
    const gx = Math.sin(GATE_HALF) * PEN_RADIUS;
    const gz = Math.cos(GATE_HALF) * PEN_RADIUS;
    for (let i = 0; i < 4; i += 1) cords.push(part(sweep([v(-gx, 0.6 + i * 0.75, gz), v(0, 0.35 + i * 0.75, gz + 0.5), v(gx, 0.6 + i * 0.75, gz)], [0.05, 0.05, 0.05], 5, 10), 0xffffff));
    const gateMaterial = underwater(new THREE.MeshStandardMaterial({ color: 0x222222, emissive: color, emissiveIntensity: 2.4, roughness: 0.5 }), { caustic: 0.2 });
    const gate = new THREE.Mesh(join(cords), gateMaterial);
    gate.visible = false;
    // A column of light over the pen: a flicker as each seahorse comes in, and a beacon once it is full.
    const shine = beamOf(color);
    const beam = new THREE.Mesh(beamShape, shine.material);
    beam.position.y = 0.2;
    group.add(pool, path, gate, beam);
    scene.add(group);
    return { lamps, color, poolMaterial, pathMaterial, gate, beam, beamLook: shine.uniforms, shine: 0, closed: 0, held: 0, pulse: 0 };
  });

  // The pens stand too far apart to share a view, so one light serves them all: it is wherever the
  // nearest is, and dark between them. Every light in the scene costs each pixel, near it or not.
  const light = new THREE.PointLight(0xffffff, 0, 15, 1.7);
  scene.add(light);
  return {
    update(dt, clock, inPen, focus) {
      let near = 0;
      const far = (i: number): number => Math.hypot(PENS[i].x - focus.x, PENS[i].z - focus.z);
      PENS.forEach((_, i) => { if (far(i) < far(near)) near = i; });
      built.forEach((pen, p) => {
        const held = inPen[p] ?? 0;
        const full = held >= PEN_SIZE;
        if (held > pen.held) pen.pulse = full ? 2.4 : 1;
        pen.held = held;
        pen.pulse = Math.max(0, pen.pulse - dt * 1.5);
        pen.lamps.forEach((lamp, i) => {
          const want = i < held ? 2.6 + Math.sin(clock * 2 + i) * 0.25 : 0.05;
          lamp.emissiveIntensity += (want - lamp.emissiveIntensity) * Math.min(1, dt * 5);
        });
        const want = 0.35 + (held / PEN_SIZE) * 0.65;
        pen.shine += (want - pen.shine) * Math.min(1, dt * 3);
        pen.closed += ((full ? 1 : 0) - pen.closed) * Math.min(1, dt * 3);
        if (p === near) {
          light.position.set(PENS[p].x, 5.5, PENS[p].z);
          light.color.copy(pen.color);
          light.intensity = (34 + pen.shine * 40 + Math.min(1.4, pen.pulse) * 34) * Math.min(1, Math.max(0, (29 - far(p)) / 6));
        }
        pen.poolMaterial.opacity = Math.min(0.5, 0.14 + pen.shine * 0.14 + pen.pulse * 0.1);
        const power = Math.min(1, pen.closed * (0.34 + Math.sin(clock * 1.3 + p) * 0.06) + pen.pulse * 0.4);
        pen.beamLook.uPower.value = power;
        pen.beamLook.uTime.value = clock;
        pen.beam.visible = power > 0.01;
        pen.pathMaterial.opacity = (0.24 + Math.sin(clock * 2.2 + p) * 0.09) * (1 - pen.closed);
        pen.gate.visible = pen.closed > 0.02;
        pen.gate.scale.y = Math.max(0.02, pen.closed);
      });
    },
  };
}
