// The train: engine, tender, six carriages and the burning wagon, built from the numbers in
// layout.ts, so every roof is exactly where the rules say it is.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Welder } from './build';
import { BLOCKS, CAR_LENGTH, CARS, CAB_FLOOR, COAL_TOP, footing, LAMPS, LEVER, ROOF, TENDER_END, WAGON, type Car } from './layout';
import type { Materials } from './materials';
import { makeRng } from './noise';
import { coachSkin, glowTexture, type CoachSkin } from './textures';

export interface TrainView {
  speed: number;
  pressure: number;
  lamps: number[];
  wagonOn: boolean;
  flare: number;
  flareWarn: number;
  /** 1 right after coal went in, falling to 0. */
  stoked: number;
  /** Hide the cab's front and roof, which stand between the player and a camera looking aft. */
  openCab: boolean;
  /** On the bridge there is no snow beside the rails to be lit by the windows. */
  overBridge: boolean;
  still: boolean;
}

export interface Train {
  group: THREE.Group;
  /** Distance the burning wagon has fallen behind. */
  adrift: number;
  update(dt: number, time: number, view: TrainView): void;
  reset(): void;
}

const RAIL = 0.15;

export function buildTrain(kit: Kit, m: Materials): Train {
  const group = new THREE.Group();
  const wagonGroup = new THREE.Group();
  group.add(wagonGroup);
  const glow = glowTexture(kit);
  const rand = makeRng(404);
  // Warm light from the windows on the snow at each side.
  const spills: THREE.Mesh[] = [];
  const spillMaterial = new THREE.MeshBasicMaterial({ map: glow, color: 0xff9a48, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  /** How fast the cut wagon is falling behind. */
  let drift = 0;
  const w = new Welder();

  // ---- engine --------------------------------------------------------------
  const round = (radius: number, length: number, sides = 28) => new THREE.CylinderGeometry(radius, radius, length, sides).rotateX(Math.PI / 2);
  w.add(m.iron, round(1.02, 8.6), 0, 2.55, -4.3);
  w.add(m.iron, round(1.1, 1.5), 0, 2.55, -9.0);
  w.add(m.iron, new THREE.SphereGeometry(1.1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), 0, 2.55, -9.74, 0, 0, 0, 1, 1, 0.28);
  w.add(m.brass, new THREE.TorusGeometry(0.3, 0.04, 8, 24), 0, 2.55, -10.02);
  w.bar(m.brass, 0.03, -0.28, 2.55, -10.06, 0.28, 2.55, -10.06).bar(m.brass, 0.03, 0, 2.27, -10.06, 0, 2.83, -10.06);
  for (const z of [-7.6, -5.6, -3.6, -1.7]) w.add(m.brass, new THREE.TorusGeometry(1.035, 0.035, 6, 36), 0, 2.55, z);
  // Funnel, domes, whistle.
  w.add(m.iron, new THREE.CylinderGeometry(0.3, 0.36, 1.1, 20), 0, 4.0, -8.9);
  w.add(m.iron, new THREE.CylinderGeometry(0.62, 0.32, 0.6, 20), 0, 4.8, -8.9);
  w.add(m.brass, new THREE.TorusGeometry(0.62, 0.05, 8, 28).rotateX(Math.PI / 2), 0, 5.1, -8.9);
  w.add(m.brass, new THREE.SphereGeometry(0.46, 20, 12), 0, 3.72, -5.0, 0, 0, 0, 1, 0.95, 1);
  w.add(m.brass, new THREE.CylinderGeometry(0.46, 0.52, 0.4, 20), 0, 3.5, -5.0);
  w.add(m.iron, new THREE.SphereGeometry(0.4, 18, 10), 0, 3.65, -6.8);
  w.bar(m.brass, 0.05, 0.25, 3.5, -2.4, 0.25, 4.05, -2.4, 8).bar(m.brass, 0.05, -0.2, 3.5, -2.4, -0.2, 3.95, -2.4, 8);
  // Running boards, handrails, pipes.
  for (const side of [-1, 1]) {
    w.box(m.red, 0.5, 0.1, 9.4, side * 1.2, 1.95, -4.9);
    w.box(m.brass, 0.03, 0.05, 9.4, side * 1.46, 1.93, -4.9);
    w.bar(m.brass, 0.028, side * 1.1, 3.05, -9.3, side * 1.1, 3.05, -0.5);
    w.bar(m.steel, 0.06, side * 0.9, 3.3, -8.6, side * 1.05, 2.9, -3);
    w.add(m.iron, round(0.36, 1.3, 18), side * 1.3, 0.95, -8.1);
    w.add(m.brass, round(0.38, 0.08, 18), side * 1.3, 0.95, -8.75);
    w.box(m.red, 0.12, 0.5, 9.8, side * 0.62, 1.2, -4.8);
    for (let i = 0; i < 4; i += 1) w.box(m.iron, 0.1, 0.5, 0.1, side * 1.2, 1.7, -8.5 + i * 2.4);
  }
  // Buffer beam and plough.
  w.box(m.red, 2.7, 0.4, 0.2, 0, 1.15, -10.3);
  const blade = new THREE.CylinderGeometry(1.5, 1.7, 1.1, 3, 1, false, Math.PI).toNonIndexed();
  w.add(m.iron, blade, 0, 0.72, -10.6, 0, 0, 0, 1, 1, 0.75);
  // Headlamp.
  w.add(m.brass, round(0.26, 0.4, 20), 0, 3.95, -9.85);
  // Cab: backhead with its gauges, side walls. The front wall and the roof are apart, to be hidden.
  w.box(m.iron, 2.7, 0.12, 3.1, 0, CAB_FLOOR - 0.07, 1.8);
  w.box(m.iron, 1.9, 1.75, 0.3, 0, 2.42, 1.0);
  for (const side of [-1, 1]) {
    w.box(m.green, 0.1, 1.15, 2.6, side * 1.42, 2.12, 1.6);
    w.box(m.brass, 0.14, 0.06, 2.6, side * 1.42, 2.72, 1.6);
    w.bar(m.green, 0.05, side * 1.4, 2.7, 0.45, side * 1.4, 4.02, 0.45);
    w.box(m.wood, 0.4, 0.08, 0.5, side * 1.15, 2.1, 1.35);
    w.add(m.brass, round(0.13, 0.08, 16), side * 0.45, 3.08, 1.19);
  }
  w.add(m.brass, round(0.17, 0.08, 18), 0, 3.1, 1.19);
  w.bar(m.brass, 0.025, -0.8, 2.75, 1.2, 0.8, 2.75, 1.2).bar(m.steel, 0.03, 0.62, 2.7, 1.2, 0.72, 2.3, 1.5).bar(m.red, 0.05, 0.72, 2.3, 1.5, 0.74, 2.2, 1.56);
  w.add(m.iron, new THREE.TorusGeometry(0.42, 0.06, 8, 24), 0, 2.12, 1.17);
  // Tender: walls, frames, and coal lying at the height the rules walk on.
  const long = TENDER_END - 3.5;
  for (const side of [-1, 1]) {
    w.box(m.green, 0.1, 1.9, long, side * 1.42, 2.15, 3.5 + long / 2);
    w.box(m.brass, 0.13, 0.05, long, side * 1.42, 3.11, 3.5 + long / 2);
  }
  w.box(m.green, 2.9, 1.7, 0.1, 0, 2.05, TENDER_END - 0.05);
  w.box(m.iron, 2.6, 0.3, 6.6, 0, 1.1, 6.4);
  w.box(m.iron, 2.2, 0.12, 0.7, 0, CAB_FLOOR - 0.06, 3.4);
  const lump = new THREE.DodecahedronGeometry(0.2, 0);
  for (let i = 0; i < 150; i += 1) {
    const x = (rand() - 0.5) * 2.5;
    const z = 4.1 + rand() * 5.3;
    const y = footing(x * 0.9, z, true) ?? COAL_TOP;
    const size = 0.6 + rand() * 0.9;
    w.add(m.coal, lump, x, y - 0.1 - rand() * 0.06, z, rand() * 6, rand() * 6, 0, size, size * 0.7, size);
  }
  const heap = new THREE.PlaneGeometry(2.75, 6, 10, 20).rotateX(-Math.PI / 2);
  const heapAt = heap.getAttribute('position');
  for (let i = 0; i < heapAt.count; i += 1) {
    const z = heapAt.getZ(i) + 6.6;
    heapAt.setXYZ(i, heapAt.getX(i), (footing(0, Math.min(9.5, z), true) ?? COAL_TOP) - 0.05 - rand() * 0.07, z);
  }
  heap.computeVertexNormals();
  w.add(m.coal, heap);

  // ---- carriages -----------------------------------------------------------
  const skins: Record<Car['kind'], CoachSkin | null> = {
    mail: coachSkin(kit, '#5c1a16', '#d9a441', 'NIGHT MAIL', 'few', 1),
    dining: coachSkin(kit, '#17382f', '#d9b25e', 'THE EMBERLINE', 'many', 2),
    timber: null,
    sleeper: coachSkin(kit, '#1b2c4a', '#c9b070', 'PLATEAU SLEEPER', 'many', 3),
    tank: null,
    guard: coachSkin(kit, '#6a2419', '#d9a441', 'GUARD', 'few', 4),
    burning: null,
  };
  const block = (b: { x0: number; x1: number; z0: number; z1: number; top: number }, base: number, side: THREE.Material) => {
    const wide = b.x1 - b.x0;
    const deep = b.z1 - b.z0;
    w.box(side, wide - 0.08, b.top - base - 0.05, deep - 0.08, (b.x0 + b.x1) / 2, (b.top + base) / 2 - 0.03, (b.z0 + b.z1) / 2, 0.9);
    w.box(m.roof, wide + 0.06, 0.07, deep + 0.06, (b.x0 + b.x1) / 2, b.top - 0.035, (b.z0 + b.z1) / 2, 3);
  };
  const roofShell = (half: number, z0: number, z1: number): THREE.BufferGeometry => {
    const g = new THREE.PlaneGeometry(2, z1 - z0, 14, 12).rotateX(-Math.PI / 2);
    const p = g.getAttribute('position');
    const uv = g.getAttribute('uv');
    for (let i = 0; i < p.count; i += 1) {
      const u = p.getX(i);
      const z = p.getZ(i) + (z0 + z1) / 2;
      const x = u * (half + 0.12);
      const lip = Math.abs(u) > 0.93 ? -0.2 : 0;
      p.setXYZ(i, x, ROOF - 0.14 * u * u + lip, z);
      uv.setXY(i, x / 3.2 + z0 * 0.13, z / 3.2);
    }
    g.computeVertexNormals();
    return g;
  };
  const under = (z0: number, z1: number) => {
    const mid = (z0 + z1) / 2;
    w.box(m.iron, 2.3, 0.32, z1 - z0 - 0.3, 0, 1.28, mid);
    w.box(m.iron, 1.5, 0.5, 2.6, 0, 0.9, mid);
    for (const end of [z0 + 2.2, z1 - 2.2]) {
      w.box(m.iron, 0.12, 0.4, 2.6, -0.95, 0.72, end);
      w.box(m.iron, 0.12, 0.4, 2.6, 0.95, 0.72, end);
    }
    for (const side of [-0.75, 0.75]) {
      w.bar(m.steel, 0.07, side, 1.25, z0 - 0.45, side, 1.25, z0 + 0.1, 8);
      w.add(m.steel, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 16).rotateX(Math.PI / 2), side, 1.25, z0 - 0.5);
      w.bar(m.steel, 0.07, side, 1.25, z1 - 0.1, side, 1.25, z1 + 0.45, 8);
      w.add(m.steel, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 16).rotateX(Math.PI / 2), side, 1.25, z1 + 0.5);
    }
  };
  for (const car of CARS) {
    if (car.kind === 'burning') continue;
    const mid = (car.z0 + car.z1) / 2;
    under(car.z0, car.z1);
    w.bar(m.iron, 0.09, 0, 1.15, car.z0 - 1.2, 0, 1.15, car.z0 + 0.1);
    const skin = skins[car.kind];
    if (skin) {
      const side = new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: 1.6, emissiveMap: skin.glow, emissive: 0xffffff, emissiveIntensity: 1.5, roughness: 0.42, metalness: 0.15 });
      for (const at of [-1, 1]) {
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(CAR_LENGTH, 2.35), side);
        panel.position.set(at * car.half, 2.55, mid);
        panel.rotation.y = (at * Math.PI) / 2;
        panel.castShadow = true;
        panel.receiveShadow = true;
        group.add(panel);
        const spill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), spillMaterial);
        spill.position.set(at * 5.1, -0.05, mid);
        spill.scale.set(7.6, CAR_LENGTH * 1.25, 1);
        spill.rotation.set(-Math.PI / 2, 0, 0);
        spills.push(spill);
      }
      const ends = car.kind === 'guard' ? m.red : car.kind === 'mail' ? m.red : m.darkWood;
      w.box(ends, car.half * 2, 2.35, 0.1, 0, 2.55, car.z0 + 0.05).box(ends, car.half * 2, 2.35, 0.1, 0, 2.55, car.z1 - 0.05);
      w.box(m.iron, 0.8, 1.7, 0.06, 0, 2.3, car.z0 - 0.02).box(m.iron, 0.8, 1.7, 0.06, 0, 2.3, car.z1 + 0.02);
      w.add(m.roof, roofShell(car.half, car.z0 - 0.05, car.z1 + 0.05));
      w.box(m.darkWood, car.half * 2, 0.14, CAR_LENGTH, 0, ROOF - 0.2, mid);
      // A brass strip along each gutter, so the edge of the roof reads at night.
      for (const at of [-1, 1]) w.box(m.brass, 0.05, 0.06, CAR_LENGTH, at * (car.half + 0.12), ROOF - 0.33, mid);
      // Ladder up each end.
      for (const x of [0.75, 1.15]) w.bar(m.steel, 0.025, x, 1.4, car.z1 + 0.09, x, ROOF - 0.1, car.z1 + 0.09);
      for (let i = 0; i < 6; i += 1) w.bar(m.steel, 0.02, 0.75, 1.6 + i * 0.36, car.z1 + 0.09, 1.15, 1.6 + i * 0.36, car.z1 + 0.09);
    } else if (car.kind === 'timber') {
      w.box(m.darkWood, 2.8, 0.16, CAR_LENGTH, 0, 1.5, mid);
      for (let i = 0; i < 5; i += 1) for (const at of [-1, 1]) w.bar(m.iron, 0.05, at * 1.42, 1.4, car.z0 + 0.8 + i * 2.85, at * 1.42, 2.95, car.z0 + 0.8 + i * 2.85);
      const log = new THREE.CylinderGeometry(0.3, 0.33, CAR_LENGTH - 0.2, 12).rotateX(Math.PI / 2);
      for (let row = 0; row < 2; row += 1) for (let i = 0; i < 5; i += 1) w.add(m.wood, log, -1.08 + i * 0.54, 1.88 + row * 0.55, mid + (rand() - 0.5) * 0.25, 0, 0, rand() * 6, 1, 1, 1);
      for (const at of [car.z0 + 2.4, car.z1 - 2.4]) w.bar(m.steel, 0.035, -1.35, 2.74, at, 1.35, 2.74, at);
      w.box(m.snow, 1.7, 0.05, 2.6, 0.1, 2.72, mid + 1.5, 4).box(m.snow, 1.2, 0.05, 1.6, -0.4, 2.72, car.z0 + 3.4, 4);
    } else {
      w.add(m.iron, new THREE.CylinderGeometry(1.32, 1.32, CAR_LENGTH - 1.4, 30).rotateX(Math.PI / 2), 0, 2.16, mid);
      for (const at of [-1, 1]) w.add(m.iron, new THREE.SphereGeometry(1.32, 24, 12), 0, 2.16, mid + at * (CAR_LENGTH / 2 - 0.7), 0, 0, 0, 1, 1, 0.3);
      for (const z of [-4.5, -1.5, 1.5, 4.5]) w.add(m.brass, new THREE.TorusGeometry(1.34, 0.04, 6, 36), 0, 2.16, mid + z);
      w.box(m.wood, car.half * 2, 0.1, CAR_LENGTH, 0, car.top - 0.05, mid);
      for (const at of [-1, 1]) w.box(m.brass, 0.05, 0.05, CAR_LENGTH, at * car.half, car.top - 0.02, mid);
      w.box(m.darkWood, 2.6, 0.14, CAR_LENGTH, 0, 1.45, mid);
      for (let i = 0; i < 4; i += 1) w.box(m.iron, 1.5, 0.6, 0.12, 0, 3.2, car.z0 + 1 + i * 3.6);
    }
  }
  for (const b of BLOCKS) block(b, ROOF - 0.1, b.top > ROOF + 0.7 ? m.red : b.top > ROOF + 0.5 ? m.iron : m.darkWood);
  // The coupling lever on the guard's van.
  w.box(m.iron, 0.5, 0.12, 0.3, LEVER.x, ROOF + 0.02, LEVER.z);
  w.bar(m.steel, 0.05, LEVER.x, ROOF, LEVER.z, LEVER.x + 0.12, ROOF + 1.05, LEVER.z - 0.16, 8);
  w.add(m.red, new THREE.SphereGeometry(0.11, 12, 8), LEVER.x + 0.12, ROOF + 1.07, LEVER.z - 0.16);
  w.weld(group);

  // What hides when the camera is ahead of the player in the cab.
  const hood = new THREE.Group();
  const h = new Welder();
  h.box(m.green, 2.9, 0.95, 0.1, 0, 3.6, 0.45);
  h.box(m.green, 0.55, 1.9, 0.1, -1.18, 2.4, 0.45).box(m.green, 0.55, 1.9, 0.1, 1.18, 2.4, 0.45);
  const lid = new THREE.CylinderGeometry(2.4, 2.4, 2.1, 20, 1, false, -0.66, 1.32).rotateX(Math.PI / 2).rotateZ(Math.PI);
  h.add(m.iron, lid, 0, 1.75, 1.05, 0, 0, Math.PI);
  h.weld(hood);
  group.add(hood);

  // ---- the burning wagon ---------------------------------------------------
  const embers = new THREE.MeshStandardMaterial({ map: m.charred.map, bumpMap: m.charred.bumpMap, bumpScale: 3, color: 0x3a1a0c, emissive: 0xff4a10, emissiveIntensity: 1.1, roughness: 0.95 });
  const wmid = (WAGON.z0 + WAGON.z1) / 2;
  under(WAGON.z0, WAGON.z1);
  w.bar(m.iron, 0.09, 0, 1.15, WAGON.z0 - 1.2, 0, 1.15, WAGON.z0 + 0.1);
  w.box(m.charred, 2.9, 0.14, CAR_LENGTH, 0, 1.5, wmid);
  w.box(embers, 2.5, 1.5, CAR_LENGTH - 0.6, 0, 2.3, wmid, 1.1);
  for (const at of [-1, 1]) {
    for (let i = 0; i < 26; i += 1) {
      if (rand() < 0.22) continue;
      const tall = 1.2 + rand() * 1.15;
      w.box(m.charred, 0.09, tall, 0.42, at * 1.46, 1.5 + tall / 2, WAGON.z0 + 0.3 + i * 0.49, 1.2, 0, 0, (rand() - 0.5) * 0.08);
    }
    for (let i = 0; i < 6; i += 1) w.box(m.charred, 0.16, 2.4, 0.16, at * 1.44, 2.7, WAGON.z0 + 0.15 + i * 2.54);
  }
  for (let i = 0; i < 9; i += 1) w.box(m.charred, 3, 0.14, 0.16, 0, ROOF - 0.08, WAGON.z0 + 0.2 + i * 1.57, 1.2, 0, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.1);
  w.box(m.charred, 2.9, 2.3, 0.12, 0, 2.6, WAGON.z0 + 0.06);
  w.weld(wagonGroup);

  // ---- wheels --------------------------------------------------------------
  const wheel = (radius: number, spokes: number): THREE.BufferGeometry => {
    const parts = new Welder();
    parts.add(m.steel, new THREE.TorusGeometry(radius - 0.05, 0.055, 6, 26));
    parts.add(m.steel, new THREE.CylinderGeometry(0.13, 0.13, 0.16, 12).rotateX(Math.PI / 2));
    for (let i = 0; i < spokes; i += 1) {
      const a = (i / spokes) * Math.PI * 2;
      parts.bar(m.steel, 0.035, 0, 0, 0, Math.cos(a) * (radius - 0.07), Math.sin(a) * (radius - 0.07), 0, 5);
    }
    return parts.one().rotateY(Math.PI / 2);
  };
  interface Axle { z: number; wagon: boolean }
  const small: Axle[] = [-8.2, -9.6, 4.6, 6, 7.6, 9].map((z) => ({ z, wagon: false }));
  for (const car of CARS) for (const z of [car.z0 + 1.3, car.z0 + 3.1, car.z1 - 3.1, car.z1 - 1.3]) small.push({ z, wagon: car.kind === 'burning' });
  const smallWheels = new THREE.InstancedMesh(wheel(0.45, 8), m.steel, small.length * 2);
  const bigAt = [-2, -4, -6];
  const bigWheels = new THREE.InstancedMesh(wheel(0.85, 14), m.red, bigAt.length * 2);
  for (const set of [smallWheels, bigWheels]) { set.frustumCulled = false; set.castShadow = set === bigWheels; group.add(set); }
  const rods: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const r = new Welder().box(m.steel, 0.07, 0.13, 4.3, 0, 0, 0).add(m.brass, new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12).rotateZ(Math.PI / 2), 0, 0, 0).add(m.brass, new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12).rotateZ(Math.PI / 2), 0, 0, 2).add(m.brass, new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12).rotateZ(Math.PI / 2), 0, 0, -2);
    const holder = new THREE.Group();
    for (const mesh of r.weld(holder)) rods.push(mesh);
    holder.position.x = side * 1.02;
    group.add(holder);
  }
  const dummy = new THREE.Object3D();
  let roll = 0;

  // ---- lights --------------------------------------------------------------
  const halo = (color: number, size: number, x: number, y: number, z: number, parent: THREE.Object3D): THREE.Sprite => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(size);
    parent.add(sprite);
    return sprite;
  };
  const mouth = new THREE.MeshStandardMaterial({ map: m.coal.map, bumpMap: m.coal.bumpMap, bumpScale: 4, color: 0x401808, emissive: 0xff7a24, emissiveMap: m.coal.map, emissiveIntensity: 6, roughness: 1 });
  const fire = new THREE.Mesh(new THREE.CircleGeometry(0.4, 24), mouth);
  fire.position.set(0, 2.12, 1.165);
  group.add(fire);
  const fireLight = new THREE.PointLight(0xff8a3a, 40, 13, 1.7);
  fireLight.position.set(0, 2.35, 2.0);
  group.add(fireLight);
  const fireHalo = halo(0xff7a2a, 2.2, 0, 2.15, 1.35, group);
  const funnelLight = new THREE.PointLight(0xff7430, 26, 12, 1.8);
  funnelLight.position.set(0, 5.9, -8.7);
  group.add(funnelLight);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20).rotateY(Math.PI), new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffe2ac, emissiveIntensity: 5 }));
  lens.position.set(0, 3.95, -10.06);
  group.add(lens);
  halo(0xffdca0, 2.4, 0, 3.95, -10.2, group);
  const beamGeometry = new THREE.ConeGeometry(5.5, 46, 28, 1, true).translate(0, -23, 0).rotateX(Math.PI / 2);
  const beam = new THREE.Mesh(beamGeometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying float vAlong; void main() { vAlong = -position.z / 46.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float vAlong; void main() { float a = pow(1.0 - clamp(vAlong, 0.0, 1.0), 2.2) * 0.075; gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a, 1.0); }',
  }));
  beam.position.set(0, 3.95, -10.1);
  beam.rotation.x = -0.05;
  beam.frustumCulled = false;
  group.add(beam);
  const wagonLight = new THREE.PointLight(0xff6a20, 120, 26, 1.6);
  wagonLight.position.set(0, 5.2, WAGON.z0 + 3);
  // Not inside the wagon's group: a light that comes and goes makes every surface build its shader again.
  group.add(wagonLight);
  const wagonHalo = halo(0xff5a18, 9, 0, 4.4, WAGON.z0 + 4, wagonGroup);

  // ---- the three signal lamps ----------------------------------------------
  const lampViews = LAMPS.map((spot) => {
    const holder = new THREE.Group();
    holder.position.set(spot.x, spot.y, spot.z);
    const l = new Welder();
    l.bar(m.iron, 0.05, 0, 0, 0, 0, 0.55, 0, 8);
    l.add(m.brass, new THREE.CylinderGeometry(0.2, 0.24, 0.1, 18), 0, 0.58, 0);
    l.add(m.brass, new THREE.ConeGeometry(0.24, 0.2, 18), 0, 1.13, 0);
    l.add(m.brass, new THREE.TorusGeometry(0.1, 0.02, 6, 16), 0, 1.28, 0);
    for (let i = 0; i < 4; i += 1) { const a = (i / 4) * Math.PI * 2 + 0.78; l.bar(m.brass, 0.018, Math.cos(a) * 0.19, 0.6, Math.sin(a) * 0.19, Math.cos(a) * 0.19, 1.06, Math.sin(a) * 0.19); }
    l.weld(holder);
    const glass = new THREE.MeshStandardMaterial({ color: 0x31414a, emissive: 0xffa640, emissiveIntensity: 0, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.9 });
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.44, 18), glass);
    chimney.position.y = 0.84;
    holder.add(chimney);
    const light = new THREE.PointLight(0xffa648, 0, 11, 1.7);
    light.position.y = 1.0;
    holder.add(light);
    const shine = halo(0xffa040, 2.6, 0, 0.88, 0, holder);
    group.add(holder);
    return { glass, light, shine, level: 0 };
  });

  for (const spill of spills) { spill.renderOrder = 2; group.add(spill); }
  // The dark under each vehicle, whatever the moon is doing.
  const beneath = (z0: number, z1: number, parent: THREE.Object3D) => {
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(5.6, (z1 - z0) * 1.35).rotateX(-Math.PI / 2), m.shade);
    patch.position.set(0, 0.06, (z0 + z1) / 2);
    patch.renderOrder = 1;
    parent.add(patch);
  };
  beneath(-10.5, 0, group);
  beneath(0, TENDER_END, group);
  for (const car of CARS) beneath(car.z0, car.z1, car.kind === 'burning' ? wagonGroup : group);

  const train: Train = {
    group,
    adrift: 0,
    reset() {
      train.adrift = 0;
      drift = 0;
      wagonGroup.visible = true;
      wagonGroup.rotation.set(0, 0, 0);
      for (const l of lampViews) l.level = 0;
    },
    update(dt, time, v) {
      roll -= (v.speed * dt) / 0.45;
      if (!v.wagonOn) {
        drift = Math.min(v.speed * 0.8, drift + dt * 3.4);
        train.adrift += drift * dt;
      }
      wagonGroup.position.z = train.adrift;
      wagonGroup.visible = train.adrift < 330;
      small.forEach((axle, i) => {
        for (let side = 0; side < 2; side += 1) {
          dummy.position.set(side === 0 ? -0.75 : 0.75, RAIL + 0.45, axle.z + (axle.wagon ? train.adrift : 0));
          dummy.rotation.set(roll, 0, 0);
          dummy.updateMatrix();
          smallWheels.setMatrixAt(i * 2 + side, dummy.matrix);
        }
      });
      const bigRoll = (roll * 0.45) / 0.85;
      bigAt.forEach((z, i) => {
        for (let side = 0; side < 2; side += 1) {
          dummy.position.set(side === 0 ? -0.8 : 0.8, RAIL + 0.85, z);
          dummy.rotation.set(bigRoll + side * 1.57, 0, 0);
          dummy.updateMatrix();
          bigWheels.setMatrixAt(i * 2 + side, dummy.matrix);
        }
      });
      smallWheels.instanceMatrix.needsUpdate = true;
      bigWheels.instanceMatrix.needsUpdate = true;
      rods.forEach((rod, i) => {
        const a = bigRoll + (i < rods.length / 2 ? 0 : 1.57);
        rod.position.set(0, RAIL + 0.85 + Math.sin(a) * 0.42, -4 + Math.cos(a) * 0.42);
      });
      // Each carriage sways a very little on its springs; the roofs stay where the rules have them.
      group.position.y = v.still ? 0 : Math.sin(time * 9) * 0.006;
      hood.visible = !v.openCab;
      const flicker = 0.86 + Math.sin(time * 17) * 0.07 + Math.sin(time * 31 + 1) * 0.07;
      const heat = 0.25 + v.pressure * 0.75;
      mouth.emissiveIntensity = (2 + heat * 3.5 + v.stoked * 4) * flicker;
      fireLight.intensity = (5 + heat * 17 + v.stoked * 24) * flicker;
      fireHalo.material.opacity = (0.16 + heat * 0.3 + v.stoked * 0.25) * flicker;
      funnelLight.intensity = (6 + heat * 26) * flicker;
      const blaze = 1 + v.flare * 1.1 + v.flareWarn * 0.5;
      const far = Math.max(0, 1 - train.adrift / 300);
      wagonLight.position.z = WAGON.z0 + 3 + train.adrift;
      wagonLight.intensity = 110 * flicker * blaze * far;
      wagonHalo.material.opacity = Math.min(1, 0.5 * flicker * blaze);
      embers.emissiveIntensity = 1.4 * flicker * blaze;
      lampViews.forEach((l, i) => {
        const flame = v.lamps[i];
        l.level += ((flame > 0 ? 0.35 + flame * 0.65 : 0) - l.level) * Math.min(1, dt * 7);
        const waver = flame > 0 && flame < 0.3 ? 0.6 + 0.4 * Math.abs(Math.sin(time * 9 + i)) : 0.94 + Math.sin(time * 13 + i * 2) * 0.06;
        l.glass.emissiveIntensity = l.level * 3.4 * waver;
        l.light.intensity = l.level * 10 * waver;
        l.shine.material.opacity = l.level * 0.5 * waver;
      });
      for (const spill of spills) spill.visible = !v.overBridge;
    },
  };
  return train;
}
