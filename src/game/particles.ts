// Two pools of soft points: glowing ones (sparks, embers, flame) that add light, and
// smoky ones (steam, smoke, snow dust) that cover what is behind them. One draw call each.
import * as THREE from 'three';

const VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
uniform float uFog;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-uFog * uFog * mv.z * mv.z);
  float near = smoothstep(0.3, 1.8, -mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze * near);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.42);
  gl_Position = projectionMatrix * mv;
}`;

const GLOW = `
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SMOKE = `
varying vec4 vColor;
void main() {
  vec2 p = (gl_PointCoord - 0.5) * 2.0;
  float d = length(p);
  float ragged = 0.12 * sin(p.x * 7.0 + vColor.r * 40.0) * sin(p.y * 6.0);
  float a = smoothstep(1.0, 0.1, d + ragged);
  gl_FragColor = vec4(vColor.rgb, a * vColor.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Spark {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number;
  size: number;
  r: number; g: number; b: number;
  /** How solid at its fullest, 0 to 1. */
  alpha?: number;
  /** Upward pull per second (negative falls). */
  lift?: number;
  /** Fraction of speed lost per second. */
  drag?: number;
  /** Size gained per second. */
  grow?: number;
}

const STRIDE = 17;

export class Particles {
  readonly points: THREE.Points;
  private readonly capacity: number;
  private limit: number;
  private count = 0;
  private readonly data: Float32Array;
  private readonly positions: Float32Array;
  private readonly colors: Float32Array;
  private readonly sizes: Float32Array;
  private readonly place: THREE.BufferAttribute;
  private readonly tint: THREE.BufferAttribute;
  private readonly width: THREE.BufferAttribute;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly uniforms = { uScale: { value: 600 }, uFog: { value: 0.006 } };

  constructor(capacity: number, kind: 'glow' | 'smoke') {
    this.capacity = capacity;
    this.limit = capacity;
    this.data = new Float32Array(capacity * STRIDE);
    this.positions = new Float32Array(capacity * 3);
    this.colors = new Float32Array(capacity * 4);
    this.sizes = new Float32Array(capacity);
    this.place = new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage);
    this.tint = new THREE.BufferAttribute(this.colors, 4).setUsage(THREE.DynamicDrawUsage);
    this.width = new THREE.BufferAttribute(this.sizes, 1).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.place);
    this.geometry.setAttribute('aColor', this.tint);
    this.geometry.setAttribute('aSize', this.width);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: kind === 'glow' ? GLOW : SMOKE,
      uniforms: this.uniforms,
      blending: kind === 'glow' ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
      transparent: true,
    });
    this.points = new THREE.Points(this.geometry, material);
    this.points.frustumCulled = false;
    this.points.renderOrder = kind === 'glow' ? 6 : 5;
    this.geometry.setDrawRange(0, 0);
  }

  emit(s: Spark): void {
    if (this.count >= this.limit) return;
    const o = this.count * STRIDE;
    const d = this.data;
    d[o] = s.x; d[o + 1] = s.y; d[o + 2] = s.z;
    d[o + 3] = s.vx; d[o + 4] = s.vy; d[o + 5] = s.vz;
    d[o + 6] = s.life; d[o + 7] = s.life;
    d[o + 8] = s.size;
    d[o + 9] = s.r; d[o + 10] = s.g; d[o + 11] = s.b;
    d[o + 12] = s.lift ?? 0;
    d[o + 13] = s.drag ?? 0;
    d[o + 14] = s.alpha ?? 1;
    d[o + 15] = s.grow ?? 0;
    this.count += 1;
  }

  /** How many of the pool may be alight at once. Any over it go out. */
  setLimit(most: number): void {
    this.limit = Math.min(this.capacity, most);
    this.count = Math.min(this.count, this.limit);
    this.geometry.setDrawRange(0, this.count);
  }

  /** A round burst. */
  burst(x: number, y: number, z: number, amount: number, speed: number, life: number, size: number, r: number, g: number, b: number, lift = 0, alpha = 1): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const up = Math.random() * 2 - 1;
      const flat = Math.sqrt(1 - up * up);
      const v = speed * (0.35 + Math.random() * 0.65);
      this.emit({
        x, y, z, vx: Math.cos(a) * flat * v, vy: up * v * 0.6 + speed * 0.25, vz: Math.sin(a) * flat * v,
        life: life * (0.5 + Math.random() * 0.5), size: size * (0.6 + Math.random() * 0.8), r, g, b, lift, drag: 1.6, alpha,
      });
    }
  }

  clear(): void {
    this.count = 0;
    this.geometry.setDrawRange(0, 0);
  }

  update(dt: number, viewHeight: number, fovDegrees: number, fog: number): void {
    const d = this.data;
    let i = 0;
    while (i < this.count) {
      const o = i * STRIDE;
      d[o + 6] -= dt;
      if (d[o + 6] <= 0) {
        this.count -= 1;
        const last = this.count * STRIDE;
        if (last !== o) for (let k = 0; k < STRIDE; k += 1) d[o + k] = d[last + k];
        continue;
      }
      const drag = Math.max(0, 1 - d[o + 13] * dt);
      d[o + 3] *= drag;
      d[o + 4] = d[o + 4] * drag + d[o + 12] * dt;
      d[o + 5] *= drag;
      d[o] += d[o + 3] * dt;
      d[o + 1] += d[o + 4] * dt;
      d[o + 2] += d[o + 5] * dt;
      d[o + 8] += d[o + 15] * dt;
      const t = d[o + 6] / d[o + 7];
      this.positions[i * 3] = d[o];
      this.positions[i * 3 + 1] = d[o + 1];
      this.positions[i * 3 + 2] = d[o + 2];
      this.colors[i * 4] = d[o + 9];
      this.colors[i * 4 + 1] = d[o + 10];
      this.colors[i * 4 + 2] = d[o + 11];
      this.colors[i * 4 + 3] = Math.min(1, t * 2) * Math.min(1, (1 - t) * 8) * d[o + 14];
      this.sizes[i] = d[o + 8];
      i += 1;
    }
    this.geometry.setDrawRange(0, this.count);
    this.place.needsUpdate = true;
    this.tint.needsUpdate = true;
    this.width.needsUpdate = true;
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fovDegrees * Math.PI) / 360));
    this.uniforms.uFog.value = fog;
  }
}
