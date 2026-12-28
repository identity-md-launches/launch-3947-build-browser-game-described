// The night over the plateau: sky with stars, moon and northern lights, far mountains, and the
// snow that drives past the train.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Materials } from './materials';
import { makeRng, noise2, smooth } from './noise';

export const FOG_COLOR = new THREE.Color(0x1a2740);
export const MOON = new THREE.Vector3(-0.52, 0.6, -0.61).normalize();

const SKY_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`;

const SKY_FRAGMENT = `
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uMoon;
uniform float uStorm;
varying vec3 vDir;
float hash(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float wave(vec2 p) { return sin(p.x * 1.7 + sin(p.y * 1.3 + uTime * 0.11) * 1.6) * 0.5 + 0.5; }
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.05, 1.0);
  vec3 zenith = vec3(0.006, 0.012, 0.034);
  vec3 mid = vec3(0.016, 0.034, 0.078);
  vec3 col = mix(uFogColor * 1.05, mid, smoothstep(-0.02, 0.24, h));
  col = mix(col, zenith, smoothstep(0.2, 0.85, h));
  vec3 cell = floor(d * 210.0);
  float star = step(0.9968, hash(cell));
  vec3 off = fract(d * 210.0) - 0.5;
  float tw = 0.65 + 0.35 * sin(uTime * (1.0 + 3.0 * hash(cell + 3.0)) + hash(cell + 7.0) * 6.28);
  col += star * smoothstep(0.45, 0.0, length(off)) * tw * vec3(0.9, 0.95, 1.1) * smoothstep(0.06, 0.35, h) * (0.5 + hash(cell + 11.0));
  // Northern lights: tall folds standing over the hills on the side away from the moon.
  vec2 q = d.xz / max(0.12, d.y + 0.14);
  float fold = q.x * 0.55 + sin(q.y * 0.9 + uTime * 0.07) * 0.7;
  float curtain = pow(wave(vec2(fold * 2.0, q.y * 0.5)), 5.0) + 0.6 * pow(wave(vec2(fold * 3.1 + 2.0, q.y * 0.8 + 4.0)), 7.0);
  float rays = 0.72 + 0.28 * sin(fold * 34.0 + uTime * 0.5);
  float band = smoothstep(0.1, 0.24, h) * smoothstep(0.78, 0.26, h) * smoothstep(-0.55, 0.5, d.x);
  col += curtain * rays * band * mix(vec3(0.05, 0.42, 0.26), vec3(0.24, 0.14, 0.46), smoothstep(0.2, 0.6, h)) * 0.55;
  float m = dot(d, uMoon);
  col += vec3(0.95, 0.97, 1.0) * smoothstep(0.99925, 0.99945, m) * 1.7;
  col += vec3(0.3, 0.4, 0.6) * (pow(max(0.0, m), 700.0) * 0.6 + pow(max(0.0, m), 24.0) * 0.13);
  // A storm closes the sky from the horizon up.
  vec3 murk = uFogColor * (1.05 - 0.35 * h) + vec3(0.04, 0.05, 0.075) * pow(max(0.0, m), 6.0);
  col = mix(col, murk, uStorm * (1.0 - 0.35 * smoothstep(0.3, 1.0, h)));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SNOW_VERTEX = `
attribute float aTail;
attribute float aSeed;
uniform vec3 uShift;
uniform vec3 uSpeed;
uniform vec3 uCentre;
uniform vec3 uBox;
varying float vAlpha;
void main() {
  vec3 fall = uShift * (0.82 + 0.36 * aSeed);
  vec3 p = position * uBox + fall;
  p.x += sin(fall.y * 1.4 + aSeed * 40.0) * 0.35;
  p = mod(p - uCentre + uBox * 0.5, uBox) - uBox * 0.5 + uCentre;
  p -= uSpeed * (0.82 + 0.36 * aSeed) * 0.016 * aTail;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float far = -mv.z;
  vAlpha = smoothstep(0.6, 3.0, far) * smoothstep(uBox.z * 0.55, uBox.z * 0.2, far) * mix(1.0, 0.25, aTail) * (0.35 + 0.65 * aSeed);
  gl_Position = projectionMatrix * mv;
}`;

const SNOW_FRAGMENT = `
uniform float uAmount;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(0.72, 0.82, 1.0) * vAlpha * uAmount, 1.0);
  #include <colorspace_fragment>
}`;

/** Flakes in the air. They lie at random in the buffer, so the first so many are as even as all of them. */
const FLAKES: Record<Kit['quality'], number> = { low: 1800, medium: 4500, high: 8000 };

export interface Sky {
  group: THREE.Group;
  /** How much of the snow is drawn, for the player's quality setting. */
  detail(quality: Kit['quality']): void;
  /** wind is the sideways speed of the air, train the speed the train runs at. */
  update(dt: number, time: number, camera: THREE.PerspectiveCamera, train: number, wind: number, storm: number): void;
}

export function buildSky(kit: Kit, m: Materials): Sky {
  const group = new THREE.Group();
  const skyUniforms = { uTime: { value: 0 }, uFogColor: { value: FOG_COLOR.clone() }, uMoon: { value: MOON.clone() }, uStorm: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), new THREE.ShaderMaterial({ vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT, uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false }));
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  group.add(dome);

  // Two rows of mountains, paler with distance, snow on the upper slopes.
  const ranges = new THREE.Group();
  const slopes: Array<{ material: THREE.MeshStandardMaterial; color: THREE.Color; haze: THREE.Color }> = [];
  const row = (radius: number, height: number, rough: number, tone: number, seed: number) => {
    const n = 180;
    const places: number[] = [];
    const colors: number[] = [];
    const uvs: number[] = [];
    const index: number[] = [];
    const levels = 7;
    for (let i = 0; i <= n; i += 1) {
      const a = (i / n) * Math.PI * 2;
      const wrap = Math.cos(a) * rough;
      const wrapped = Math.sin(a) * rough;
      const peak = height * (0.25 + 0.85 * noise2(wrap + seed, wrapped + seed) + 0.3 * noise2(wrap * 4 + seed, wrapped * 4));
      for (let k = 0; k <= levels; k += 1) {
        const t = k / levels;
        const r = radius * (1 - (1 - t) * 0.12) + (noise2(i * 0.7 + k * 3, seed + k) - 0.5) * radius * 0.05;
        places.push(Math.sin(a) * r, -26 + (peak + 26) * t, -Math.cos(a) * r);
        // Bare rock breaks through on the lower slopes; the tops are white.
        const snow = Math.min(1, 0.16 + t * 0.6 + 0.5 * noise2(i * 0.45 + k * 1.7, seed + k * 2.3));
        // The foot of the range is lost in the haze, which is the colour of the sky behind it.
        const clear = smooth(0.05, 0.75, t);
        colors.push((0.2 + 0.72 * snow) * clear, (0.23 + 0.72 * snow) * clear, (0.3 + 0.7 * snow) * clear);
        uvs.push(i * 0.14, k * 0.3);
      }
    }
    for (let i = 0; i < n; i += 1) for (let k = 0; k < levels; k += 1) {
      const a = i * (levels + 1) + k;
      index.push(a, a + levels + 1, a + 1, a + 1, a + levels + 1, a + levels + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(places, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    // Lit by the same moon, through miles of the same air: the haze is a colour of its own under the light.
    const color = new THREE.Color(0.2, 0.23, 0.28).multiplyScalar(tone);
    const haze = FOG_COLOR.clone().multiplyScalar(1.05);
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, map: m.rock.map, bumpMap: m.rock.bumpMap, bumpScale: 5, color, emissive: haze, roughness: 1, envMapIntensity: 0.3, fog: false, side: THREE.DoubleSide });
    slopes.push({ material, color: color.clone(), haze: haze.clone() });
    const mesh = new THREE.Mesh(g, material);
    mesh.frustumCulled = false;
    ranges.add(mesh);
  };
  row(1150, 250, 5, 0.6, 21);
  row(860, 135, 7, 1.1, 48);
  group.add(ranges);

  const flakes = FLAKES.high;
  const rand = makeRng(9);
  const places = new Float32Array(flakes * 6);
  const tails = new Float32Array(flakes * 2);
  const seeds = new Float32Array(flakes * 2);
  for (let i = 0; i < flakes; i += 1) {
    const x = rand();
    const y = rand();
    const z = rand();
    const seed = rand();
    for (let k = 0; k < 2; k += 1) {
      places.set([x, y, z], (i * 2 + k) * 3);
      tails[i * 2 + k] = k;
      seeds[i * 2 + k] = seed;
    }
  }
  const snowUniforms = { uShift: { value: new THREE.Vector3() }, uSpeed: { value: new THREE.Vector3() }, uCentre: { value: new THREE.Vector3() }, uBox: { value: new THREE.Vector3(46, 26, 70) }, uAmount: { value: 0.75 } };
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(places, 3));
  g.setAttribute('aTail', new THREE.BufferAttribute(tails, 1));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  const snow = new THREE.LineSegments(g, new THREE.ShaderMaterial({ vertexShader: SNOW_VERTEX, fragmentShader: SNOW_FRAGMENT, uniforms: snowUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  snow.frustumCulled = false;
  snow.renderOrder = 7;
  group.add(snow);

  return {
    group,
    detail(quality) { g.setDrawRange(0, FLAKES[quality] * 2); },
    update(dt, time, camera, train, wind, storm) {
      skyUniforms.uStorm.value = Math.min(0.92, storm);
      skyUniforms.uTime.value = time;
      // A storm takes the mountains first.
      for (const slope of slopes) { slope.material.color.copy(slope.color).multiplyScalar(1 - Math.min(0.9, storm)); slope.material.emissive.copy(slope.haze).lerp(FOG_COLOR, Math.min(0.95, storm)); }
      ranges.position.set(camera.position.x, 0, camera.position.z);
      snowUniforms.uSpeed.value.set(wind, -2.6, train);
      snowUniforms.uShift.value.addScaledVector(snowUniforms.uSpeed.value, dt);
      snowUniforms.uCentre.value.copy(camera.position);
      snowUniforms.uAmount.value += ((Math.abs(wind) > 4 ? 1.5 : 0.75) + storm * 1.1 - snowUniforms.uAmount.value) * Math.min(1, dt * 2);
    },
  };
}
