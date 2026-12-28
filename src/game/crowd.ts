// The people of Far Harrow, waiting on the platform in the snow: they stamp their feet and look up the
// line, and wave the train in with their arms and their lanterns.
import * as THREE from 'three';
import { Welder } from './build';
import type { Materials } from './materials';
import { makeRng } from './noise';

export interface Crowd {
  group: THREE.Group;
  /** `cheering` once the train is drawing up. */
  update(time: number, cheering: boolean): void;
}

const COATS = [0x7d2f22, 0x2c5a4a, 0x35476e, 0x6b5436, 0x55304f];

export function buildCrowd(m: Materials): Crowd {
  const group = new THREE.Group();
  const rand = makeRng(5);
  const coat = new THREE.MeshStandardMaterial({ map: m.cloth.map, bumpMap: m.cloth.bump, bumpScale: 1.6, roughness: 0.93 });
  const face = new THREE.MeshStandardMaterial({ map: m.cloth.map, bumpMap: m.cloth.bump, bumpScale: 0.5, color: 0xdba27c, roughness: 0.75 });
  const flame = new THREE.MeshStandardMaterial({ map: m.cloth.map, color: 0x40260c, emissive: 0xffa545, emissiveIntensity: 4, roughness: 0.4 });
  const people = Array.from({ length: 22 }, (_, i) => ({ x: 4.1 + rand() * 2.6, z: 6 + rand() * 112, tall: 0.88 + rand() * 0.26, beat: rand() * 6, quick: 0.8 + rand() * 0.5, lantern: i % 3 === 0, color: COATS[i % COATS.length], hat: COATS[(i * 3 + 1) % COATS.length] }));
  const make = (shape: THREE.BufferGeometry, material: THREE.Material, count: number): THREE.InstancedMesh => {
    const set = new THREE.InstancedMesh(shape, material, count);
    set.castShadow = true;
    set.receiveShadow = true;
    set.frustumCulled = false;
    group.add(set);
    return set;
  };
  const bodies = make(new Welder().add(coat, new THREE.CapsuleGeometry(0.21, 0.45, 4, 12), 0, 0.98, 0, 0, 0, 0, 1.05, 1, 0.8).add(coat, new THREE.CylinderGeometry(0.23, 0.35, 0.7, 14), 0, 0.52, 0, 0, 0, 0, 1, 1, 0.85).add(coat, new THREE.TorusGeometry(0.14, 0.06, 8, 16).rotateX(Math.PI / 2), 0, 1.36, 0).one(), coat, people.length);
  const heads = make(new Welder().add(face, new THREE.SphereGeometry(0.135, 14, 10), 0, 1.53, 0, 0, 0, 0, 0.95, 1.08, 1).add(face, new THREE.SphereGeometry(0.03, 8, 6), 0, 1.52, 0.135).one(), face, people.length);
  const hats = make(new Welder().add(coat, new THREE.SphereGeometry(0.155, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, 1.57, 0).add(coat, new THREE.TorusGeometry(0.145, 0.035, 8, 16).rotateX(Math.PI / 2), 0, 1.58, 0).add(coat, new THREE.SphereGeometry(0.05, 8, 6), 0, 1.75, 0).one(), coat, people.length);
  // An arm hangs from its shoulder, so it can be raised.
  const arms = make(new Welder().add(coat, new THREE.CapsuleGeometry(0.07, 0.42, 4, 8), 0, -0.24, 0).add(coat, new THREE.SphereGeometry(0.075, 8, 6), 0, -0.52, 0).one(), coat, people.length * 2);
  const holders = people.filter((one) => one.lantern);
  const lamps = make(new THREE.CylinderGeometry(0.06, 0.07, 0.17, 10).translate(0, -0.68, 0), flame, holders.length);
  lamps.castShadow = false;
  const feet = make(new THREE.PlaneGeometry(1.3, 1.3).rotateX(-Math.PI / 2), m.shade, people.length);
  feet.castShadow = false;
  feet.receiveShadow = false;
  const tint = new THREE.Color();
  const none = new THREE.Matrix4().makeScale(1, 1, 1);
  people.forEach((one, i) => {
    bodies.setColorAt(i, tint.setHex(one.color));
    hats.setColorAt(i, tint.setHex(one.hat));
    arms.setColorAt(i * 2, tint.setHex(one.color));
    arms.setColorAt(i * 2 + 1, tint);
    feet.setMatrixAt(i, none.makeTranslation(one.x, 1.18, one.z));
  });

  const stand = new THREE.Object3D();
  const limb = new THREE.Object3D();
  const joined = new THREE.Matrix4();
  return {
    group,
    update(time, cheering) {
      let held = 0;
      people.forEach((one, i) => {
        const t = time * one.quick + one.beat;
        const hop = cheering ? Math.abs(Math.sin(t * 5)) * 0.16 : Math.max(0, Math.sin(t * 2.2)) * 0.025;
        // Turned to the rails, looking a little up the line.
        stand.position.set(one.x, 1.08 + hop, one.z);
        stand.rotation.set(0, -Math.PI / 2 + Math.sin(t * 0.6) * 0.35, Math.sin(t * (cheering ? 5 : 1.1)) * 0.035);
        stand.scale.setScalar(one.tall);
        stand.updateMatrix();
        bodies.setMatrixAt(i, stand.matrix);
        heads.setMatrixAt(i, stand.matrix);
        hats.setMatrixAt(i, stand.matrix);
        for (let side = 0; side < 2; side += 1) {
          const s = side === 0 ? -1 : 1;
          const wave = side === 0 ? cheering || one.lantern || Math.sin(t * 0.5) > 0.2 : cheering && i % 2 === 0;
          limb.position.set(s * 0.25, 1.24, 0);
          limb.rotation.set(0, 0, s * (wave ? 2.5 + Math.sin(t * (cheering ? 9 : 4.5)) * 0.32 : 0.16 + Math.sin(t) * 0.04));
          limb.updateMatrix();
          joined.multiplyMatrices(stand.matrix, limb.matrix);
          arms.setMatrixAt(i * 2 + side, joined);
          if (side === 0 && one.lantern) { lamps.setMatrixAt(held, joined); held += 1; }
        }
      });
      for (const set of [bodies, heads, hats, arms, lamps]) set.instanceMatrix.needsUpdate = true;
    },
  };
}
