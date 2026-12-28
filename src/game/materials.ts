// The surfaces the whole scene is made of, and the night sky they all reflect.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clothSkin, glowTexture, plankSkin, plateSkin, rockSkin, roofSkin, snowSkin, type Skin } from './textures';

export interface Materials {
  iron: THREE.MeshStandardMaterial;
  red: THREE.MeshStandardMaterial;
  green: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  darkWood: THREE.MeshStandardMaterial;
  charred: THREE.MeshStandardMaterial;
  roof: THREE.MeshStandardMaterial;
  coal: THREE.MeshStandardMaterial;
  snow: THREE.MeshStandardMaterial;
  rock: THREE.MeshStandardMaterial;
  cloth: Skin;
  /** The soft dark patch under whatever stands on something. */
  shade: THREE.MeshBasicMaterial;
}

/** A small night to reflect: dark below, blue above, a cold moon and one warm fire. */
export function nightEnvironment(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const places = dome.getAttribute('position');
  const colors = new Float32Array(places.count * 3);
  for (let i = 0; i < places.count; i += 1) {
    const t = Math.min(1, Math.max(0, (places.getY(i) / 20) * 0.5 + 0.5));
    colors[i * 3] = 0.05 + t * 0.09;
    colors[i * 3 + 1] = 0.07 + t * 0.15;
    colors[i * 3 + 2] = 0.12 + t * 0.27;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const blob = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number) => {
    const material = new THREE.MeshBasicMaterial();
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  blob(-9, 12, -9, 2.6, 5, 7, 10);
  blob(3, 3, 14, 2.6, 9, 4, 1.4);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  return texture;
}

export function makeMaterials(kit: Kit): Materials {
  const plate = plateSkin(kit);
  const planks = plankSkin(kit);
  const roof = roofSkin(kit);
  const snow = snowSkin(kit);
  const rock = rockSkin(kit);
  const made = (skin: Skin, color: number, roughness: number, metalness: number, bumpScale: number): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale, color, roughness, metalness });
  return {
    iron: made(plate, 0x343a44, 0.42, 0.8, 1.4),
    red: made(plate, 0x8f2418, 0.45, 0.35, 1.2),
    green: made(plate, 0x23493a, 0.4, 0.45, 1.2),
    brass: made(plate, 0xd9a441, 0.28, 0.95, 0.6),
    steel: made(plate, 0x9aa3ad, 0.32, 0.9, 0.6),
    wood: made(planks, 0xffffff, 0.8, 0, 2),
    darkWood: made(planks, 0x8a7a70, 0.85, 0, 2),
    charred: made(planks, 0x2a211d, 0.95, 0, 3),
    roof: made(roof, 0xffffff, 0.82, 0.05, 2.5),
    coal: made(rock, 0x1d2026, 0.62, 0.1, 3),
    snow: made(snow, 0xffffff, 0.88, 0, 2.2),
    rock: made(rock, 0xffffff, 0.9, 0, 5),
    cloth: clothSkin(kit),
    shade: new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x040912, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -40 }),
  };
}
