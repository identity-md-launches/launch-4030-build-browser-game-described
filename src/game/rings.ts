// Rings of light that run out along the sea floor: the call, the flash, and a
// quick one for anything that has just happened, in its own colour. Each is
// bright at its front and fades behind it, like a ripple.
import * as THREE from 'three';

export interface Rings {
  /** A ripple from a place, out to `range` metres in `life` seconds. */
  send(x: number, z: number, color: number, range: number, life: number, strength?: number): void;
  /** The call: ripples that follow the diver. `shown` is 0 to 1. */
  call(x: number, z: number, clock: number, shown: number, range: number): void;
  update(dt: number): void;
  clear(): void;
}

/** A flat ring 1 across the front, `from` where its fading tail starts. Its brightness is in its vertex colours. */
export function rippleShape(from = 0.72): THREE.BufferGeometry {
  const g = new THREE.RingGeometry(from, 1, 80, 6).rotateX(-Math.PI / 2);
  const p = g.getAttribute('position');
  const color = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) {
    const t = Math.min(1, Math.max(0, (Math.hypot(p.getX(i), p.getZ(i)) - from) / (1 - from)));
    // Up slowly from behind, brightest just inside the front, gone at the edge.
    const k = t > 0.92 ? 0 : Math.pow(t / 0.84, 4);
    color[i * 3] = k; color[i * 3 + 1] = k; color[i * 3 + 2] = k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  return g;
}

export function buildRings(scene: THREE.Scene): Rings {
  const shape = rippleShape();
  const make = (color: number) => {
    const material = new THREE.MeshBasicMaterial({ color, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false });
    const mesh = new THREE.Mesh(shape, material);
    mesh.visible = false;
    mesh.renderOrder = 3;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, material, age: 1, life: 1, range: 1, strength: 0 };
  };
  const calls = [0, 1, 2].map(() => make(0xffcf86));
  const pool = Array.from({ length: 12 }, () => make(0xffffff));
  return {
    send(x, z, color, range, life, strength = 0.7) {
      let pick = pool[0];
      for (const r of pool) if (r.age / r.life > pick.age / pick.life) pick = r;
      pick.age = 0; pick.life = life; pick.range = range; pick.strength = strength;
      pick.material.color.setHex(color);
      pick.mesh.position.set(x, 0.9, z);
    },
    call(x, z, clock, shown, range) {
      calls.forEach((ring, i) => {
        const t = (clock * 0.55 + i / 3) % 1;
        ring.mesh.visible = shown > 0.02;
        ring.mesh.position.set(x, 0.8, z);
        ring.mesh.scale.setScalar(1.5 + t * (range - 1.5));
        ring.material.opacity = shown * Math.pow(1 - t, 1.4) * Math.min(1, t * 6) * 0.42;
      });
    },
    update(dt) {
      for (const r of pool) {
        r.age = Math.min(r.life, r.age + dt);
        const t = r.age / r.life;
        r.mesh.visible = t < 1;
        if (t >= 1) continue;
        r.mesh.scale.setScalar(0.6 + (1 - Math.pow(1 - t, 3)) * r.range);
        r.material.opacity = Math.pow(1 - t, 1.5) * r.strength;
      }
    },
    clear() { for (const r of pool) { r.age = r.life; r.mesh.visible = false; } },
  };
}
