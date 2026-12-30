// A soft dark patch on the sand under each creature that swims. Under the moon
// it deepens the shadow they cast; at low quality it is the only shadow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { floorAt } from './map';
import { glowTexture } from './textures';

export interface Blobs {
  begin(): void;
  add(x: number, z: number, r: number): void;
  end(): void;
}

export function buildBlobs(kit: Kit, scene: THREE.Scene, most: number): Blobs {
  const material = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x01080d, transparent: true, opacity: kit.quality === 'low' ? 0.7 : 0.42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const mesh = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), material, most);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  scene.add(mesh);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const slope = new THREE.Vector3();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  let count = 0;
  return {
    begin() { count = 0; },
    add(x, z, r) {
      if (count >= most) return;
      const y = floorAt(x, z);
      slope.set(y - floorAt(x + 1, z), 1, y - floorAt(x, z + 1)).normalize();
      m.compose(at.set(x, y + 0.14, z), q.setFromUnitVectors(up, slope), size.setScalar(r));
      mesh.setMatrixAt(count, m);
      count += 1;
    },
    end() { mesh.count = count; mesh.instanceMatrix.needsUpdate = true; },
  };
}
