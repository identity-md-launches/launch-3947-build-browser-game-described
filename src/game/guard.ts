// A pass between the scene and the glow. A sliver of a surface seen exactly edge on can come out of the
// lighting as not a number, or thousands of times too bright, and the glow's blur would spread that one
// hairline over the whole view as black or white. This mends such points from their neighbours.
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const VERTEX = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `
uniform sampler2D tDiffuse;
varying vec2 vUv;
ivec2 last;
bool sound(vec3 c) { return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 && c.r < 60000.0 && c.g < 60000.0 && c.b < 60000.0; }
float peak(vec3 c) { return max(c.r, max(c.g, c.b)); }
vec3 beside(ivec2 at, ivec2 off) {
  vec3 c = texelFetch(tDiffuse, clamp(at + off, ivec2(0), last), 0).rgb;
  return sound(c) ? c : vec3(0.0);
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  last = textureSize(tDiffuse, 0) - 1;
  vec3 c = texelFetch(tDiffuse, clamp(at, ivec2(0), last), 0).rgb;
  vec3 l = beside(at, ivec2(-2, 0));
  vec3 r = beside(at, ivec2(2, 0));
  vec3 u = beside(at, ivec2(0, 2));
  vec3 d = beside(at, ivec2(0, -2));
  // A lamp is bright all round. A hairline is bright along itself only, and dark to one pair of sides.
  float allowed = 2.6 + 3.0 * min(max(peak(l), peak(r)), max(peak(u), peak(d)));
  if (!sound(c)) c = (l + r + u + d) * 0.25;
  c *= min(1.0, min(allowed, 24.0) / max(peak(c), 0.0001));
  gl_FragColor = vec4(c, 1.0);
}`;

export function guardPass(): ShaderPass {
  return new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null } }, vertexShader: VERTEX, fragmentShader: FRAGMENT, depthTest: false, depthWrite: false }));
}
