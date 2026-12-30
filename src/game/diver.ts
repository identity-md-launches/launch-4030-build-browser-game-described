// The shepherd: a diver in an old suit with twin tanks, long fins, and a
// crook whose curl holds a lamp. Arms and legs are separate so they can swim.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { join, part, sweep, v } from './shapes';
import { platedSurface } from './textures';
import { underwater } from './water';

export interface DiverPose {
  clock: number;
  /** 0 to 1. */
  speed: number;
  kicking: boolean;
  calling: boolean;
  /** 1 right after a bite, falling to 0. */
  hurt: number;
  /** 0 to 1: how charged the lamp is. */
  lamp: number;
  /** 1 as the lamp goes off, falling to 0. */
  flash: number;
  /** Turning, radians a second. */
  turning: number;
}

export interface Diver {
  group: THREE.Group;
  /** The lamp's place in the curl of the crook. */
  lampAt: THREE.Object3D;
  light: THREE.PointLight;
  update(dt: number, pose: DiverPose): void;
}

const SUIT = 0x2c4a63;
const TRIM = 0xff7a3c;
const TANK = 0xffc63c;
const DARK = 0x1a232c;
const BRASS = 0xd9a441;

export function buildDiver(kit: Kit): Diver {
  const cloth = platedSurface(kit, 22, 22, 201);
  const material = underwater(new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.6, vertexColors: true, roughness: 0.5, metalness: 0.12 }), { caustic: 0.5 });
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const mesh = (geometry: THREE.BufferGeometry, to: THREE.Object3D): THREE.Mesh => {
    const m = new THREE.Mesh(geometry, material);
    m.castShadow = true;
    m.receiveShadow = true;
    to.add(m);
    return m;
  };

  // Lying along z, head forward.
  const helmet = new THREE.SphereGeometry(0.36, 20, 14);
  helmet.translate(0, 0.08, 0.98);
  const collar = new THREE.TorusGeometry(0.29, 0.07, 8, 20);
  collar.translate(0, 0.03, 0.72);
  const crest = new THREE.TorusGeometry(0.36, 0.045, 6, 18, Math.PI);
  crest.rotateY(Math.PI / 2);
  crest.translate(0, 0.09, 0.98);
  const tank = (x: number): THREE.BufferGeometry => {
    const g = new THREE.CapsuleGeometry(0.17, 0.78, 6, 14);
    g.rotateX(Math.PI / 2);
    g.translate(x, 0.4, 0.05);
    return g;
  };
  const band = (z: number): THREE.BufferGeometry => {
    const g = new THREE.TorusGeometry(0.4, 0.045, 6, 18);
    g.scale(1, 0.8, 1);
    g.translate(0, 0.1, z);
    return g;
  };
  mesh(join([
    part(sweep([v(0, 0, -0.62), v(0, 0, -0.35), v(0, 0.02, 0.1), v(0, 0.03, 0.5), v(0, 0.04, 0.76)], [0.2, 0.28, 0.33, 0.38, 0.24], 14, 20, 1), SUIT),
    part(helmet, BRASS), part(collar, TRIM), part(crest, TRIM),
    part(tank(-0.19), TANK), part(tank(0.19), TANK), part(band(0.28), DARK), part(band(-0.16), DARK),
    part(sweep([v(-0.19, 0.42, 0.56), v(-0.42, 0.42, 0.75), v(-0.34, 0.1, 1.1), v(-0.12, -0.04, 1.28)], [0.04, 0.04, 0.04, 0.05], 6, 14), DARK),
    part(sweep([v(0.19, 0.42, 0.56), v(0.42, 0.42, 0.75), v(0.34, 0.1, 1.1), v(0.12, -0.04, 1.28)], [0.04, 0.04, 0.04, 0.05], 6, 14), DARK),
  ]), body);
  const glassMaterial = underwater(new THREE.MeshStandardMaterial({ color: 0x0b2a30, emissive: 0x58e0d0, emissiveIntensity: 0.5, roughness: 0.3, metalness: 0.3 }), { caustic: 0.2 });
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), glassMaterial);
  glass.position.set(0, 0.06, 1.13);
  body.add(glass);

  const legs = [-1, 1].map((side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.17, 0, -0.55);
    mesh(join([
      part(sweep([v(0, 0, 0.1), v(0, 0, -0.4), v(0, 0, -0.85)], [0.17, 0.15, 0.1], 10, 9), SUIT),
      part(new THREE.TorusGeometry(0.135, 0.035, 6, 14).translate(0, 0, -0.62), TRIM),
    ]), hip);
    const ankle = new THREE.Group();
    ankle.position.z = -0.85;
    const fin = new THREE.BoxGeometry(0.44, 0.045, 1, 6, 1, 6);
    const p = fin.getAttribute('position');
    for (let i = 0; i < p.count; i += 1) {
      const t = 0.5 - p.getZ(i); // 0 at the foot, 1 at the tip
      p.setX(i, p.getX(i) * (0.45 + t * 0.75));
      p.setY(i, p.getY(i) * (1.6 - t) + Math.cos(p.getX(i) * 22) * 0.02);
      p.setZ(i, -t * 1.02 + Math.abs(p.getX(i)) * t * 0.18);
    }
    fin.computeVertexNormals();
    mesh(join([part(fin, TRIM), part(new THREE.SphereGeometry(0.14, 10, 8).scale(0.9, 0.8, 1.5), DARK)]), ankle);
    hip.add(ankle);
    body.add(hip);
    return { hip, ankle };
  });

  const armShape = (side: number): THREE.BufferGeometry => join([
    part(sweep([v(0, 0, 0), v(side * 0.3, -0.08, 0.14), v(side * 0.36, -0.1, 0.52), v(side * 0.32, -0.08, 0.72)], [0.13, 0.11, 0.09, 0.07], 9, 12), SUIT),
    part(new THREE.SphereGeometry(0.1, 10, 8).translate(side * 0.32, -0.08, 0.78), DARK),
  ]);
  const left = new THREE.Group();
  left.position.set(-0.3, 0.04, 0.48);
  mesh(armShape(-1), left);
  const right = new THREE.Group();
  right.position.set(0.3, 0.04, 0.48);
  mesh(armShape(1), right);
  body.add(left, right);

  // The crook, held out in front in the right hand.
  mesh(part(sweep([v(0.34, -0.1, -0.55), v(0.32, -0.08, 0.8), v(0.3, -0.02, 1.75), v(0.22, 0.02, 2.2), v(-0.08, 0.04, 2.4), v(-0.36, 0.02, 2.18), v(-0.3, 0, 1.9), v(-0.12, 0, 1.86)], [0.045, 0.05, 0.05, 0.05, 0.05, 0.045, 0.04, 0.03], 8, 44), 0xe8d5a8), right);
  const lampMaterial = underwater(new THREE.MeshStandardMaterial({ color: 0x40331a, emissive: 0xffdc92, emissiveIntensity: 2, roughness: 0.5 }), { caustic: 0.2 });
  const lampAt = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), lampMaterial);
  lampAt.position.set(-0.06, 0, 2.1);
  right.add(lampAt);
  const light = new THREE.PointLight(0xffc88a, 60, 24, 1.5);
  light.position.set(0, 0.5, 2.9);
  group.add(light);

  let stroke = 0;
  let roll = 0;
  let pitch = 0;
  return {
    group, lampAt, light,
    update(dt, pose) {
      const effort = pose.kicking ? 2.4 : 0.35 + pose.speed;
      stroke += dt * (3 + effort * 6);
      legs.forEach((leg, i) => {
        const swing = Math.sin(stroke + i * Math.PI);
        leg.hip.rotation.x = swing * (0.12 + effort * 0.16);
        leg.ankle.rotation.x = Math.cos(stroke + i * Math.PI) * (0.2 + effort * 0.2);
      });
      roll += (Math.max(-0.6, Math.min(0.6, -pose.turning * 0.16)) - roll) * Math.min(1, dt * 6);
      const still = 1 - Math.min(1, pose.speed * 1.6);
      pitch += (-0.42 * still - pitch) * Math.min(1, dt * 3);
      body.rotation.set(pitch + Math.sin(pose.clock * 1.3) * 0.03, 0, roll + pose.hurt * Math.sin(pose.clock * 40) * 0.25);
      body.position.y = Math.sin(pose.clock * 1.6) * 0.08;
      left.rotation.set(0.15 + Math.sin(stroke * 0.5) * 0.12 * effort, -0.25 - pose.speed * 0.9, 0);
      const lift = pose.calling ? -0.32 + Math.sin(pose.clock * 6) * 0.05 : 0;
      right.rotation.x += (lift - right.rotation.x) * Math.min(1, dt * 9);
      right.rotation.y = pose.calling ? Math.sin(pose.clock * 3) * 0.12 : 0;
      lampMaterial.emissiveIntensity = 0.35 + pose.lamp * 1.9 + pose.flash * 10 + (pose.calling ? 0.6 + Math.sin(pose.clock * 12) * 0.4 : 0);
      light.intensity = 34 + pose.lamp * 34 + (pose.calling ? 14 + Math.sin(pose.clock * 6) * 5 : 0) + pose.flash * 420;
      light.distance = 24 + pose.flash * 10;
      glassMaterial.emissiveIntensity = 0.5 + pose.hurt;
    },
  };
}
