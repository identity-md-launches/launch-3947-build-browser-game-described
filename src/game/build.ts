// Collects many small shapes and welds them into one mesh per material, so a detailed
// engine costs a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const matrix = new THREE.Matrix4();
const euler = new THREE.Euler();
const turn = new THREE.Quaternion();
const at = new THREE.Vector3();
const size = new THREE.Vector3();

export class Welder {
  private readonly parts = new Map<THREE.Material, THREE.BufferGeometry[]>();

  /** Adds a shape at a place, turned (x, y, z radians) and scaled. */
  add(material: THREE.Material, geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1): this {
    const flat = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    matrix.compose(at.set(x, y, z), turn.setFromEuler(euler.set(rx, ry, rz)), size.set(sx, sy, sz));
    flat.applyMatrix4(matrix);
    for (const name of ['color', 'uv1', 'tangent']) if (flat.getAttribute(name)) flat.deleteAttribute(name);
    const list = this.parts.get(material);
    if (list) list.push(flat); else this.parts.set(material, [flat]);
    return this;
  }

  /** A box whose texture keeps its scale: one repeat of the texture to `metres`. */
  box(material: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, metres = 1.5, rx = 0, ry = 0, rz = 0): this {
    const geometry = new THREE.BoxGeometry(w, h, d);
    const uv = geometry.getAttribute('uv');
    const normal = geometry.getAttribute('normal');
    for (let i = 0; i < uv.count; i += 1) {
      const across = Math.abs(normal.getX(i)) > 0.5 ? d : w;
      const up = Math.abs(normal.getY(i)) > 0.5 ? d : h;
      uv.setXY(i, (uv.getX(i) * across) / metres + x * 0.37, (uv.getY(i) * up) / metres + z * 0.21);
    }
    return this.add(material, geometry, x, y, z, rx, ry, rz);
  }

  /** A long box along z, laid in short lengths: one piece hundreds of metres long, seen edge on, breaks into stray bright points. */
  beam(material: THREE.Material, w: number, h: number, x: number, y: number, z0: number, z1: number, metres: number): this {
    const pieces = Math.ceil(Math.abs(z1 - z0) / 12);
    const each = (z1 - z0) / pieces;
    for (let i = 0; i < pieces; i += 1) this.box(material, w, h, Math.abs(each), x, y, z0 + each * (i + 0.5), metres);
    return this;
  }

  /** A round bar between two points. */
  bar(material: THREE.Material, radius: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, sides = 6): this {
    const from = new THREE.Vector3(x0, y0, z0);
    const to = new THREE.Vector3(x1, y1, z1);
    const along = to.clone().sub(from);
    const geometry = new THREE.CylinderGeometry(radius, radius, along.length(), sides);
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), along.normalize()));
    const middle = from.add(to).multiplyScalar(0.5);
    return this.add(material, geometry, middle.x, middle.y, middle.z);
  }

  /** One mesh per material, added to the parent. */
  weld(parent: THREE.Object3D, shadow = true): THREE.Mesh[] {
    const made: THREE.Mesh[] = [];
    for (const [material, list] of this.parts) {
      const merged = mergeGeometries(list, false);
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = shadow;
      mesh.receiveShadow = true;
      parent.add(mesh);
      made.push(mesh);
      for (const g of list) g.dispose();
    }
    this.parts.clear();
    return made;
  }

  /** Everything as one shape, for instancing. */
  one(): THREE.BufferGeometry {
    const all: THREE.BufferGeometry[] = [];
    for (const list of this.parts.values()) all.push(...list);
    this.parts.clear();
    return mergeGeometries(all, false);
  }
}
