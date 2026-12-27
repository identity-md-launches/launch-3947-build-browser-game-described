// The country the train runs through: rolling snow in recycled strips, pines, rocks and telegraph
// poles, the gorge with its bridge, the low beams, and the station at the end of the line.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Welder } from './build';
import { BEAM, BRIDGE, BRIDGE_LENGTH, STATION, TRAIN_END, type Beam, type BeamKind } from './layout';
import type { Materials } from './materials';
import { makeRng, noise2, smooth } from './noise';
import { boardTexture, glowTexture } from './textures';

export interface Terrain {
  group: THREE.Group;
  /** How far down the gorge falls beside the train right now, 0 to 1. */
  gorge: number;
  update(s: number, time: number): void;
  setBeams(beams: Beam[]): void;
}

const STRIP = 90;
const ALONG = 18;
const BEHIND = 230;
const XS = [-190, -150, -118, -92, -72, -57, -45, -36, -29, -23, -18, -14, -11, -8.5, -6.8, -5.4, -4.2, -3.2, -2.2, 0, 2.2, 3.2, 4.2, 5.4, 6.8, 8.5, 11, 14, 18, 23, 29, 36, 45, 57, 72, 92, 118, 150, 190];

/** 1 in the middle of the gorge, 0 on the plateau. */
function chasm(d: number, x: number): number {
  const ragged = (noise2(d * 0.03 + 9, x * 0.05) - 0.5) * 26;
  const near = Math.abs(x) < 6 ? 0.2 : 1;
  const a = BRIDGE + 6 + ragged * near;
  const b = BRIDGE + BRIDGE_LENGTH - 6 + ragged * near;
  return smooth(a - 8, a + 26, d) * (1 - smooth(b - 26, b + 8, d));
}

/** Height of the snow at a distance along the line and a distance to the side of it. */
export function ground(x: number, d: number): number {
  const side = Math.abs(x);
  let h = side < 3 ? 0 : -0.95 * smooth(3, 6.2, side);
  const wild = smooth(7, 60, side);
  h += wild * ((noise2(x * 0.016 + 40, d * 0.011) - 0.32) * 24 + (noise2(x * 0.05, d * 0.05 + 7) - 0.5) * 5);
  h += smooth(6, 14, side) * (noise2(x * 0.17 + 3, d * 0.17) - 0.5) * 1.1;
  // The platform stands on level ground.
  const flat = smooth(STATION - 230, STATION - 160, d) * (1 - smooth(20, 50, side));
  h += (-0.95 * smooth(3, 6.2, side) - h) * flat;
  const g = chasm(d, x);
  return h - g * (58 + noise2(x * 0.04, d * 0.05) * 14);
}

interface Strip { index: number; mesh: THREE.Mesh; place: THREE.BufferAttribute; tint: THREE.BufferAttribute; face: THREE.BufferAttribute; uv: THREE.BufferAttribute; pines: THREE.InstancedMesh; rocks: THREE.InstancedMesh; poles: THREE.InstancedMesh; holder: THREE.Group }

function pineShape(): THREE.BufferGeometry {
  // One shape with its colours in the points: a dark trunk, green tiers, snow along the upper faces.
  const parts: Array<[THREE.BufferGeometry, number]> = [[new THREE.CylinderGeometry(0.14, 0.22, 1.6, 6).translate(0, 0.7, 0), 0]];
  for (let i = 0; i < 5; i += 1) parts.push([new THREE.ConeGeometry(1.75 - i * 0.3, 1.75, 9, 2).rotateY(i * 0.9).translate(0, 1.9 + i * 1.02, 0), 1]);
  const places: number[] = [];
  const colors: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  for (const [geometry, leaf] of parts) {
    const flat = geometry.toNonIndexed();
    const p = flat.getAttribute('position');
    const n = flat.getAttribute('normal');
    const uv = flat.getAttribute('uv');
    for (let i = 0; i < p.count; i += 1) {
      // The same corner of two faces must move and be coloured alike.
      const own = noise2(p.getX(i) * 9 + 31, p.getY(i) * 7 + p.getZ(i) * 11);
      const droop = leaf ? (own - 0.5) * 0.22 : 0;
      places.push(p.getX(i) + droop, p.getY(i) + droop, p.getZ(i) - droop);
      normals.push(n.getX(i), n.getY(i), n.getZ(i));
      uvs.push(uv.getX(i) * 3, uv.getY(i) * 2);
      const high = uv.getY(i);
      const snow = leaf ? Math.min(1, Math.max(0, high * 1.1 - 0.12 + own * 0.35)) : 0;
      const base = leaf ? [0.05, 0.1, 0.085] : [0.1, 0.07, 0.05];
      colors.push(base[0] + (0.66 - base[0]) * snow, base[1] + (0.75 - base[1]) * snow, base[2] + (0.88 - base[2]) * snow);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(places, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  out.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return out;
}

export function buildTerrain(kit: Kit, m: Materials): Terrain {
  const group = new THREE.Group();
  const glow = glowTexture(kit);
  const land = m.snow.clone();
  land.vertexColors = true;
  const pineMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, bumpMap: m.snow.bumpMap, bumpScale: 1.6 });
  const pine = pineShape();
  const rockShape = new THREE.IcosahedronGeometry(1, 1);
  const rp = rockShape.getAttribute('position');
  for (let i = 0; i < rp.count; i += 1) {
    const k = 0.72 + noise2(rp.getX(i) * 2 + 5, rp.getY(i) * 2 + rp.getZ(i) * 3) * 0.6;
    rp.setXYZ(i, rp.getX(i) * k, rp.getY(i) * k * 0.75, rp.getZ(i) * k);
  }
  rockShape.computeVertexNormals();
  const pole = new Welder().bar(m.darkWood, 0.11, 0, -1.2, 0, 0, 6.6, 0, 7).box(m.darkWood, 1.7, 0.1, 0.1, 0, 6.1, 0).box(m.darkWood, 1.3, 0.1, 0.1, 0, 5.6, 0)
    .bar(m.darkWood, 0.04, -0.75, 6.1, 0, -0.75, 6.3, 0).bar(m.darkWood, 0.04, 0.75, 6.1, 0, 0.75, 6.3, 0).one();
  const wireMaterial = new THREE.LineBasicMaterial({ color: 0x0a0e16, transparent: true, opacity: 0.75 });
  const ahead = kit.quality === 'low' ? 330 : 510;
  const count = Math.ceil((ahead + BEHIND) / STRIP) + 1;
  const pinesEach = kit.quality === 'low' ? 34 : 72;
  const strips: Strip[] = [];
  const cols = XS.length;
  const index: number[] = [];
  for (let r = 0; r < ALONG; r += 1) for (let c = 0; c < cols - 1; c += 1) {
    const a = r * cols + c;
    index.push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols);
  }
  for (let i = 0; i < count; i += 1) {
    const holder = new THREE.Group();
    const geometry = new THREE.BufferGeometry();
    const size = (ALONG + 1) * cols;
    const place = new THREE.BufferAttribute(new Float32Array(size * 3), 3);
    const tint = new THREE.BufferAttribute(new Float32Array(size * 3), 3);
    const face = new THREE.BufferAttribute(new Float32Array(size * 3), 3);
    const uv = new THREE.BufferAttribute(new Float32Array(size * 2), 2);
    geometry.setAttribute('position', place);
    geometry.setAttribute('normal', face);
    geometry.setAttribute('color', tint);
    geometry.setAttribute('uv', uv);
    geometry.setIndex(index);
    const mesh = new THREE.Mesh(geometry, land);
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    const pines = new THREE.InstancedMesh(pine, pineMaterial, pinesEach);
    const rocks = new THREE.InstancedMesh(rockShape, m.rock, 12);
    const poles = new THREE.InstancedMesh(pole, m.darkWood, 2);
    for (const set of [pines, rocks, poles]) { set.frustumCulled = false; holder.add(set); }
    poles.castShadow = true;
    const wires: number[] = [];
    for (const off of [-0.75, 0.75]) for (let span = 0; span < 2; span += 1) for (let k = 0; k < 8; k += 1) {
      const sag = (t: number) => 6.3 - 4 * t * (1 - t) * 0.9;
      wires.push(-9.2 + off, sag(k / 8) - 0.95, -(span + k / 8) * 45, -9.2 + off, sag((k + 1) / 8) - 0.95, -(span + (k + 1) / 8) * 45);
    }
    const wire = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)), wireMaterial);
    wire.frustumCulled = false;
    holder.add(mesh, wire);
    group.add(holder);
    strips.push({ index: -9999, mesh, place, tint, face, uv, pines, rocks, poles, holder });
  }

  const dummy = new THREE.Object3D();
  const normal = new THREE.Vector3();
  const fill = (strip: Strip, n: number) => {
    strip.index = n;
    const d0 = n * STRIP;
    const { place, tint, face, uv } = strip;
    for (let r = 0; r <= ALONG; r += 1) {
      const d = d0 + (r / ALONG) * STRIP;
      for (let c = 0; c < cols; c += 1) {
        const x = XS[c];
        const i = r * cols + c;
        const h = ground(x, d);
        place.setXYZ(i, x, h, -(d - d0));
        const e = 0.8;
        normal.set((ground(x - e, d) - ground(x + e, d)) / (2 * e), 1, (ground(x, d + e) - ground(x, d - e)) / (2 * e)).normalize();
        face.setXYZ(i, normal.x, normal.y, normal.z);
        const steep = 1 - smooth(0.55, 0.85, normal.y);
        const ballast = Math.abs(x) < 3 ? 0.62 : 0;
        const bare = Math.max(steep, ballast);
        const v = noise2(x * 0.3, d * 0.3) * 0.14;
        tint.setXYZ(i, 0.92 - bare * (0.68 - v), 0.95 - bare * (0.69 - v), 1 - bare * (0.68 - v));
        uv.setXY(i, x / 7, d / 7.5);
      }
    }
    place.needsUpdate = true; tint.needsUpdate = true; face.needsUpdate = true; uv.needsUpdate = true;
    const rand = makeRng(n * 7919 + 13);
    for (let i = 0; i < pinesEach; i += 1) {
      const side = rand() < 0.5 ? -1 : 1;
      const far = 13 + Math.pow(rand(), 1.5) * 105;
      const d = d0 + rand() * STRIP;
      const x = side * far;
      const wood = noise2(x * 0.02 + 70, d * 0.014 + 3);
      const open = chasm(d, x) > 0.02 || wood < 0.4 || (d > STATION - 180 && far < 46);
      const size = open ? 0 : 0.75 + rand() * 1.15;
      dummy.position.set(x, ground(x, d) - 0.25, -(d - d0));
      dummy.rotation.set((rand() - 0.5) * 0.09, rand() * 6, (rand() - 0.5) * 0.09);
      dummy.scale.set(size, size * (0.9 + rand() * 0.4), size);
      dummy.updateMatrix();
      strip.pines.setMatrixAt(i, dummy.matrix);
    }
    for (let i = 0; i < 12; i += 1) {
      const x = (rand() < 0.5 ? -1 : 1) * (10 + rand() * 40);
      const d = d0 + rand() * STRIP;
      const size = d > STATION - 180 && Math.abs(x) < 24 ? 0 : 0.5 + rand() * rand() * 3;
      dummy.position.set(x, ground(x, d), -(d - d0));
      dummy.rotation.set(rand() * 3, rand() * 6, 0);
      dummy.scale.setScalar(size);
      dummy.updateMatrix();
      strip.rocks.setMatrixAt(i, dummy.matrix);
    }
    for (let i = 0; i < 2; i += 1) {
      dummy.position.set(-9.2, -0.95, -i * 45);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(chasm(d0 + i * 45, -9.2) > 0.3 ? 0 : 1);
      dummy.updateMatrix();
      strip.poles.setMatrixAt(i, dummy.matrix);
    }
    strip.pines.instanceMatrix.needsUpdate = true;
    strip.rocks.instanceMatrix.needsUpdate = true;
    strip.poles.instanceMatrix.needsUpdate = true;
  };

  // ---- the track: rails that never move, sleepers that do --------------------
  const track = new Welder();
  for (const x of [-0.75, 0.75]) track.box(m.steel, 0.07, 0.13, ahead + BEHIND, x, 0.08, (BEHIND - ahead) / 2, 4);
  for (const rail of track.weld(group)) rail.castShadow = false;
  const gap = 0.9;
  const sleeperCount = kit.quality === 'low' ? 130 : 230;
  const sleepers = new THREE.InstancedMesh(new Welder().box(m.darkWood, 2.6, 0.12, 0.26, 0, 0, 0).one(), m.darkWood, sleeperCount);
  sleepers.receiveShadow = true;
  sleepers.frustumCulled = false;
  for (let i = 0; i < sleeperCount; i += 1) {
    dummy.position.set(0, -0.02, (i - sleeperCount * 0.72) * gap);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    sleepers.setMatrixAt(i, dummy.matrix);
  }
  group.add(sleepers);

  // ---- the bridge ------------------------------------------------------------
  const bridge = new THREE.Group();
  const b = new Welder();
  const L = BRIDGE_LENGTH + 10;
  for (const side of [-1, 1]) {
    b.box(m.red, 0.35, 0.5, L, side * 2.5, -0.35, -L / 2, 3);
    b.box(m.red, 0.18, 0.18, L, side * 2.75, 1.15, -L / 2, 3);
    b.box(m.red, 0.3, 0.4, L, side * 2.2, -5.2, -L / 2, 3);
    for (let i = 0; i <= 40; i += 1) {
      const z = -(i / 40) * L;
      b.box(m.red, 0.14, 1.5, 0.14, side * 2.75, 0.45, z);
      if (i < 40) b.bar(m.red, 0.09, side * 2.35, i % 2 ? -5.1 : -0.5, z, side * 2.35, i % 2 ? -0.5 : -5.1, z - L / 40, 5);
    }
  }
  for (let i = 0; i <= 25; i += 1) b.box(m.iron, 5, 0.22, 0.3, 0, -0.32, -(i / 25) * L);
  for (let i = 1; i < 5; i += 1) {
    const z = -(i / 5) * L;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.bar(m.red, 0.24, sx * 2.2, -5.2, z + sz * 1.4, sx * 6.2, -66, z + sz * 3.4, 6);
    for (let k = 0; k < 5; k += 1) {
      const y = -10 - k * 11;
      const out = 2.2 + ((-5.2 - y) / 61) * 4;
      b.box(m.red, out * 2, 0.24, 0.24, 0, y, z);
      b.bar(m.red, 0.1, -out, y, z, out + 0.7, y - 11, z, 5);
      b.bar(m.red, 0.1, out, y, z, -out - 0.7, y - 11, z, 5);
    }
  }
  for (const mesh of b.weld(bridge)) { mesh.castShadow = false; mesh.frustumCulled = false; }
  group.add(bridge);

  // ---- low beams: one instanced shape for each kind ----------------------------
  const lampRed = new THREE.MeshStandardMaterial({ color: 0x3a0a06, emissive: 0xff2a14, emissiveIntensity: 5 });
  const frame = (kind: BeamKind): THREE.Group => {
    const g = new THREE.Group();
    const f = new Welder();
    const wood = kind === 'portal' ? m.red : m.darkWood;
    f.box(wood, 0.3, BEAM + 1.8, 0.3, -2.75, BEAM / 2 - 0.4, 0).box(wood, 0.3, BEAM + 1.8, 0.3, 2.75, BEAM / 2 - 0.4, 0);
    f.box(wood, 6, 0.42, 0.34, 0, BEAM + 0.21, 0);
    f.bar(wood, 0.09, -2.7, BEAM - 1, 0, -1.7, BEAM + 0.05, 0).bar(wood, 0.09, 2.7, BEAM - 1, 0, 1.7, BEAM + 0.05, 0);
    if (kind === 'shed') { f.box(m.darkWood, 6.6, 0.12, 9, 0, BEAM + 0.5, 0); f.box(m.snow, 6.7, 0.3, 9, 0, BEAM + 0.68, 0, 5); for (const s of [-1, 1]) f.box(m.darkWood, 0.1, 1.3, 9, s * 2.95, 2.2, 0); }
    else f.box(m.snow, 5.9, 0.12, 0.36, 0, BEAM + 0.47, 0);
    // Icicles, and a stripe of brass studs that catches the headlamp.
    const ice = new THREE.ConeGeometry(0.045, 0.4, 5).rotateX(Math.PI);
    const rand = makeRng(kind.length);
    for (let i = 0; i < 13; i += 1) f.add(m.steel, ice, -2.4 + i * 0.4, BEAM - 0.1, 0.1, 0, 0, 0, 1, 0.5 + rand(), 1);
    f.add(lampRed, new THREE.SphereGeometry(0.13, 12, 8), -2.1, BEAM - 0.16, 0.12).add(lampRed, new THREE.SphereGeometry(0.13, 12, 8), 2.1, BEAM - 0.16, 0.12);
    f.weld(g);
    for (const x of [-2.1, 2.1]) {
      const shine = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xff3018, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      shine.position.set(x, BEAM - 0.16, 0.2);
      shine.scale.setScalar(1.7);
      g.add(shine);
    }
    g.visible = false;
    group.add(g);
    return g;
  };
  const pool: Record<BeamKind, THREE.Group[]> = {
    gantry: [0, 1, 2, 3, 4, 5].map(() => frame('gantry')),
    shed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => frame('shed')),
    portal: [0, 1, 2, 3].map(() => frame('portal')),
  };
  let beams: Beam[] = [];

  // ---- the station -------------------------------------------------------------
  const station = new THREE.Group();
  const p = new Welder();
  // z here runs from the buffers (0) back along the platform (positive).
  const PL = TRAIN_END + 34;
  p.box(m.rock, 7, 1.5, PL, 5.6, 0.25, PL / 2 - 16, 4);
  p.box(m.wood, 7.1, 0.1, PL, 5.6, 1.03, PL / 2 - 16, 2);
  p.box(m.snow, 3, 0.1, PL, 7.7, 1.1, PL / 2 - 16, 6);
  p.box(m.rock, 6, 5.4, 34, 13, 2.2, 38, 3);
  for (const s of [-1, 1]) p.box(m.snow, 4.6, 0.35, 36, 13 + s * 1.9, 5.9, 38, 6, 0, 0, -s * 0.55);
  p.box(m.rock, 5.4, 9.5, 5.4, 13, 4.2, 16, 3);
  p.add(m.snow, new THREE.ConeGeometry(4.6, 4, 4).rotateY(Math.PI / 4), 13, 10.9, 16);
  for (let i = 0; i < 6; i += 1) {
    const z = 24 + i * 6;
    p.bar(m.green, 0.12, 6.6, 1, z, 6.6, 4.9, z, 8);
    p.bar(m.green, 0.08, 6.6, 4, z, 8.4, 4.9, z, 6);
  }
  p.box(m.green, 4.6, 0.16, 33, 8, 5.0, 39, 3, 0, 0, 0.08);
  p.box(m.snow, 4.7, 0.16, 33, 8, 5.14, 39, 5, 0, 0, 0.08);
  p.box(m.red, 4, 0.5, 0.5, 0, 1.15, -15).box(m.darkWood, 0.5, 2.4, 0.8, -1.2, 0.6, -15.4).box(m.darkWood, 0.5, 2.4, 0.8, 1.2, 0.6, -15.4);
  const paneMaterial = new THREE.MeshStandardMaterial({ color: 0x3a2410, emissive: 0xffa448, emissiveIntensity: 0.85, roughness: 0.3 });
  for (let i = 0; i < 9; i += 1) p.box(paneMaterial, 0.08, 1.9, 1.5, 9.97, 2.9, 23.5 + i * 3.6);
  const clock = new THREE.MeshStandardMaterial({ color: 0xfff2d0, emissive: 0xffe4ae, emissiveIntensity: 1.6 });
  p.add(clock, new THREE.CylinderGeometry(1.3, 1.3, 0.1, 28).rotateZ(Math.PI / 2), 10.26, 7.4, 16);
  p.add(m.brass, new THREE.TorusGeometry(1.32, 0.1, 8, 32).rotateY(Math.PI / 2), 10.2, 7.4, 16);
  p.box(m.iron, 0.06, 1, 0.1, 10.16, 7.8, 16).box(m.iron, 0.06, 0.1, 0.75, 10.16, 7.4, 16.3);
  const bulb = new THREE.MeshStandardMaterial({ color: 0x40280c, emissive: 0xffc070, emissiveIntensity: 5 });
  const posts = [2, 20, 40, 60, 80, 100, 120];
  for (const z of posts) {
    p.bar(m.iron, 0.07, 3.6, 1, z, 3.6, 4.6, z, 8).bar(m.iron, 0.045, 3.6, 4.5, z, 3.0, 4.75, z, 6);
    p.add(bulb, new THREE.SphereGeometry(0.17, 14, 10), 2.95, 4.55, z).add(m.iron, new THREE.ConeGeometry(0.33, 0.22, 14), 2.95, 4.8, z);
  }
  // People waiting, in coats.
  const crowd = makeRng(5);
  for (let i = 0; i < 16; i += 1) {
    const z = 8 + crowd() * 100;
    const x = 4.6 + crowd() * 2.6;
    const coat = i % 3 === 0 ? m.red : i % 3 === 1 ? m.green : m.darkWood;
    const tall = 0.9 + crowd() * 0.25;
    p.add(coat, new THREE.CapsuleGeometry(0.24, 0.75, 4, 10), x, 1.08 + 0.62 * tall, z, 0, 0, 0, 1, tall, 0.8);
    p.add(m.wood, new THREE.SphereGeometry(0.15, 12, 8), x, 1.08 + 1.38 * tall, z);
    p.add(coat, new THREE.CylinderGeometry(0.17, 0.2, 0.12, 12), x, 1.08 + 1.5 * tall, z);
  }
  p.weld(station);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1), new THREE.MeshStandardMaterial({ map: boardTexture(kit, 'FAR HARROW'), roughness: 0.6, emissive: 0xffffff, emissiveMap: boardTexture(kit, 'FAR HARROW'), emissiveIntensity: 0.35, side: THREE.DoubleSide }));
  board.position.set(6.55, 3.9, 60);
  board.rotation.y = -Math.PI / 2;
  station.add(board);
  for (const z of posts) {
    const shine = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb060, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    shine.position.set(2.95, 4.5, z);
    shine.scale.setScalar(3);
    station.add(shine);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow, color: 0xffa050, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    pool.position.set(5.6, 1.17, z);
    station.add(pool);
  }
  station.visible = false;
  group.add(station);

  const terrain: Terrain = {
    group,
    gorge: 0,
    setBeams(list) { beams = list; },
    update(s, time) {
      const first = Math.floor((s - BEHIND) / STRIP);
      for (let k = 0; k < count; k += 1) {
        const n = first + k;
        const strip = strips[((n % count) + count) % count];
        if (strip.index !== n) fill(strip, n);
        strip.holder.position.z = s - n * STRIP;
      }
      sleepers.position.z = s % gap;
      terrain.gorge = chasm(s - 40, 12);
      bridge.position.z = s - (BRIDGE - 2);
      bridge.visible = bridge.position.z > -ahead && bridge.position.z - L < BEHIND;
      const used: Record<BeamKind, number> = { gantry: 0, shed: 0, portal: 0 };
      for (const list of [pool.gantry, pool.shed, pool.portal]) for (const g of list) g.visible = false;
      for (const beam of beams) {
        const z = s - beam.at;
        if (z > 130 || z < -Math.min(ahead, 420)) continue;
        const list = pool[beam.kind];
        if (used[beam.kind] >= list.length) continue;
        const g = list[used[beam.kind]];
        used[beam.kind] += 1;
        g.visible = true;
        g.position.z = z;
      }
      // The engine stops a little short of the buffers.
      station.position.z = s - STATION;
      station.visible = station.position.z > -ahead - 40;
      lampRed.emissiveIntensity = 3.5 + Math.sin(time * 8) * 2;
    },
  };
  return terrain;
}
