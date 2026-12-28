// The engineer: a stocky figure in a heavy coat and cap, with a scarf in the wind, a hand lantern
// at the belt and a shovel. Built from simple rounded shapes and moved entirely in code.
import * as THREE from 'three';
import { Welder } from './build';
import type { Materials } from './materials';

export interface Pose {
  time: number;
  /** 0 standing, 1 running flat out. */
  speed: number;
  grounded: boolean;
  climb: number;
  ducked: boolean;
  falling: boolean;
  stunned: boolean;
  working: 'none' | 'lamp' | 'lever' | 'fire';
  /** 0 to 1 through one swing of the shovel, or 0. */
  swing: number;
  inCab: boolean;
  /** 0 to 1 through one blow of the shovel on the roofs, or 0. */
  blow: number;
  /** 1 as the lantern is thrown open, falling to 0. */
  flash: number;
  /** How far the flash brightens the flame: none for a player who asked for less motion. */
  glare: number;
  /** Fire in the lantern, 0 to 1. */
  fire: number;
  /** Wind across the player, -1 to 1 in the scene's x, and the train's own wind. */
  gust: number;
  facing: number;
}

export interface Engineer {
  group: THREE.Group;
  lantern: THREE.Object3D;
  update(dt: number, pose: Pose): void;
}

export function buildEngineer(m: Materials): Engineer {
  const cloth = (color: number, roughness = 0.92) => new THREE.MeshStandardMaterial({ map: m.cloth.map, bumpMap: m.cloth.bump, bumpScale: 1.5, color, roughness });
  const coat = cloth(0x2f4a78);
  const trousers = cloth(0x3a3530);
  const leather = cloth(0x4a2c1a, 0.55);
  const wool = cloth(0xc23b22);
  const skin = cloth(0xd89a72, 0.7);
  const hair = cloth(0x8b8378);
  for (const c of [coat, wool, skin]) { c.emissive.copy(c.color); c.emissiveIntensity = 0.06; }

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const part = (parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };

  const hips = part(body, 0, 0.82, 0);
  const torso = part(hips, 0, 0, 0);
  const t = new Welder();
  t.add(coat, new THREE.CapsuleGeometry(0.235, 0.3, 6, 16), 0, 0.33, 0, 0, 0, 0, 1.08, 1, 0.82);
  t.add(coat, new THREE.CylinderGeometry(0.245, 0.36, 0.42, 18, 1, false), 0, -0.03, 0, 0, 0, 0, 1, 1, 0.85);
  t.add(leather, new THREE.TorusGeometry(0.25, 0.035, 8, 24).rotateX(Math.PI / 2), 0, 0.16, 0, 0, 0, 0, 1.04, 1.3, 0.86);
  t.add(m.brass, new THREE.BoxGeometry(0.09, 0.07, 0.03), 0, 0.16, 0.225);
  for (let i = 0; i < 3; i += 1) for (const s of [-1, 1]) t.add(m.brass, new THREE.SphereGeometry(0.02, 8, 6), s * 0.075, 0.27 + i * 0.1, 0.19);
  t.add(coat, new THREE.TorusGeometry(0.14, 0.06, 8, 18).rotateX(Math.PI / 2), 0, 0.59, 0);
  t.add(wool, new THREE.TorusGeometry(0.135, 0.055, 8, 18).rotateX(Math.PI / 2), 0, 0.63, 0, 0.15);
  t.weld(torso);
  const head = part(torso, 0, 0.74, 0.01);
  const h = new Welder();
  h.add(skin, new THREE.SphereGeometry(0.15, 20, 14), 0, 0.03, 0, 0, 0, 0, 0.95, 1.08, 1);
  h.add(skin, new THREE.SphereGeometry(0.035, 10, 8), 0, 0.02, 0.15);
  h.add(hair, new THREE.SphereGeometry(0.13, 14, 10), 0, -0.055, 0.055, 0, 0, 0, 0.95, 0.75, 0.9);
  h.add(hair, new THREE.SphereGeometry(0.152, 16, 10), 0, 0.035, -0.02, 0, 0, 0, 1, 1, 1);
  h.add(coat, new THREE.CylinderGeometry(0.185, 0.16, 0.1, 20), 0, 0.17, -0.01);
  h.add(leather, new THREE.CylinderGeometry(0.163, 0.163, 0.045, 20), 0, 0.115, 0);
  h.add(leather, new THREE.CylinderGeometry(0.16, 0.16, 0.02, 20, 1, false, -1.1, 2.2), 0, 0.1, 0.055, 0.18, 0, 0, 1, 1, 1.25);
  for (const s of [-1, 1]) {
    h.add(m.brass, new THREE.TorusGeometry(0.045, 0.013, 8, 16), s * 0.055, 0.17, 0.165);
    h.add(m.steel, new THREE.CircleGeometry(0.043, 14), s * 0.055, 0.17, 0.167);
  }
  h.weld(head);

  const limb = (parent: THREE.Object3D, x: number, y: number, upper: THREE.Material, lower: THREE.Material, end: THREE.Material, r: number, len: number, foot: boolean) => {
    const top = part(parent, x, y, 0);
    new Welder().add(upper, new THREE.CapsuleGeometry(r, len - r, 4, 12), 0, -len / 2, 0).weld(top);
    const mid = part(top, 0, -len, 0);
    const lowerW = new Welder().add(lower, new THREE.CapsuleGeometry(r * 0.88, len - r, 4, 12), 0, -len / 2, 0);
    if (foot) lowerW.add(end, new THREE.CapsuleGeometry(0.075, 0.13, 4, 10).rotateX(Math.PI / 2), 0, -len + 0.02, 0.05).add(end, new THREE.CylinderGeometry(0.095, 0.085, 0.2, 12), 0, -len + 0.14, 0);
    else lowerW.add(end, new THREE.SphereGeometry(0.075, 12, 8), 0, -len + 0.02, 0).add(end, new THREE.CylinderGeometry(0.085, 0.075, 0.09, 12), 0, -len + 0.09, 0);
    lowerW.weld(mid);
    return { top, mid };
  };
  const legs = [limb(hips, -0.12, 0, trousers, trousers, leather, 0.1, 0.39, true), limb(hips, 0.12, 0, trousers, trousers, leather, 0.1, 0.39, true)];
  const arms = [limb(torso, -0.29, 0.52, coat, coat, leather, 0.078, 0.29, false), limb(torso, 0.29, 0.52, coat, coat, leather, 0.078, 0.29, false)];

  // The scarf: a short chain of flat pieces, each trailing the one before.
  const scarf: THREE.Group[] = [];
  let hang: THREE.Object3D = part(torso, 0.05, 0.62, -0.13);
  for (let i = 0; i < 6; i += 1) {
    const link = part(hang, 0, 0, i === 0 ? 0 : -0.13);
    new Welder().add(wool, new THREE.BoxGeometry(0.13 - i * 0.004, 0.025, 0.14), 0, 0, -0.065).weld(link);
    scarf.push(link);
    hang = link;
  }

  // Hand lantern on the belt.
  const lantern = part(hips, -0.3, 0.1, 0.08);
  new Welder().add(m.brass, new THREE.CylinderGeometry(0.055, 0.065, 0.03, 12), 0, -0.2, 0).add(m.brass, new THREE.ConeGeometry(0.065, 0.06, 12), 0, -0.03, 0).add(m.brass, new THREE.TorusGeometry(0.04, 0.008, 6, 12), 0, 0.02, 0).weld(lantern);
  const flame = new THREE.MeshStandardMaterial({ color: 0x40260c, emissive: 0xffa545, emissiveIntensity: 5 });
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.13, 12), flame);
  wick.position.y = -0.12;
  lantern.add(wick);

  // The shovel: on the back while running, in both hands at the firebox.
  const shovel = new THREE.Group();
  new Welder()
    .bar(m.wood, 0.022, 0, 0, 0, 0, 0, 0.85, 8)
    .add(m.steel, new THREE.BoxGeometry(0.26, 0.02, 0.3), 0, -0.01, 0.98)
    .add(m.steel, new THREE.BoxGeometry(0.02, 0.06, 0.3), 0.13, 0.02, 0.98).add(m.steel, new THREE.BoxGeometry(0.02, 0.06, 0.3), -0.13, 0.02, 0.98)
    .bar(m.wood, 0.02, -0.08, 0, 0, 0.08, 0, 0, 6).weld(shovel);
  torso.add(shovel);
  const load = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), m.coal);
  load.position.set(0, 0.07, 0.98);
  shovel.add(load);

  let stride = 0;
  let crouch = 0;
  let lean = 0;
  let air = 0;
  let raised = 0;
  const ease = (from: number, to: number, dt: number, rate: number) => from + (to - from) * (1 - Math.exp(-dt * rate));

  return {
    group,
    lantern,
    update(dt, p) {
      stride += dt * (p.grounded ? 2.6 + p.speed * 9.5 : 3);
      crouch = ease(crouch, p.ducked ? 1 : 0, dt, 16);
      air = ease(air, p.grounded ? 0 : 1, dt, 14);
      const run = p.speed * (1 - air) * (1 - crouch * 0.6);
      const swingLeg = Math.sin(stride);
      const breathe = Math.sin(p.time * 2.1) * 0.012;
      // Lean into the run, and into a gust.
      const wind = p.gust * Math.cos(p.facing);
      lean = ease(lean, wind * 0.3, dt, 8);
      body.rotation.z = lean + (p.stunned ? Math.sin(p.time * 25) * 0.08 : 0);
      body.rotation.x = p.falling ? body.rotation.x + dt * 5 : ease(body.rotation.x, run * 0.2 + (p.stunned ? -0.45 : 0), dt, 12);
      const knees = Math.sin(p.time * 2) * 0.004;
      hips.position.y = 0.82 - crouch * 0.43 + Math.abs(Math.cos(stride)) * 0.06 * run - (p.working !== 'none' ? 0.06 : 0) + knees;
      torso.rotation.x = crouch * 1.05 + air * (p.climb > 0 ? 0.1 : 0.25);
      torso.rotation.y = swingLeg * 0.12 * run;
      torso.scale.y = 1 + breathe;
      head.rotation.x = -crouch * 0.75;
      head.rotation.y = (1 - run) * Math.sin(p.time * 0.7) * 0.25 * (1 - crouch);
      legs.forEach((leg, i) => {
        const side = i === 0 ? 1 : -1;
        const s = Math.sin(stride) * side;
        leg.top.rotation.x = -s * 0.95 * run - crouch * 1.45 - air * (side > 0 ? 0.9 : -0.25);
        leg.mid.rotation.x = Math.max(0, Math.cos(stride) * side) * 1.25 * run + 0.12 * run + crouch * 2.1 + air * (side > 0 ? 1.1 : 0.7);
      });
      raised = ease(raised, p.flash > 0.25 ? 1 : 0, dt, p.flash > 0.25 ? 30 : 9);
      const swinging = p.swing > 0;
      if (p.blow > 0) {
        // Wound up to the right, thrown round to the left, the whole body behind it.
        const q = p.blow;
        torso.rotation.y = q < 0.22 ? -(q / 0.22) * 1.2 : -1.2 + Math.min(1, (q - 0.22) / 0.42) * 2.6;
        torso.rotation.x += 0.22;
        body.rotation.z += Math.sin(q * Math.PI) * 0.12;
      }
      arms.forEach((arm, i) => {
        const side = i === 0 ? 1 : -1;
        const s = Math.sin(stride) * side;
        let up = s * 0.9 * run - 0.1 - crouch * 0.4 - air * 0.9;
        let out = side * -(0.1 + air * 0.75);
        let bend = -0.35 - run * 0.95 - crouch * 0.5;
        if (p.working === 'lamp') { up = i === 1 ? -1.35 + Math.sin(p.time * 11) * 0.09 : -0.95; bend = -0.45; out = side * 0.1; }
        if (p.working === 'fire') { up = i === 0 ? -1.15 + Math.sin(p.time * 7) * 0.05 : -0.5; bend = -0.35; out = side * 0.12; }
        if (p.working === 'lever') { const heave = Math.sin(p.time * 6) * 0.25; up = -0.95 + heave; bend = -0.5 - heave; out = side * 0.18; }
        if (p.blow > 0) { up = -1.15; bend = -0.25; out = side * 0.05; }
        if (raised > 0.05 && i === 0) { up = -2.7; bend = -0.15; out = 0.1; }
        if (swinging || (p.inCab && p.working !== 'fire')) { up = -0.75 - (swinging ? Math.sin(p.swing * Math.PI) * 0.45 : 0) + (i === 1 ? 0.22 : 0); bend = -0.75; out = side * 0.22; }
        arm.top.rotation.x = ease(arm.top.rotation.x, up, dt, 20);
        arm.top.rotation.z = ease(arm.top.rotation.z, out, dt, 20);
        arm.mid.rotation.x = ease(arm.mid.rotation.x, bend, dt, 20);
      });
      if (p.inCab && p.working !== 'fire') {
        shovel.scale.setScalar(1);
        // Draw back towards the coal, then thrust at the fire.
        const q = p.swing;
        const thrust = swinging ? (q < 0.45 ? -Math.sin((q / 0.45) * Math.PI) * 0.3 : Math.sin(((q - 0.45) / 0.55) * Math.PI) * 0.45) : 0;
        shovel.position.set(-0.06, 0.12 + (swinging ? Math.sin(q * Math.PI) * 0.16 : 0), 0.12 + thrust);
        shovel.rotation.set(0.25 - thrust * 0.4, 0, 0);
        torso.rotation.y = swinging && q < 0.45 ? Math.sin((q / 0.45) * Math.PI) * 0.75 : 0;
        torso.rotation.x += thrust > 0 ? thrust * 0.6 : 0;
        load.visible = swinging && q > 0.2 && q < 0.62;
      } else if (p.blow > 0) {
        shovel.position.set(0, 0.4, 0.3);
        shovel.rotation.set(-0.42, 0, 0.9);
        shovel.scale.setScalar(1.15);
        load.visible = false;
      } else {
        shovel.scale.setScalar(1);
        shovel.position.set(0.22, 0.72, -0.27);
        shovel.rotation.set(Math.PI / 2 + 0.05, 0.5, 0);
        load.visible = false;
      }
      scarf.forEach((link, i) => {
        const wave = Math.sin(p.time * 11 - i * 0.9) * (0.13 + i * 0.03);
        link.rotation.x = (i === 0 ? 0.25 - run * 0.2 - torso.rotation.x : 0.03) + wave * 0.8;
        link.rotation.y = wave * 0.7 + p.gust * Math.cos(p.facing) * (i === 0 ? 0.9 : 0.14);
      });
      lantern.rotation.x = Math.sin(stride) * 0.35 * run - torso.rotation.x * 0.2;
      lantern.rotation.z = Math.sin(p.time * 3) * 0.07;
      // Out of the belt and up when it is thrown open, or held to the fire.
      const held = p.working === 'fire' ? 0.75 : 0;
      lantern.position.set(-0.3 + held * 0.1, 0.1 + raised * 1.15 + held * 0.45, 0.08 + raised * 0.12 + held * 0.62);
      flame.emissiveIntensity = p.fire < 0.02 ? 0.1 : 1.4 + p.fire * 4.6 + p.glare * 9;
    },
  };
}
