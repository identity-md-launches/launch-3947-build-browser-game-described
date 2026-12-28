// How the things made of frost look and move: the rime wolves, Old Rime with his crown of ice, and the
// owls. Built from simple shapes, one material each, so a blow can light one of them up on its own.
// Where they are and what they are doing comes from pack.ts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Welder } from './build';
import type { Materials } from './materials';
import { makeRng } from './noise';
import type { Owl, Wolf } from './pack';
import { PACK } from './pack';
import type { Particles } from './particles';
import type { Sim } from './sim';
import { ground } from './terrain';
import { glowTexture } from './textures';

export interface Beasts {
  group: THREE.Group;
  /** `eye` is where the view is from: a creature right in front of it is drawn thin, to see past. */
  update(dt: number, time: number, sim: Sim, eye: THREE.Vector3): void;
  /** Draws every creature at a place in view, too small to see, so that its surfaces are ready before it is needed. */
  warm(at: THREE.Vector3): void;
}

interface WolfView {
  root: THREE.Group; body: THREE.Group; head: THREE.Group; tail: THREE.Group;
  legs: Array<{ top: THREE.Group; low: THREE.Group; front: boolean; left: boolean }>;
  coat: THREE.MeshStandardMaterial;
  shine: THREE.Sprite;
  stride: number;
  spin: number;
}
interface OwlView { root: THREE.Group; wings: THREE.Group[]; coat: THREE.MeshStandardMaterial; ember: THREE.Sprite; shine: THREE.Sprite; spin: number }

const part = (parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group => {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
};

export function buildBeasts(kit: Kit, m: Materials, smoke: Particles, glowing: Particles): Beasts {
  const group = new THREE.Group();
  const glow = glowTexture(kit);
  const eyes = new THREE.MeshStandardMaterial({ color: 0x0c2230, emissive: 0x8fe8ff, emissiveIntensity: 6, roughness: 0.3 });
  const frost = (color: number, inner: number): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ map: m.snow.map, bumpMap: m.rock.bumpMap, bumpScale: 2.2, color, roughness: 0.3, metalness: 0.12, emissive: inner, emissiveIntensity: 1, flatShading: true, transparent: true });
  const sprite = (color: number, size: number, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Sprite => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 }));
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    parent.add(s);
    return s;
  };

  const makeWolf = (old: boolean): WolfView => {
    const coat = frost(old ? 0x7fb2dc : 0x426f9e, old ? 0x1c4a78 : 0x0e3052);
    const rand = makeRng(old ? 77 : 12);
    const root = new THREE.Group();
    root.scale.setScalar(old ? 1.55 : 1.08);
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2).rotateX(-Math.PI / 2), m.shade);
    patch.position.y = 0.03;
    patch.renderOrder = 1;
    root.add(patch);
    const body = part(root, 0, 0.62, 0);
    const b = new Welder();
    b.add(coat, new THREE.SphereGeometry(0.24, 12, 9), 0, 0.03, 0.3, 0, 0, 0, 0.86, 1.05, 1.25);
    b.add(coat, new THREE.CapsuleGeometry(0.17, 0.42, 4, 10).rotateX(Math.PI / 2), 0, 0.03, -0.08);
    b.add(coat, new THREE.SphereGeometry(0.19, 12, 8), 0, 0.02, -0.42, 0, 0, 0, 0.9, 1, 1.15);
    b.add(coat, new THREE.CapsuleGeometry(0.13, 0.22, 4, 10), 0, 0.2, 0.52, 0.85);
    // A ruff and a mane of ice down the spine.
    const spike = new THREE.ConeGeometry(0.045, 0.3, 4);
    for (let i = 0; i < 16; i += 1) {
      const a = -1.9 + (i / 15) * 3.8;
      b.add(coat, spike, Math.sin(a) * 0.19, 0.17 + Math.cos(a) * 0.17, 0.4 - rand() * 0.08, -0.95, 0, -a * 0.7, 1, 0.8 + rand() * 0.7, 1);
    }
    for (let i = 0; i < 11; i += 1) b.add(coat, spike, (rand() - 0.5) * 0.1, 0.24, 0.28 - i * 0.078, -0.75, 0, (rand() - 0.5) * 0.6, 0.9, 0.55 + rand() * 0.6, 0.9);
    b.weld(body);
    const head = part(body, 0, 0.36, 0.66);
    const h = new Welder();
    h.add(coat, new THREE.SphereGeometry(0.145, 12, 9), 0, 0, 0, 0, 0, 0, 0.95, 0.9, 1.1);
    h.add(coat, new THREE.CylinderGeometry(0.05, 0.095, 0.26, 7).rotateX(Math.PI / 2), 0, -0.03, 0.2);
    h.add(coat, new THREE.CylinderGeometry(0.03, 0.055, 0.2, 6).rotateX(Math.PI / 2), 0, -0.1, 0.16, 0.22);
    for (const s of [-1, 1]) {
      h.add(coat, new THREE.ConeGeometry(0.055, 0.2, 4), s * 0.085, 0.16, -0.03, -0.12, 0, -s * 0.18);
      h.add(eyes, new THREE.SphereGeometry(0.024, 8, 6), s * 0.068, 0.035, 0.125);
      h.add(eyes, new THREE.ConeGeometry(0.011, 0.06, 4).rotateX(Math.PI), s * 0.032, -0.085, 0.29);
    }
    if (old) for (let i = 0; i < 9; i += 1) { const a = -1.3 + (i / 8) * 2.6; h.add(coat, new THREE.ConeGeometry(0.03, 0.42, 5), Math.sin(a) * 0.13, 0.13 + Math.cos(a) * 0.12, -0.05, -0.35, 0, -a * 0.8, 1, 0.7 + (i % 2) * 0.5, 1); }
    h.weld(head);
    const shine = sprite(0x6fdcff, 0.75, head, 0, 0.03, 0.2);
    const tail = part(body, 0, 0.08, -0.6);
    const t = new Welder();
    t.add(coat, new THREE.ConeGeometry(0.085, 0.4, 7).rotateX(-Math.PI / 2), 0, 0, -0.27).add(coat, new THREE.ConeGeometry(0.09, 0.2, 7).rotateX(Math.PI / 2), 0, 0, 0.02);
    t.weld(tail);
    const legs: WolfView['legs'] = [];
    for (const front of [true, false]) for (const left of [true, false]) {
      const top = part(body, (left ? -1 : 1) * 0.13, -0.04, front ? 0.34 : -0.42);
      new Welder().add(coat, new THREE.CapsuleGeometry(front ? 0.06 : 0.08, 0.2, 3, 7), 0, -0.13, 0).weld(top);
      const low = part(top, 0, -0.28, 0);
      new Welder().add(coat, new THREE.CapsuleGeometry(0.042, 0.2, 3, 6), 0, -0.13, 0).add(coat, new THREE.SphereGeometry(0.06, 7, 5), 0, -0.27, 0.03, 0, 0, 0, 1, 0.6, 1.3).weld(low);
      legs.push({ top, low, front, left });
    }
    root.visible = false;
    group.add(root);
    return { root, body, head, tail, legs, coat, shine, stride: rand() * 6, spin: 0 };
  };

  const makeOwl = (): OwlView => {
    const coat = frost(0xe4f2ff, 0x3b678c);
    const root = new THREE.Group();
    root.scale.setScalar(1.35);
    const b = new Welder();
    b.add(coat, new THREE.SphereGeometry(0.17, 12, 9), 0, 0, 0, 0, 0, 0, 0.95, 0.9, 1.5);
    b.add(coat, new THREE.SphereGeometry(0.14, 12, 9), 0, 0.06, 0.25);
    b.add(coat, new THREE.CircleGeometry(0.12, 12), -0.05, 0.07, 0.385, 0, -0.25).add(coat, new THREE.CircleGeometry(0.12, 12), 0.05, 0.07, 0.385, 0, 0.25);
    b.add(eyes, new THREE.SphereGeometry(0.035, 8, 6), -0.055, 0.085, 0.385).add(eyes, new THREE.SphereGeometry(0.035, 8, 6), 0.055, 0.085, 0.385);
    b.add(m.steel, new THREE.ConeGeometry(0.02, 0.07, 5).rotateX(2.4), 0, 0.03, 0.4);
    for (let i = 0; i < 5; i += 1) b.add(coat, new THREE.BoxGeometry(0.06, 0.012, 0.3), (i - 2) * 0.05, 0, -0.36, 0, (i - 2) * 0.13);
    for (const s of [-1, 1]) b.add(m.steel, new THREE.ConeGeometry(0.02, 0.12, 5).rotateX(Math.PI - 0.5), s * 0.07, -0.17, 0.08);
    b.weld(root);
    const wings = [-1, 1].map((s) => {
      const wing = part(root, s * 0.1, 0.05, 0.05);
      const w = new Welder();
      w.add(coat, new THREE.CapsuleGeometry(0.035, 0.62, 3, 6).rotateZ(Math.PI / 2), s * 0.36, 0, 0.06);
      for (let i = 0; i < 9; i += 1) { const reach = 0.12 + i * 0.075; w.add(coat, new THREE.BoxGeometry(0.095, 0.012, 0.3 + Math.sin((i / 8) * 2.4) * 0.12), s * reach, 0, -0.12, 0, -s * i * 0.07); }
      w.weld(wing);
      return wing;
    });
    const ember = sprite(0xffa040, 0.7, root, 0, -0.22, 0.1);
    const shine = sprite(0x9fe8ff, 0.9, root, 0, 0.08, 0.42);
    root.visible = false;
    group.add(root);
    return { root, wings, coat, ember, shine, spin: 0 };
  };

  const wolves = Array.from({ length: PACK.most }, () => makeWolf(false));
  const oldOne = makeWolf(true);
  const owls = [0, 1, 2, 3].map(() => makeOwl());
  const puff = (x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, alpha: number) =>
    smoke.emit({ x, y, z, vx, vy, vz, life: 0.7, size, grow: 0.9, r: 0.62, g: 0.76, b: 0.95, alpha });

  const poseWolf = (v: WolfView, wolf: Wolf, dt: number, time: number, sim: Sim) => {
    v.root.visible = true;
    const onSnow = wolf.state === 'chase';
    v.root.position.set(wolf.x, onSnow ? ground(wolf.x, sim.s - wolf.z) + 0.05 : wolf.y, wolf.z);
    v.root.rotation.set(0, wolf.facing, 0);
    const moving = onSnow ? 1 : wolf.state === 'prowl' ? Math.min(1, Math.abs(wolf.vz) / 4) : 0;
    v.stride += dt * (onSnow ? 17 : 4 + moving * 11);
    const s = v.stride;
    let low = 0;
    let pitch = Math.sin(s) * 0.12 * moving;
    let headDown = -pitch * 0.8;
    let reach = 0;
    let tail = 0.5 - moving * 0.4;
    if (wolf.state === 'smother') { low = 0.2; pitch = 0.18; headDown = 0.35 + Math.sin(time * 14) * 0.14; tail = -0.4; }
    if (wolf.state === 'crouch') { low = 0.24; pitch = 0.16 + Math.sin(time * 46) * 0.012; headDown = -0.2; tail = -0.9; }
    if (wolf.state === 'spring' || wolf.state === 'leap') { reach = 1; pitch = wolf.state === 'leap' ? -0.35 + Math.min(1, wolf.t / PACK.leap) * 0.6 : -0.12; }
    if (wolf.state === 'recover') { headDown = Math.sin(time * 22) * 0.3; low = 0.08; }
    v.body.position.y = 0.62 - low + Math.abs(Math.cos(s)) * 0.07 * moving;
    v.body.rotation.x = pitch;
    v.head.rotation.x = headDown;
    v.head.rotation.y = wolf.state === 'recover' ? Math.sin(time * 26) * 0.35 : 0;
    v.tail.rotation.x = tail + Math.sin(time * 7) * 0.1;
    for (const leg of v.legs) {
      const phase = s + (leg.front ? 0 : 2.5) + (leg.left ? 0.55 : 0);
      const swing = Math.sin(phase) * 0.95 * moving;
      leg.top.rotation.x = swing + reach * (leg.front ? -1.25 : 1.1) - low * (leg.front ? 2.6 : -1.9) - pitch;
      leg.low.rotation.x = (leg.front ? -1 : 1) * Math.max(0, Math.cos(phase)) * 0.9 * moving + low * (leg.front ? 4.4 : -4.2) - reach * (leg.front ? -0.25 : 0.3);
    }
    if (wolf.state === 'flung') { v.spin += dt * 9; v.root.rotation.set(v.spin, wolf.facing, v.spin * 0.7); } else v.spin = 0;
    v.coat.emissiveIntensity = 0.85 + wolf.struck * 7 + (wolf.state === 'crouch' ? 0.35 + Math.sin(time * 30) * 0.35 : 0);
    v.shine.material.opacity = wolf.state === 'crouch' ? 0.75 : 0.45;
    v.shine.scale.setScalar(wolf.state === 'crouch' ? 0.95 : 0.7);
    // Snow off the paws, and cold breath.
    if (onSnow && Math.random() < dt * 26) puff(wolf.x, v.root.position.y + 0.15, wolf.z + 0.4, (Math.random() - 0.5) * 2, 1.4, sim.speed * 0.6, 0.5, 0.35);
    else if (wolf.state === 'smother' && Math.random() < dt * 34) puff(wolf.x + Math.sin(wolf.facing) * 0.8 + (Math.random() - 0.5) * 0.4, wolf.y + 0.6 + Math.random() * 0.6, wolf.z + Math.cos(wolf.facing) * 0.8, (Math.random() - 0.5) * 1.4, 0.3, 1.2, 0.35, 0.6);
    else if (!onSnow && Math.random() < dt * (wolf.old ? 22 : 7)) puff(wolf.x + (Math.random() - 0.5) * 0.4, wolf.y + 0.5 + Math.random() * 0.5, wolf.z, 0, 0.3, 3, 0.35, 0.3);
  };

  const poseOwl = (v: OwlView, owl: Owl, dt: number, time: number) => {
    v.root.visible = true;
    v.root.position.set(owl.x, owl.y, owl.z);
    if (owl.state === 'flung') { v.spin += dt * 11; v.root.rotation.set(v.spin, v.spin * 0.6, v.spin * 0.3); } else {
      v.spin = 0;
      const flat = Math.hypot(owl.vx, owl.vz);
      v.root.rotation.set(flat > 0.5 ? -Math.atan2(owl.vy, flat) * 0.7 : 0, Math.atan2(owl.vx, owl.vz), 0, 'YXZ');
      if (owl.state === 'glide') v.root.rotation.y = Math.atan2(-owl.side * 0.3, -owl.from);
    }
    const flap = owl.state === 'dive' ? 0.55 + Math.sin(time * 9) * 0.06 : Math.sin(time * 11 + owl.id) * 0.65;
    v.wings.forEach((wing, i) => { const s = i === 0 ? -1 : 1; wing.rotation.z = s * flap; wing.rotation.y = owl.state === 'dive' ? s * 0.55 : 0; });
    v.ember.visible = owl.carries;
    v.coat.emissiveIntensity = owl.state === 'flung' ? 5 : 1;
    v.shine.material.opacity = owl.state === 'dive' ? 0.95 : 0.45;
    v.shine.scale.setScalar(owl.state === 'dive' ? 1.3 : 0.8);
    if (owl.state === 'dive' && Math.random() < dt * 40) puff(owl.x, owl.y, owl.z, 0, 0, 0, 0.3, 0.4);
    if (owl.carries && Math.random() < dt * 40) glowing.emit({ x: owl.x, y: owl.y - 0.25, z: owl.z, vx: 0, vy: 0.4, vz: 2, life: 0.6, size: 0.1, r: 2.6, g: 1.1, b: 0.3 });
  };

  const all = [...wolves, oldOne, ...owls].map((v) => ({ root: v.root, size: v.root.scale.x }));
  let shrunk = false;

  return {
    group,
    warm(at) {
      shrunk = true;
      for (const { root } of all) { root.visible = true; root.position.copy(at); root.scale.setScalar(0.001); }
    },
    update(dt, time, sim, eye) {
      if (shrunk) { shrunk = false; for (const { root, size } of all) root.scale.setScalar(size); }
      for (const v of wolves) v.root.visible = false;
      for (const v of owls) v.root.visible = false;
      oldOne.root.visible = false;
      let next = 0;
      for (const wolf of sim.pack.wolves) {
        const v = wolf.old ? oldOne : next < wolves.length ? wolves[next] : null;
        if (!wolf.old) next += 1;
        if (!v) continue;
        poseWolf(v, wolf, dt, time, sim);
        const near = v.root.position.distanceTo(eye);
        v.coat.opacity = Math.max(0.3, Math.min(1, (near - (wolf.old ? 2.8 : 1.5)) / 1.8));
      }
      sim.pack.owls.forEach((owl, i) => { if (i < owls.length) poseOwl(owls[i], owl, dt, time); });
    },
  };
}
