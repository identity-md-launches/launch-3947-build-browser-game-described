// The country the train runs through: rolling snow in recycled strips, pines, rocks and telegraph
// poles, the gorge with its bridge, the low beams, and the station at the end of the line.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Welder } from './build';
import { BEAM, BRIDGE, BRIDGE_LENGTH, STATION, TRAIN_END, type Beam, type BeamKind } from './layout';
import type { Materials } from './materials';
import { makeRng, noise2, smooth } from './noise';
import { boardTexture, clockTexture, glowTexture, paneTexture } from './textures';
import { MOON } from './sky';
import { buildCrowd } from './crowd';

export interface Terrain {
  group: THREE.Group;
  /** How far down the gorge falls beside the train right now, 0 to 1. */
  gorge: number;
  update(s: number, time: number): void;
  /** Draws the shorter, thinner country of Low quality, or all of it. */
  detail(low: boolean): void;
  setBeams(beams: Beam[]): void;
}

const STRIP = 90;
const ALONG = 18;
const BEHIND = 230;
/** How far ahead the country is drawn, the pines tried for in each strip of it, and the sleepers. */
const AHEAD = { low: 330, full: 510 };
const PINES = { low: 34, full: 72 };
const SLEEPERS = { low: 130, full: 230 };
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
  h += smooth(9, 19, side) * (noise2(x * 0.17 + 3, d * 0.17) - 0.5) * 1.1;
  // The platform stands on level ground.
  const flat = smooth(STATION - 230, STATION - 160, d) * (1 - smooth(20, 50, side));
  h += (-0.95 * smooth(3, 6.2, side) - h) * flat;
  const g = chasm(d, x);
  return h - g * (58 + noise2(x * 0.04, d * 0.05) * 14);
}

/** How much of a strip's greenery is drawn: its pines, and the shadows on its snow. */
interface Stand { pines: number; shades: number }
interface Strip {
  index: number;
  mesh: THREE.Mesh;
  place: THREE.BufferAttribute; tint: THREE.BufferAttribute; face: THREE.BufferAttribute; uv: THREE.BufferAttribute;
  pines: THREE.InstancedMesh; rocks: THREE.InstancedMesh; poles: THREE.InstancedMesh; shades: THREE.InstancedMesh;
  cabin: THREE.Group;
  holder: THREE.Group;
  /** At Low quality, and in full. */
  some: Stand;
  whole: Stand;
}

/** A pine heavy with snow: tiers of drooping boughs, snow along the tops of them and dark green between. */
function pineShape(): THREE.BufferGeometry {
  const rand = makeRng(17);
  const places: number[] = [];
  const colors: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  type Corner = { x: number; y: number; z: number; snow: number; up: number };
  const point = (c: Corner, leaf: boolean) => {
    const flat = Math.hypot(c.x, c.z) || 1;
    const n = Math.hypot(1, c.up);
    places.push(c.x, c.y, c.z);
    normals.push(c.x / flat / n, c.up / n, c.z / flat / n);
    uvs.push(Math.atan2(c.z, c.x) * 0.9, c.y * 0.45);
    const base = leaf ? [0.026, 0.062, 0.05] : [0.09, 0.06, 0.042];
    colors.push(base[0] + (0.72 - base[0]) * c.snow, base[1] + (0.8 - base[1]) * c.snow, base[2] + (0.92 - base[2]) * c.snow);
  };
  const face = (leaf: boolean, ...corners: Corner[]) => { for (const c of corners) point(c, leaf); };
  const round = (i: number, sides: number, r: number, y: number, snow: number, up: number): Corner => ({ x: Math.cos((i / sides) * Math.PI * 2) * r, y, z: Math.sin((i / sides) * Math.PI * 2) * r, snow, up });
  for (let i = 0; i < 6; i += 1) {
    const [a, b, c, d] = [round(i, 6, 0.24, -0.6, 0, 0.1), round(i + 1, 6, 0.24, -0.6, 0, 0.1), round(i + 1, 6, 0.13, 1.9, 0, 0.1), round(i, 6, 0.13, 1.9, 0, 0.1)];
    face(false, a, c, b, a, d, c);
  }
  const tiers = 7;
  const spokes = 16;
  for (let t = 0; t < tiers; t += 1) {
    const wide = 1.95 * Math.pow(1 - t / (tiers + 0.7), 0.9);
    const foot = 1.05 + t * 0.82;
    const tall = 1.5 - t * 0.05;
    const turn = t * 0.41;
    const inner: Corner[] = [];
    const outer: Corner[] = [];
    for (let i = 0; i < spokes; i += 1) {
      const bough = i % 2 === 0;
      const long = wide * (bough ? 0.94 + rand() * 0.2 : 0.62 + rand() * 0.1);
      inner.push(round(i + turn, spokes, wide * 0.46, foot + tall * (bough ? 0.5 : 0.4), bough ? 0.65 + rand() * 0.3 : 0.1 + rand() * 0.2, 1.1));
      // The boughs hang under their load, and the ends stay green.
      outer.push(round(i + turn, spokes, long, foot - (bough ? 0.3 * wide * (0.7 + rand() * 0.6) : -0.12), bough ? 0.12 + rand() * 0.4 : 0, bough ? 0.7 : 0.25));
    }
    const tip: Corner = { x: 0.001, y: foot + tall, z: 0, snow: t === tiers - 1 ? 1 : 0.35, up: 2 };
    for (let i = 0; i < spokes; i += 1) {
      const j = (i + 1) % spokes;
      face(true, tip, inner[j], inner[i], inner[i], inner[j], outer[j], inner[i], outer[j], outer[i]);
    }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(places, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  out.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return out;
}

/** A trapper's cabin by the line, somebody home. */
function cabinShape(m: Materials, pane: THREE.Material): THREE.Group {
  const cabin = new THREE.Group();
  const w = new Welder();
  w.box(m.rock, 5.4, 2.2, 4.4, 0, -0.9, 0, 2);
  for (let i = 0; i < 7; i += 1) {
    const y = 0.42 + i * 0.36;
    for (const s of [-1, 1]) w.bar(m.wood, 0.2, -2.75, y, s * 2, 2.75, y, s * 2, 7).bar(m.wood, 0.2, s * 2.5, y + 0.18, -2.25, s * 2.5, y + 0.18, 2.25, 7);
  }
  w.box(m.darkWood, 4.8, 2.5, 3.9, 0, 1.5, 0, 1.2);
  for (const s of [-1, 1]) {
    w.box(m.darkWood, 6.2, 0.12, 3, 0, 3.55, s * 1.22, 1.5, s * 0.62);
    w.box(m.snow, 6.3, 0.3, 3, 0, 3.75, s * 1.22, 4, s * 0.62);
    for (const x of [-1.4, 1.4]) w.box(pane, 0.95, 1.05, 0.08, x, 1.75, s * 2.18, 1);
    w.box(pane, 0.08, 0.95, 0.9, s * 2.72, 1.75, 0, 1);
  }
  w.box(m.darkWood, 0.95, 1.8, 0.1, 0, 1.15, 2.2, 1).box(m.rock, 0.8, 2.6, 0.8, 1.6, 4.3, 0.5, 1).box(m.snow, 0.9, 0.16, 0.9, 1.6, 5.65, 0.5, 2);
  w.weld(cabin, false);
  return cabin;
}

export function buildTerrain(kit: Kit, m: Materials): Terrain {
  const group = new THREE.Group();
  const glow = glowTexture(kit);
  const land = m.snow.clone();
  land.vertexColors = true;
  const pineMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, map: m.snow.map, bumpMap: m.snow.bumpMap, bumpScale: 2.4, side: THREE.DoubleSide });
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
  // Two wires, hung from pole to pole.
  const strung = new Welder();
  for (const off of [-0.75, 0.75]) for (let span = 0; span < 2; span += 1) for (let k = 0; k < 8; k += 1) {
    const sag = (t: number) => 6.3 - 4 * t * (1 - t) * 0.9;
    strung.bar(m.iron, 0.018, -9.2 + off, sag(k / 8) - 0.95, -(span + k / 8) * 45, -9.2 + off, sag((k + 1) / 8) - 0.95, -(span + (k + 1) / 8) * 45, 3);
  }
  const wires = strung.one();
  const paneMaterial = new THREE.MeshStandardMaterial({ map: paneTexture(kit), color: 0x6a4a2a, emissive: 0xffffff, emissiveMap: paneTexture(kit), emissiveIntensity: 1.15, roughness: 0.25 });
  const cabinModel = cabinShape(m, paneMaterial);
  // Shadows of what stands outside the reach of the moon's shadow map: a soft streak laid down the slope, away from the moon.
  const shadeShape = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.34);
  const shadeTurn = Math.atan2(-MOON.x, -MOON.z);
  const shadeRun = Math.hypot(MOON.x, MOON.z) / MOON.y;
  // Built at its fullest, and drawn in part at Low quality, so the setting works at once whenever it changes.
  let few = kit.quality === 'low';
  let ahead = few ? AHEAD.low : AHEAD.full;
  const stripsIn = (reach: number): number => Math.ceil((reach + BEHIND) / STRIP) + 1;
  const count = stripsIn(AHEAD.full);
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
    const pines = new THREE.InstancedMesh(pine, pineMaterial, PINES.full);
    const rocks = new THREE.InstancedMesh(rockShape, m.rock, 12);
    const poles = new THREE.InstancedMesh(pole, m.darkWood, 2);
    for (const set of [pines, rocks, poles]) { set.frustumCulled = false; holder.add(set); }
    poles.castShadow = true;
    const shades = new THREE.InstancedMesh(shadeShape, m.shade, PINES.full + 14);
    shades.frustumCulled = false;
    shades.renderOrder = 1;
    const cabin = cabinModel.clone();
    holder.add(shades, cabin);
    const wire = new THREE.Mesh(wires, m.iron);
    wire.frustumCulled = false;
    holder.add(mesh, wire);
    group.add(holder);
    strips.push({ index: -9999, some: { pines: 0, shades: 0 }, whole: { pines: 0, shades: 0 }, mesh, place, tint, face, uv, pines, rocks, poles, shades, cabin, holder });
  }

  const dummy = new THREE.Object3D();
  const flat = new THREE.Object3D();
  flat.rotation.order = 'YXZ';
  const normal = new THREE.Vector3();
  const thin = (strip: Strip) => {
    const drawn = few ? strip.some : strip.whole;
    strip.pines.count = drawn.pines;
    strip.shades.count = drawn.shades;
  };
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
    let shaded = 0;
    /** Height of the snow as it is drawn: between the points of the strip, not the finer shape they are taken from. */
    const lie = (x: number, d: number): number => {
      let c = 0;
      while (c < cols - 2 && XS[c + 1] < x) c += 1;
      const across = Math.min(1, Math.max(0, (x - XS[c]) / (XS[c + 1] - XS[c])));
      const v = Math.min(ALONG - 0.001, Math.max(0, ((d - d0) / STRIP) * ALONG));
      const r = Math.floor(v);
      const near = place.getY(r * cols + c) * (1 - across) + place.getY(r * cols + c + 1) * across;
      const far = place.getY((r + 1) * cols + c) * (1 - across) + place.getY((r + 1) * cols + c + 1) * across;
      return near + (far - near) * (v - r);
    };
    /** Lays the shadow of something `tall` and `wide` standing at a place. */
    const shadow = (x: number, d: number, tall: number, wide: number) => {
      const long = tall * shadeRun;
      const drop = lie(x + Math.sin(shadeTurn) * long * 0.7, d - Math.cos(shadeTurn) * long * 0.7) - lie(x, d);
      flat.position.set(x, lie(x, d) + 0.16, -(d - d0));
      flat.rotation.set(-Math.atan2(drop, long * 0.7), shadeTurn, 0);
      flat.scale.set(wide, 1, long);
      flat.updateMatrix();
      strip.shades.setMatrixAt(shaded, flat.matrix);
      shaded += 1;
    };
    // Now and then a cabin with a light in it, back from the line.
    const at = d0 + 20 + rand() * 50;
    const cabinX = (rand() < 0.5 ? -1 : 1) * (21 + rand() * 13);
    const home = n > 1 && rand() < 0.42 && at < STATION - 320 && chasm(at - 30, cabinX) + chasm(at + 30, cabinX) < 0.01;
    strip.cabin.visible = home;
    if (home) {
      strip.cabin.position.set(cabinX, lie(cabinX, at) + 0.25, -(at - d0));
      strip.cabin.rotation.y = (rand() - 0.5) * 0.9 + (cabinX > 0 ? Math.PI / 2 : -Math.PI / 2);
      shadow(cabinX, at, 4.4, 9);
    }
    let standing = 0;
    // Shadows of the pines are laid last, in the order the pines stand: the first of both are the ones Low quality draws.
    const boughs: Array<[number, number, number, number]> = [];
    for (let i = 0; i < PINES.full; i += 1) {
      if (i === PINES.low) strip.some.pines = standing;
      const side = rand() < 0.5 ? -1 : 1;
      const far = 14.5 + Math.pow(rand(), 1.4) * 104;
      const d = d0 + rand() * STRIP;
      const x = side * far;
      const wood = noise2(x * 0.02 + 70, d * 0.014 + 3);
      const open = chasm(d, x) > 0.02 || wood < 0.4 || (d > STATION - 180 && far < 46);
      const size = 0.75 + rand() * 1.15;
      const [tiltX, spin, tiltZ, tall] = [(rand() - 0.5) * 0.09, rand() * 6, (rand() - 0.5) * 0.09, 0.9 + rand() * 0.4];
      if (open || (home && Math.abs(x - cabinX) < 7 && Math.abs(d - at) < 7)) continue;
      dummy.position.set(x, lie(x, d) - 0.1, -(d - d0));
      dummy.rotation.set(tiltX, spin, tiltZ);
      dummy.scale.set(size, size * tall, size);
      dummy.updateMatrix();
      strip.pines.setMatrixAt(standing, dummy.matrix);
      standing += 1;
      boughs.push([x, d, size * tall * 5.6, size * 4.4]);
    }
    strip.whole.pines = standing;
    for (let i = 0; i < 12; i += 1) {
      const x = (rand() < 0.5 ? -1 : 1) * (10 + rand() * 40);
      const d = d0 + rand() * STRIP;
      const size = d > STATION - 180 && Math.abs(x) < 24 ? 0 : 0.5 + rand() * rand() * 3;
      dummy.position.set(x, lie(x, d), -(d - d0));
      dummy.rotation.set(rand() * 3, rand() * 6, 0);
      dummy.scale.setScalar(size);
      dummy.updateMatrix();
      strip.rocks.setMatrixAt(i, dummy.matrix);
      if (size > 0) shadow(x, d, size * 1.3, size * 3.2);
    }
    strip.some.shades = shaded + strip.some.pines;
    for (const [x, d, tall, wide] of boughs) shadow(x, d, tall, wide);
    strip.whole.shades = shaded;
    thin(strip);
    for (let i = 0; i < 2; i += 1) {
      dummy.position.set(-9.2, -0.95, -i * 45);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(chasm(d0 + i * 45, -9.2) > 0.3 ? 0 : 1);
      dummy.updateMatrix();
      strip.poles.setMatrixAt(i, dummy.matrix);
    }
    strip.shades.instanceMatrix.needsUpdate = true;
    strip.pines.instanceMatrix.needsUpdate = true;
    strip.rocks.instanceMatrix.needsUpdate = true;
    strip.poles.instanceMatrix.needsUpdate = true;
  };

  // ---- the track: rails that never move, sleepers that do --------------------
  const track = new Welder();
  // Worn smooth: relief on something this thin and this long only shows as glitter through the train.
  const railSteel = m.steel.clone();
  railSteel.bumpMap = null;
  for (const x of [-0.75, 0.75]) track.beam(railSteel, 0.07, 0.13, x, 0.08, -AHEAD.full, BEHIND, 4);
  for (const rail of track.weld(group)) rail.castShadow = false;
  const gap = 0.9;
  const sleepers = new THREE.InstancedMesh(new Welder().box(m.darkWood, 2.6, 0.12, 0.26, 0, 0, 0).one(), m.darkWood, SLEEPERS.full);
  sleepers.receiveShadow = true;
  sleepers.frustumCulled = false;
  // The nearest come first, so the first so many are the ones to keep at Low quality.
  const nearest = Array.from({ length: SLEEPERS.full }, (_, i) => i - SLEEPERS.full * 0.72).sort((a, b) => Math.abs(a + 29) - Math.abs(b + 29));
  for (let i = 0; i < SLEEPERS.full; i += 1) {
    dummy.position.set(0, -0.02, nearest[i] * gap);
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
    b.beam(m.red, 0.35, 0.5, side * 2.5, -0.35, -L, 0, 3);
    b.beam(m.red, 0.18, 0.18, side * 2.75, 1.15, -L, 0, 3);
    b.beam(m.red, 0.3, 0.4, side * 2.2, -5.2, -L, 0, 3);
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
  for (let i = 0; i < 9; i += 1) p.add(paneMaterial, new THREE.PlaneGeometry(1.5, 1.9).rotateY(-Math.PI / 2), 9.95, 2.9, 23.5 + i * 3.6).box(m.darkWood, 0.1, 0.12, 1.8, 9.92, 1.88, 23.5 + i * 3.6);
  const dial = clockTexture(kit);
  const clock = new THREE.MeshStandardMaterial({ map: dial, emissive: 0xffe4ae, emissiveMap: dial, emissiveIntensity: 1.1, roughness: 0.4 });
  p.add(clock, new THREE.CircleGeometry(1.3, 28).rotateY(-Math.PI / 2), 10.24, 7.4, 16);
  p.add(m.brass, new THREE.TorusGeometry(1.32, 0.1, 8, 32).rotateY(Math.PI / 2), 10.2, 7.4, 16);
  p.box(m.iron, 0.06, 1, 0.1, 10.16, 7.8, 16).box(m.iron, 0.06, 0.1, 0.75, 10.16, 7.4, 16.3);
  const bulb = new THREE.MeshStandardMaterial({ color: 0x40280c, emissive: 0xffc070, emissiveIntensity: 5 });
  const posts = [2, 20, 40, 60, 80, 100, 120];
  for (const z of posts) {
    p.bar(m.iron, 0.07, 3.6, 1, z, 3.6, 4.6, z, 8).bar(m.iron, 0.045, 3.6, 4.5, z, 3.0, 4.75, z, 6);
    p.add(bulb, new THREE.SphereGeometry(0.17, 14, 10), 2.95, 4.55, z).add(m.iron, new THREE.ConeGeometry(0.33, 0.22, 14), 2.95, 4.8, z);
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
  const crowd = buildCrowd(m);
  station.add(crowd.group);
  station.visible = false;
  group.add(station);

  let shownAt = 0;
  const lay = (s: number) => {
    const first = Math.floor((s - BEHIND) / STRIP);
    const drawn = stripsIn(ahead);
    for (let k = 0; k < count; k += 1) {
      const n = first + k;
      const strip = strips[((n % count) + count) % count];
      strip.holder.visible = k < drawn;
      if (k >= drawn) continue;
      if (strip.index !== n) fill(strip, n);
      strip.holder.position.z = s - n * STRIP;
    }
  };
  sleepers.count = few ? SLEEPERS.low : SLEEPERS.full;

  const terrain: Terrain = {
    group,
    gorge: 0,
    detail(low) {
      few = low;
      ahead = low ? AHEAD.low : AHEAD.full;
      sleepers.count = low ? SLEEPERS.low : SLEEPERS.full;
      for (const strip of strips) thin(strip);
      lay(shownAt);
    },
    setBeams(list) { beams = list; },
    update(s, time) {
      shownAt = s;
      lay(s);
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
      if (station.visible) crowd.update(time, s >= STATION - 40);
      lampRed.emissiveIntensity = 3.5 + Math.sin(time * 8) * 2;
    },
  };
  return terrain;
}
