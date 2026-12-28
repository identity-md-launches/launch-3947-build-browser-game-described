// The quick answers to what the player does: the sweep of the shovel, the burst of the lantern, a light
// that jumps where something is struck, and the burning coal that falls on the roofs in the red.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Materials } from './materials';
import type { Particles } from './particles';
import { COAL, RULES, type Sim } from './sim';
import { glowTexture } from './textures';

/** The most light one event may throw with Reduce motion on: about what a full lantern gives. */
const CALM_LIGHT = 10;

export interface Strokes {
  group: THREE.Group;
  /** A light that leaps up at a place and dies away. */
  pulse(x: number, y: number, z: number, color: number, power: number): void;
  update(dt: number, time: number, sim: Sim): void;
}

export function buildStrokes(kit: Kit, m: Materials, glowing: Particles, smoke: Particles): Strokes {
  const group = new THREE.Group();
  const glow = glowTexture(kit);
  const light = (color: number, opacity: number): THREE.MeshBasicMaterial =>
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });

  const sweepMaterial = light(0xbfd8ff, 0);
  const sweep = new THREE.Mesh(new THREE.RingGeometry(0.95, 2.15, 26, 1, Math.PI / 2 - 0.75, 1.5).rotateX(Math.PI / 2), sweepMaterial);
  sweep.renderOrder = 8;
  const waveMaterial = light(0xffb050, 0);
  const wave = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48).rotateX(-Math.PI / 2), waveMaterial);
  wave.renderOrder = 8;
  const burst = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false }));
  burst.renderOrder = 8;
  const lamp = new THREE.PointLight(0xffc070, 0, 24, 1.5);
  group.add(sweep, wave, burst, lamp);
  let power = 0;
  // For a player who asked for less motion the flash is a still ring of amber round the engineer, and no
  // light leaps higher than the lantern itself burns.
  const halo = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.3, 48).rotateX(-Math.PI / 2), light(0xffa040, 0.5));
  halo.renderOrder = 8;
  halo.visible = false;
  group.add(halo);
  const softly = (strength: number): number => (kit.reducedMotion ? Math.min(CALM_LIGHT, strength * 0.35) : strength);

  const lumps = [0, 1, 2, 3, 4, 5].map((i) => {
    const holder = new THREE.Group();
    const coat = new THREE.MeshStandardMaterial({ map: m.coal.map, bumpMap: m.coal.bumpMap, bumpScale: 3, color: 0x30100a, emissive: 0xff5a18, emissiveIntensity: 4, roughness: 1 });
    const lump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), coat);
    lump.castShadow = true;
    lump.rotation.set(i, i * 2, 0);
    const patchMaterial = new THREE.MeshBasicMaterial({ map: glow, color: 0xff6a20, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6).rotateX(-Math.PI / 2), patchMaterial);
    const ringMaterial = light(0xff7a3a, 0);
    const ring = new THREE.Mesh(new THREE.RingGeometry(COAL.reach - 0.08, COAL.reach, 28).rotateX(-Math.PI / 2), ringMaterial);
    ring.position.y = 0.1;
    patch.position.y = 0.09;
    holder.add(lump, patch, ring);
    holder.visible = false;
    group.add(holder);
    return { holder, lump, coat, patchMaterial, ring, ringMaterial };
  });

  return {
    group,
    pulse(x, y, z, color, strength) {
      const reach = softly(strength);
      if (reach < power) return;
      lamp.position.set(x, y, z);
      lamp.color.setHex(color);
      power = reach;
    },
    update(dt, time, sim) {
      power = Math.max(0, power - power * dt * 6 - dt * 4);
      lamp.intensity = power;
      // The shovel comes round from the right to the left.
      const q = sim.blow > 0 ? 1 - sim.blow / RULES.blowTime : 0;
      sweep.visible = q > 0.08;
      if (sweep.visible) {
        sweep.position.set(sim.x, sim.y + 0.95, sim.z);
        sweep.rotation.set(0.1, sim.facing + 1.1 - q * 2.3, 0.12);
        sweepMaterial.opacity = Math.sin(Math.min(1, q * 1.15) * Math.PI) * 0.42;
      }
      const calm = kit.reducedMotion;
      halo.visible = calm && sim.flash > 0;
      if (halo.visible) halo.position.set(sim.x, sim.y + 0.12, sim.z);
      wave.visible = burst.visible = !calm && sim.flash > 0;
      if (wave.visible) {
        const t = 1 - sim.flash;
        const wide = 0.6 + (1 - (1 - t) * (1 - t)) * RULES.flashReach;
        wave.position.set(sim.x, sim.y + 0.5, sim.z);
        wave.scale.set(wide, 1, wide);
        waveMaterial.opacity = sim.flash * 0.75;
        burst.position.set(sim.x, sim.y + 1.8, sim.z);
        burst.scale.setScalar(3 + t * 5);
        burst.material.opacity = sim.flash * sim.flash * 0.85;
      }
      lumps.forEach((view, i) => {
        const coal = sim.coals[i];
        view.holder.visible = coal !== undefined;
        if (!coal) return;
        view.holder.position.set(coal.x, coal.y, coal.z);
        const fall = Math.max(0, 1 - coal.age / COAL.fall);
        const left = Math.max(0, Math.min(1, COAL.fall + COAL.burn - coal.age));
        view.lump.position.set(0, 0.1 + fall * 9, -fall * 12);
        view.lump.scale.setScalar(left);
        view.ring.scale.setScalar(1 + fall * 1.2);
        view.ringMaterial.opacity = fall > 0 ? 0.8 : 0.22 * left;
        const flicker = 0.8 + Math.sin(time * 19 + i * 3) * 0.2;
        view.patchMaterial.opacity = fall > 0 ? (1 - fall) * 0.2 : 0.75 * flicker * left;
        view.coat.emissiveIntensity = 4 * flicker;
        if (fall > 0) glowing.emit({ x: coal.x, y: coal.y + 0.1 + fall * 9, z: coal.z - fall * 12, vx: 0, vy: 0.5, vz: 1, life: 0.35, size: 0.22, r: 2.4, g: 0.8, b: 0.15 });
        else if (Math.random() < dt * 38) glowing.emit({ x: coal.x + (Math.random() - 0.5) * 0.7, y: coal.y + 0.1, z: coal.z + (Math.random() - 0.5) * 0.7, vx: 0, vy: 1.3 + Math.random(), vz: 1.6, life: 0.4 + Math.random() * 0.25, size: 0.42 * left, grow: -0.6, r: 0.95, g: 0.28, b: 0.04 });
        if (fall <= 0 && Math.random() < dt * 5) smoke.emit({ x: coal.x, y: coal.y + 0.6, z: coal.z, vx: 0, vy: 1.4, vz: 3, life: 1, size: 0.3, grow: 1, r: 0.2, g: 0.14, b: 0.14, alpha: 0.3 });
      });
    },
  };
}
