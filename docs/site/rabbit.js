// The rabbit: its shape, its fur, its face and the way it moves.
//
// Every part is a smooth skin worked out from a few blended ellipsoids. The fur
// is that skin drawn again and again, each time a little further out, with only
// the hairs left in: "shell" fur. It is built facing +x, sitting with its hips
// at the origin, and about one unit long. burrow.js says where it is and what
// is going on; everything about how that looks is here.

import * as T from './vendor/three.min.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const COMBS = 6;                 // strokes the fur remembers
export const FOOT = 0.285;       // from the hips down to the ground

// --------------------------------------------------------------- shapes ----

const blend = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };

function ellipsoid(x, y, z, [cx, cy, cz, rx, ry, rz]) {
  const dx = x - cx, dy = y - cy, dz = z - cz;
  const k0 = Math.hypot(dx / rx, dy / ry, dz / rz);
  const k1 = Math.hypot(dx / (rx * rx), dy / (ry * ry), dz / (rz * rz));
  return k1 < 1e-6 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / k1;
}
const solid = (balls, k) => (x, y, z) => {
  let d = ellipsoid(x, y, z, balls[0]);
  for (let i = 1; i < balls.length; i++) d = blend(d, ellipsoid(x, y, z, balls[i]), k);
  return d;
};

// The point where a ray from the middle leaves the solid.
function cast(sdf, c, d) {
  let t = 1.2;
  for (let i = 0; i < 48; i++) {
    const s = sdf(c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t);
    if (s < 2e-4) break;
    t -= s * 0.85;
  }
  return [c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t];
}

const FACES = [
  [[0, 0, -1], [0, 1, 0], [1, 0, 0]], [[0, 0, 1], [0, 1, 0], [-1, 0, 0]],
  [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[1, 0, 0], [0, 0, 1], [0, -1, 0]],
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]],
];
const unit = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };

// A skin: `at` gives the point for a direction, `coat` its colour, the length
// of its fur and the way the fur lies.
function skin(n, at, coat) {
  const pos = [], nor = [], tint = [], fur = [], flow = [], index = [];
  for (const [u, v, w] of FACES) {
    const base = pos.length / 3;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const a = Math.tan((i / n * 2 - 1) * Math.PI / 4), b = Math.tan((j / n * 2 - 1) * Math.PI / 4);
      const d = unit([0, 1, 2].map((k) => u[k] * a + v[k] * b + w[k]));
      const p = at(d);
      // The normal, from two neighbours.
      const t1 = unit(Math.abs(d[1]) < 0.9 ? [d[2], 0, -d[0]] : [0, -d[2], d[1]]);
      const t2 = [d[1] * t1[2] - d[2] * t1[1], d[2] * t1[0] - d[0] * t1[2], d[0] * t1[1] - d[1] * t1[0]];
      const p1 = at(unit([d[0] + t1[0] * 0.02, d[1] + t1[1] * 0.02, d[2] + t1[2] * 0.02]));
      const p2 = at(unit([d[0] + t2[0] * 0.02, d[1] + t2[1] * 0.02, d[2] + t2[2] * 0.02]));
      const e1 = [p1[0] - p[0], p1[1] - p[1], p1[2] - p[2]], e2 = [p2[0] - p[0], p2[1] - p[1], p2[2] - p[2]];
      let m = unit([e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]);
      if (m[0] * d[0] + m[1] * d[1] + m[2] * d[2] < 0) m = m.map((q) => -q);
      const c = coat(p, m);
      const f = unit(c.flow), along = f[0] * m[0] + f[1] * m[1] + f[2] * m[2];
      pos.push(...p); nor.push(...m); tint.push(...c.tint); fur.push(c.fur);
      flow.push(f[0] - m[0] * along, f[1] - m[1] * along, f[2] - m[2] * along);
      if (i < n && j < n) {
        const q = base + j * (n + 1) + i;
        index.push(q, q + 1, q + n + 2, q, q + n + 2, q + n + 1);
      }
    }
  }
  const g = new T.InstancedBufferGeometry();
  const set = (name, list, size) => g.setAttribute(name, new T.BufferAttribute(new Float32Array(list), size));
  set('position', pos, 3); set('normal', nor, 3); set('aTint', tint, 3); set('aFur', fur, 1); set('aFlow', flow, 3);
  g.setIndex(index);
  return g;
}

// A tile of hairs. Red is how high a hair stands at that spot, green tells hairs
// apart, blue is the tufts they gather in.
function hairs() {
  const N = 512, C = 64, S = N / C;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pts = Array.from({ length: C * C }, () => [rnd(), rnd(), 0.55 + 0.45 * rnd(), rnd()]);
  const tufts = Array.from({ length: 100 }, () => [rnd() * N, rnd() * N]);
  const px = new Uint8Array(N * N * 4);
  const tuft = new Float32Array(64 * 64);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    let best = 1e9;
    for (const [a, b] of tufts) {
      let dx = Math.abs(x * 8 - a), dy = Math.abs(y * 8 - b);
      dx = Math.min(dx, N - dx); dy = Math.min(dy, N - dy);
      best = Math.min(best, dx * dx + dy * dy);
    }
    tuft[y * 64 + x] = 1 - Math.min(1, Math.sqrt(best) / 44);
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const cx = Math.floor(x / S), cy = Math.floor(y / S);
    let high = 0, id = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const q = pts[((cy + j + C) % C) * C + (cx + i + C) % C];
      const dx = (cx + i + q[0]) * S - x, dy = (cy + j + q[1]) * S - y;
      const h = q[2] * (1 - (dx * dx + dy * dy) / (S * S * 0.62));
      if (h > high) { high = h; id = q[3]; }
    }
    const fx = x / 8, fy = y / 8, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
    const tq = (i, j) => tuft[((y0 + j) % 64) * 64 + (x0 + i) % 64];
    const tv = mix(mix(tq(0, 0), tq(1, 0), ax), mix(tq(0, 1), tq(1, 1), ax), ay);
    const o = (y * N + x) * 4;
    px[o] = high * 255; px[o + 1] = id * 255; px[o + 2] = tv * 255; px[o + 3] = 255;
  }
  const tex = new T.DataTexture(px, N, N);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// -------------------------------------------------------------- shaders ----

const lightCode = /* glsl */ `
uniform vec3 uSky, uEarth, uSun, uSunDir, uLamp;
vec3 lit(vec3 n) {
  vec3 l = mix(uEarth, uSky, n.y * .5 + .5);
  float s = clamp(dot(n, uSunDir) * .62 + .38, 0., 1.);
  l += uSun * s * s;
  l += uLamp * clamp(n.z * .6 + .5, 0., 1.);
  return l;
}`;

const furVertex = /* glsl */ `
#define NC ${COMBS}
attribute float aShell, aFur;
attribute vec3 aTint, aFlow;
uniform float uLen, uScale, uTime, uWind, uTall;
uniform vec3 uForce, uBend;
uniform vec4 uComb[NC];       // where a stroke passed, how much is left, how wide
uniform vec2 uCombDir[NC];
varying vec3 vRest, vRestN, vN, vTint, vWorld;
varying float vH;
void main() {
  vec3 p = position;
  vec3 n0 = normal, f0 = aFlow;
  if (uTall > 0.) {           // an ear: it curls forward from where uBend.y says
    float from = uBend.y * uTall, s = max(p.y - from, 0.);
    float k = uBend.x / (uTall - from), a = k * s;
    if (abs(a) > 1e-4) {
      float x = p.x, c = cos(a), q = sin(a);
      p.x = (1. - c) / k + x * c; p.y = from + q / k - x * q;
      n0 = vec3(n0.x * c + n0.y * q, n0.y * c - n0.x * q, n0.z);
      f0 = vec3(f0.x * c + f0.y * q, f0.y * c - f0.x * q, f0.z);
    }
    p.z += uBend.z * pow(clamp(position.y / uTall, 0., 1.), 2.);
  }
  mat3 m = mat3(modelMatrix);
  vec4 wp = modelMatrix * vec4(p, 1.);
  vec3 n = normalize(m * n0);
  vec3 lie = m * f0 / uScale * .85 + uForce + vec3(0., -.28, 0.);
  lie.x += uWind * sin(uTime * 1.6 + wp.x * 2.6 + wp.y * 1.7);
  lie.y += uWind * .5 * sin(uTime * 2.1 + wp.x * 3.1);
  float facing = smoothstep(-.3, .4, n.z);
  for (int i = 0; i < NC; i++) {
    vec2 d = wp.xy - uComb[i].xy;
    float w = uComb[i].z * exp(-dot(d, d) * uComb[i].w) * facing;
    lie += vec3(uCombDir[i] * 2.1, -.7) * w;
  }
  lie -= n * min(dot(lie, n), 0.) * .85;
  vec3 out3 = n * aShell + lie * aShell * aShell;
  out3 *= aShell / max(length(out3), 1e-4);
  wp.xyz += out3 * aFur * uLen * uScale;
  vRest = position; vRestN = normal; vN = n; vTint = aTint; vH = aShell; vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const furFragment = /* glsl */ `
precision highp float;
uniform sampler2D uHairs;
uniform float uDensity, uLod;
uniform vec4 uShade;          // something that stands in the light: place and size
uniform float uShadeK;
varying vec3 vRest, vRestN, vN, vTint, vWorld;
varying float vH;
${lightCode}
void main() {
  vec3 a = abs(vRestN);
  vec2 uv = a.x > a.y && a.x > a.z ? vRest.yz : (a.y > a.z ? vRest.xz + .37 : vRest.xy + .71);
  vec4 t = textureLod(uHairs, uv * uDensity, uLod);
  float alpha = 1.;
  if (vH > .001) {
    float strand = t.r * mix(.62, 1.06, t.b);
    alpha = smoothstep(vH - .08, vH + .12, strand);
    if (alpha < .06) discard;
  }
  vec3 n = normalize(vN);
  vec3 col = vTint * lit(n);
  col *= mix(.90, 1.05, smoothstep(0., .7, vH)) * (.975 + .05 * t.g) * (.96 + .06 * t.b);
  float edge = 1. - clamp(n.z, 0., 1.);
  col += (uSky * .16 + uSun * .10) * edge * edge * vH;
  vec3 ds = vWorld - uShade.xyz;
  col *= 1. - uShadeK * exp(-dot(ds, ds) / (uShade.w * uShade.w));
  gl_FragColor = vec4(clamp(col, 0., 1.), alpha);
}`;

const plainVertex = /* glsl */ `
varying vec3 vN, vP;
varying vec3 vMany;
void main() {
  mat4 m = modelMatrix;
  vMany = vec3(1.);
#ifdef MANY
  m = m * instanceMatrix;
  vMany = instanceColor;
#endif
  vN = normalize(mat3(m) * normal);
  vP = position;
  gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.);
}`;

const wetFragment = /* glsl */ `
precision highp float;
uniform vec3 uColour; uniform float uShine, uAlpha;
varying vec3 vN, vP, vMany;
${lightCode}
void main() {
  vec3 n = normalize(vN);
  float s = pow(max(dot(n, normalize(vec3(-.35, .6, .75))), 0.), 26.);
  gl_FragColor = vec4(clamp(uColour * vMany * lit(n) + s * uShine, 0., 1.), uAlpha);
}`;

// The eye is a ball. Its own +z looks out, so the lids can be drawn on it.
const eyeFragment = /* glsl */ `
precision highp float;
uniform float uLid, uSmile;
uniform vec3 uGlint, uCoat;
uniform vec2 uGaze;
varying vec3 vN, vP;
${lightCode}
void main() {
  vec3 n = normalize(vN), p = normalize(vP);
  float r = length(p.xy - uGaze);
  vec3 brown = mix(vec3(.17, .085, .065), vec3(.50, .27, .15), smoothstep(.25, -.75, p.y));
  vec3 col = mix(vec3(.045, .025, .03), brown, smoothstep(.38, .62, r));
  col = mix(col, vec3(.05, .03, .035), smoothstep(.70, .90, r));
  float a = dot(n, uGlint);
  float b = dot(n, normalize(vec3(-uGlint.x * .5 + .26, uGlint.y - 1.0, uGlint.z + .25)));
  col = mix(col, vec3(1.), smoothstep(.915, .935, a));
  col = mix(col, vec3(1., .96, .92), smoothstep(.972, .984, b) * .8);
  // The lids meet on a line that curves down when it blinks and up when it smiles.
  float line = mix(-.22 + .34 * p.x * p.x, .20 - .62 * p.x * p.x, uSmile);
  float top = mix(1.25, line, uLid) , low = mix(-1.25, line, uLid);
  top = min(top, mix(.86 - .30 * p.x * p.x, 9., uLid * step(.98, uLid)));
  float open = smoothstep(-.03, .03, top - p.y) * smoothstep(-.03, .03, p.y - low);
  vec3 lid = uCoat * mix(lit(n), vec3(1.), .45);
  float lash = 1. - smoothstep(.07, .15, min(abs(p.y - top), abs(p.y - low)));
  lid = mix(lid, vec3(.23, .15, .14), lash);
  gl_FragColor = vec4(clamp(mix(lid, col, open), 0., 1.), 1.);
}`;

// --------------------------------------------------------------- spring ----

class Spring {
  constructor(x = 0, k = 120, c = 15) { this.x = x; this.v = 0; this.k = k; this.c = c; }
  to(target, dt) {
    const n = dt > 0.017 ? 2 : 1, h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += (this.k * (target - this.x) - this.c * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
  set(x) { this.x = x; this.v = 0; return x; }
}

// --------------------------------------------------------------- rabbit ----

const WHITE = [0.985, 0.955, 0.915], SNOW = [1, 0.985, 0.965], PINK = [0.985, 0.70, 0.735], SAND = [0.93, 0.865, 0.80];
const lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

export function makeRabbit() {
  const light = {
    uSky: { value: new T.Vector3(0.755, 0.755, 0.765) }, uEarth: { value: new T.Vector3(0.70, 0.625, 0.615) },
    uSun: { value: new T.Vector3(0.35, 0.325, 0.27) }, uSunDir: { value: new T.Vector3(-0.42, 0.62, 0.66).normalize() },
    uLamp: { value: new T.Vector3(0, 0, 0) },
  };
  const shared = {
    ...light,
    uHairs: { value: hairs() }, uDensity: { value: 1.7 }, uLod: { value: 1 },
    uLen: { value: 1 }, uScale: { value: 1 }, uTime: { value: 0 }, uWind: { value: 0.1 },
    uForce: { value: new T.Vector3() },
    uComb: { value: Array.from({ length: COMBS }, () => new T.Vector4(0, 0, 0, 14)) },
    uCombDir: { value: Array.from({ length: COMBS }, () => new T.Vector2()) },
  };
  const furry = [];
  let shells = 26;
  const shellAttr = () => {
    const a = new Float32Array(shells);
    for (let i = 0; i < shells; i++) a[i] = i / (shells - 1) * 0.97;
    return new T.InstancedBufferAttribute(a, 1);
  };
  let shell = shellAttr();

  const headShade = { value: new T.Vector4(0, 0, 0, 0.3) };
  const bodyShade = { value: new T.Vector4(0, 0, 0, 0.3) };
  function fur(geometry, parent, x, y, z, { shade = bodyShade, dim = 0, tall = 0, bend } = {}) {
    geometry.setAttribute('aShell', shell);
    geometry.instanceCount = shells;
    const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      uniforms: { ...shared, uShade: shade, uShadeK: { value: dim }, uTall: { value: tall }, uBend: bend || { value: new T.Vector3() } },
      vertexShader: furVertex, fragmentShader: furFragment,
      transparent: true, depthWrite: true,       // the shells are drawn from the skin outwards, so they blend in order
    }));
    mesh.position.set(x, y, z);
    mesh.frustumCulled = false;
    parent.add(mesh);
    furry.push(mesh);
    return mesh;
  }
  const wet = (colour, shine = 0, alpha = 1, many = false) => new T.ShaderMaterial({
    defines: many ? { MANY: '' } : {},
    uniforms: { ...light, uColour: { value: new T.Vector3(...colour) }, uShine: { value: shine }, uAlpha: { value: alpha } },
    vertexShader: plainVertex, fragmentShader: wetFragment, transparent: alpha < 1, depthWrite: alpha === 1,
  });
  const put = (geometry, material, parent, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    m.frustumCulled = false;
    parent.add(m);
    return m;
  };
  const group = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
  const ball = new T.SphereGeometry(1, 32, 24);

  // root > turn (which way it faces) > tilt (nose up or down) > the parts.
  const root = new T.Group();
  const turn = group(root), tilt = group(turn);

  // ---- body ----
  const bodySolid = solid([[-0.005, -0.005, 0, 0.292, 0.272, 0.300], [0.15, 0.045, 0, 0.24, 0.236, 0.226], [0.275, 0.06, 0, 0.180, 0.205, 0.186]], 0.12);
  const bodyMesh = fur(skin(18, (d) => cast(bodySolid, [0.14, 0.03, 0], d), (p, n) => {
    const ruff = smooth(0.16, 0.37, p[0]) * smooth(0.35, -0.3, n[1]);
    const belly = smooth(0.1, -0.7, n[1]);
    const back = smooth(0.2, 0.9, n[1]);
    return {
      tint: lerp3(lerp3(WHITE, SAND, back * 0.35), SNOW, Math.max(ruff, belly)),
      fur: mix(0.098 + 0.055 * ruff + 0.02 * belly, 0.045, smooth(-0.75, -0.95, n[1])),
      flow: [-1 + 0.6 * ruff, -0.35 - 0.7 * ruff, 0],
    };
  }), tilt, 0, 0, 0, { shade: headShade, dim: 0.30 });

  const tail = group(tilt, -0.285, 0.055, 0);
  fur(skin(9, (d) => [d[0] * 0.092 - 0.035, d[1] * 0.092 + 0.015, d[2] * 0.092], (p, n) => ({ tint: SNOW, fur: 0.118, flow: [-0.3, 0.6, 0] })), tail, 0, 0, 0);

  // ---- legs ----
  const legSkin = skin(11, (d) => [d[0] * 0.178, d[1] * 0.165, d[2] * 0.100], (p, n) => ({
    tint: WHITE, fur: 0.075, flow: [-1, -0.5, 0],
  }));
  const footSolid = solid([[-0.05, 0, 0, 0.09, 0.050, 0.054], [0.07, -0.004, 0, 0.115, 0.047, 0.062]], 0.05);
  const footSkin = skin(9, (d) => cast(footSolid, [0.02, 0, 0], d), (p, n) => ({
    tint: SNOW, fur: 0.034 * smooth(-1, -0.2, n[1]) + 0.004, flow: [1, 0.1, 0],
  }));
  const legs = [1, -1].map((side) => {
    const leg = group(tilt, 0.03, -0.060, 0.232 * side);
    fur(legSkin, leg, 0, 0, 0);
    const foot = group(leg, 0.08, -0.178, 0.012 * side);
    fur(footSkin, foot, 0, 0, 0, { dim: 0.12 });
    return { leg, foot };
  });
  const armSolid = solid([[0, -0.10, 0, 0.066, 0.14, 0.062], [0.012, -0.21, 0, 0.050, 0.085, 0.050], [0.032, -0.268, 0, 0.064, 0.046, 0.056]], 0.05);
  const armSkin = skin(11, (d) => cast(armSolid, [0.008, -0.15, 0], d), (p, n) => ({
    tint: lerp3(WHITE, SNOW, smooth(-0.15, -0.25, p[1])), fur: mix(0.055, 0.028, smooth(-0.1, -0.25, p[1])), flow: [-0.2, -1, 0],
  }));
  const arms = [1, -1].map((side) => {
    const arm = group(tilt, 0.285, -0.035, 0.100 * side);
    fur(armSkin, arm, 0, 0, 0, { shade: headShade, dim: 0.22 });
    return arm;
  });

  // ---- head ----
  const neck = group(tilt, 0.37, 0.215, 0);
  neck.scale.setScalar(1.26);
  const head = group(neck);
  const headSolid = solid([
    [-0.02, 0.030, 0, 0.212, 0.200, 0.212],
    [0.062, -0.062, 0.100, 0.128, 0.110, 0.112], [0.062, -0.062, -0.100, 0.128, 0.110, 0.112],
    [0.166, -0.070, 0, 0.080, 0.062, 0.088],
  ], 0.075);
  const onHead = (d) => cast(headSolid, [0.02, -0.005, 0], unit(d));
  const eyeDir = (side) => unit([0.70, 0.13, 0.70 * side]);
  const eyeAt = [1, -1].map((side) => onHead(eyeDir(side)));
  fur(skin(20, onHead, (p, n) => {
    const eye = Math.min(...eyeAt.map((e) => Math.hypot(p[0] - e[0], p[1] - e[1], p[2] - e[2])));
    const muzzle = smooth(0.125, 0.215, p[0]) * smooth(0.11, 0.0, p[1]);
    const cheek = smooth(0.03, 0.13, Math.abs(p[2])) * smooth(0.02, -0.09, p[1]) * smooth(0.17, 0.05, p[0]);
    const crown = smooth(0.13, 0.22, p[1]) * smooth(0.1, -0.02, p[0]) * smooth(0.12, 0.02, Math.abs(p[2]));
    const blush = Math.exp(-((p[0] - 0.130) ** 2 + (p[1] + 0.078) ** 2 + (Math.abs(p[2]) - 0.160) ** 2) / 0.0026);
    const round = smooth(0.110, 0.060, eye);
    let len = 0.060 + 0.062 * cheek + 0.075 * crown;
    len = mix(len, 0.017, muzzle);
    len = mix(len, 0.010, smooth(0.112, 0.055, eye));
    let tint = lerp3(lerp3(WHITE, SAND, smooth(0.1, 0.22, p[1]) * 0.25), SNOW, Math.max(muzzle, cheek));
    tint = lerp3(tint, PINK, blush * 0.62);
    tint = lerp3(tint, [0.86, 0.72, 0.67], round * 0.5);
    return { tint, fur: len, flow: [-1, 0.25 - 0.8 * cheek + 0.5 * crown, Math.sign(p[2]) * 0.25 * cheek] };
  }), head, 0, 0, 0);

  // Eyes, each turned to look out of its side of the face.
  const EYE = 0.068;
  const eyeUniforms = { uLid: { value: 0 }, uSmile: { value: 0 }, uGaze: { value: new T.Vector2() } };
  const eyes = [1, -1].map((side, i) => {
    const d = unit([0.76, 0.12, 0.64 * side]), e = eyeAt[i];
    const glint = { value: new T.Vector3(0, 0, 1) };
    const m = put(ball, new T.ShaderMaterial({
      uniforms: { ...light, ...eyeUniforms, uGlint: glint, uCoat: { value: new T.Vector3(1.0, 0.925, 0.90) } },
      vertexShader: plainVertex, fragmentShader: eyeFragment,
    }), head, e[0] - d[0] * 0.034, e[1] - d[1] * 0.034, e[2] - d[2] * 0.034, EYE, EYE * 1.08, EYE);
    const z = new T.Vector3(...d), x = new T.Vector3(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x);
    m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z));
    return { m, glint, axis: z };
  });

  // Nose, mouth and whiskers. The mouth is drawn along the skin of the muzzle.
  const tip = onHead([1, -0.115, 0]);
  const muzzle = group(head);
  const noseSolid = solid([[0, 0.010, 0.017, 0.020, 0.017, 0.021], [0, 0.010, -0.017, 0.020, 0.017, 0.021], [0.002, -0.010, 0, 0.018, 0.018, 0.015]], 0.024);
  const nose = put(skin(9, (d) => cast(noseSolid, [0, 0.002, 0], d), () => ({ tint: PINK, fur: 0, flow: [1, 0, 0] })),
    wet([0.99, 0.62, 0.66], 0.34), muzzle, tip[0] + 0.001, tip[1] + 0.016, 0);
  nose.geometry.instanceCount = 1;
  const lip = wet([0.60, 0.36, 0.36]);
  const tube = (pts, r, mat, parent) => put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 14, r, 6), mat, parent);
  const drawnOn = (y, z, off) => { const p = onHead([1, y, z]); const l = Math.hypot(...p); return p.map((q) => q * (1 + off / l)); };
  tube([drawnOn(-0.17, 0, 0.004), drawnOn(-0.25, 0, 0.004), drawnOn(-0.33, 0, 0.004)], 0.0046, lip, muzzle);
  for (const s of [1, -1]) {
    tube([drawnOn(-0.33, 0, 0.004), drawnOn(-0.39, 0.07 * s, 0.005), drawnOn(-0.38, 0.17 * s, 0.007), drawnOn(-0.30, 0.27 * s, 0.009)], 0.0046, lip, muzzle);
  }
  const hair = wet([0.98, 0.93, 0.90], 0, 0.75);
  const whiskers = [1, -1].map((s) => {
    const w = group(muzzle, 0.175, -0.05, 0.07 * s);
    for (const [a, l] of [[0.15, 0.19], [0.0, 0.215], [-0.15, 0.18]]) {
      tube([[0, a * 0.1, 0], [0.010, a * 0.55 * l * 3, 0.45 * l * s], [-0.055, a * l * 3 - 0.028, l * s]], 0.0021, hair, w);
    }
    return w;
  });
  const inside = put(ball, wet([0.62, 0.24, 0.28]), head, 0.178, -0.125, 0, 0.050, 0.01, 0.042);
  const teeth = [1, -1].map((s) => put(ball, wet([1, 0.985, 0.95], 0.2), head, 0.222, -0.132, 0.0105 * s, 0.008, 0.019, 0.0100));
  const chin = group(head, 0.135, -0.118, 0);
  fur(skin(8, (d) => [d[0] * 0.070, d[1] * 0.040, d[2] * 0.064], (p, n) => ({
    tint: SNOW, fur: 0.030 * smooth(0.7, 0, n[1]) + 0.004, flow: [-1, -0.5, 0],
  })), chin, 0, 0, 0);

  // ---- ears ----
  const TALL = 0.50;
  const earAt = (d) => {
    const y = 0.235 + d[1] * 0.262, t = clamp(y / TALL, 0, 1);
    const wide = 0.064 + 0.056 * Math.sin(Math.PI * Math.min(1, t * 0.98) ** 0.85);
    const z = d[2] * wide * 1.03, r = clamp(Math.abs(d[2]), 0, 1);
    const x = d[0] * (d[0] > 0 ? 0.016 : 0.034);
    return [x + 0.034 * r * r, y, z];     // the edges curl to the front
  };
  const earSkin = skin(14, earAt, (p, n) => {
    const t = p[1] / TALL, wide = 0.064 + 0.056 * Math.sin(Math.PI * Math.min(1, Math.max(0, t) * 0.98) ** 0.85);
    const inside = smooth(-0.05, 0.35, n[0]) * smooth(0.96, 0.66, Math.abs(p[2]) / wide) * smooth(0.97, 0.80, t);
    return {
      tint: lerp3(lerp3(WHITE, SAND, 0.2 * smooth(0.6, 1, t)), PINK, inside * 0.95),
      fur: mix(0.046, 0.009, inside) + 0.045 * smooth(0.22, 0.02, t) * (1 - inside * 0.5),
      flow: [-0.15, 1, 0],
    };
  });
  const ears = [1, -1].map((side) => {
    const ear = group(head, -0.055, 0.165, 0.082 * side);
    const lean = group(ear);
    const bend = { value: new T.Vector3() };
    lean.scale.z = side;
    fur(earSkin, lean, 0, 0, 0, { tall: TALL, bend });
    return { ear, lean, bend, side, back: new Spring(0.2, 90, 9), out: new Spring(0.2, 90, 9), lag: new Spring(0, 60, 5), lagX: new Spring(0, 60, 5) };
  });

  // -------------------------------------------------------------- moving ----

  const S = {                      // everything that settles into place
    tilt: new Spring(0.28, 130, 16), squash: new Spring(1, 240, 15),
    facing: new Spring(-2.2, 90, 15), yaw: new Spring(0, 110, 16), pitch: new Spring(0, 120, 16), roll: new Spring(0, 90, 13),
    armL: new Spring(0, 190, 19), armR: new Spring(0, 190, 19),
    jaw: new Spring(0, 420, 28), lid: new Spring(0, 500, 38), smile: new Spring(0, 200, 26), body: new Spring(0, 80, 14),
    fx: new Spring(0, 70, 8), fy: new Spring(0, 70, 8), fat: new Spring(0, 30, 9),
  };
  const prev = { x: 0, y: 0, vx: 0, vy: 0, yaw: 0, ready: false };
  let clock = 0, blinkAt = 2, twitchAt = 1.5, twitchEar = 0, combNext = 0;
  const combs = Array.from({ length: COMBS }, () => ({ x: 0, y: 0, k: 0 }));
  const q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion(), q4 = new T.Quaternion();
  const X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
  const v1 = new T.Vector3();

  // A stroke through the fur: where, and which way, in the scene's units.
  function comb(x, y, dx, dy) {
    const l = Math.hypot(dx, dy);
    if (l < 1e-4) return;
    combs[combNext] = { x: x - root.position.x, y: y - root.position.y, k: 1 };
    shared.uCombDir.value[combNext].set(dx / l, dy / l);
    combNext = (combNext + 1) % COMBS;
  }

  // s says what is going on: where it looks, what it does, and how much of it.
  function update(dt, s) {
    clock += dt;
    const still = s.still;
    const go = (name, value) => (still ? S[name].set(value) : S[name].to(value, dt));
    const wave = (speed, off = 0) => Math.sin(clock * speed + off);
    const { sit, dig, down, up, pet, hop } = s;
    const run = down + up;
    const act = s.act, at = s.actT ?? 0;               // what it is up to, and how far along, 0..1
    const mid = Math.sin(Math.PI * clamp(at, 0, 1));   // in and out of an act
    const hold = smooth(0, 0.18, at) * smooth(1, 0.82, at);
    const is = (name) => (act === name ? hold : 0);

    // --- body ---
    const stand = Math.max(is('periscope'), s.reach);
    const flop = s.sleep;
    let tiltTo = 0.28 + 0.75 * stand + 0.42 * s.eat - 0.24 * flop - 0.32 * is('sniff') + 0.42 * is('groom') + 0.18 * pet + 0.25 * is('scratch');
    tiltTo = sit * tiltTo + (dig + down) * (-Math.PI / 2 + s.slope) + up * (Math.PI / 2 - s.slope);
    tiltTo += hop.lean;
    if (still) S.tilt.set(tiltTo);
    const t = go('tilt', tiltTo);
    tilt.rotation.z = t + s.flip;
    const pivot = 0.2 * (1 - sit);                      // turns about its middle when it is not sitting
    tilt.position.set(-Math.cos(t) * pivot, -Math.sin(t) * pivot, 0);

    const breath = still ? 0 : wave(flop > 0.5 ? 1.5 : 2.6) * (0.012 + 0.014 * flop);
    const sq = go('squash', 1 - 0.10 * flop - hop.press - 0.05 * pet);
    const fat = go('fat', s.fat);
    root.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)).multiplyScalar(s.size);
    bodyMesh.scale.set(1 + breath * 0.4, 1 + breath + fat * 0.07, 1 + breath + fat * 0.16);

    const f = go('facing', s.facing);
    turn.rotation.y = f + s.spin;
    const shakeNow = act === 'shake' ? mid * wave(50) : 0;
    turn.rotation.x = sit * (shakeNow * 0.2 + pet * 0.07 * wave(4));
    // Going down, it rolls from side to side, so both sides of it are seen.
    const rollBody = go('body', (dig + run) * (0.45 * wave(2.3) - 0.35));
    tilt.rotation.x = rollBody;
    tilt.position.y += sit * -0.05 * flop;

    // --- head: it stays level while the body tilts ---
    const nod = is('groom') * (0.12 * wave(13) - 0.42) + is('sniff') * (-0.5 + 0.06 * wave(16)) + s.eat * 0.05 * wave(19)
      + is('yawn') * 0.42 + is('sneeze') * (at < 0.45 ? 0.45 : -0.55);
    const yaw = go('yaw', sit * (s.yaw * (1 - flop) + is('periscope') * 0.85 * Math.sin(at * TAU * 1.2) + shakeNow * 0.5));
    const pitch = go('pitch', sit * (s.pitch * (1 - flop) * (1 - pet * 0.8) + nod + 0.16 * pet - 0.30 * flop) + dig * (0.18 + 0.10 * wave(17)) + down * 0.1 + up * 0.05);
    const roll = go('roll', sit * (s.roll + is('scratch') * 0.55 + pet * 0.20 * wave(1.9) + 0.10 * flop) + shakeNow * 0.5);
    const level = -t * sit;
    head.quaternion.copy(q1.setFromAxisAngle(Z, level)).multiply(q2.setFromAxisAngle(Y, yaw)).multiply(q3.setFromAxisAngle(Z, pitch)).multiply(q4.setFromAxisAngle(X, roll));
    const tall = sit * smooth(0.3, 1.1, t);              // sitting up, the chest would push into the chin
    neck.position.set(0.37 + 0.13 * tall, 0.215 - 0.19 * tall - 0.12 * flop - 0.03 * is('sniff'), 0);

    // --- legs ---
    const beg = Math.max(stand * 0.9, s.eat, is('groom'));
        const nibble = s.eat * 0.07 * wave(19);
    const upArm = 1.30 * s.eat + 0.95 * stand * (1 - s.eat) + (2.1 + 0.32 * wave(13)) * is('groom');
    const step = hop.air * 0.9;
    arms.forEach((arm, i) => {
      const scoop = Math.sin(clock * 22 + i * Math.PI);
      const z = sit * (mix(-t, upArm - t + nibble, clamp(beg, 0, 1)) + 0.5 * flop) + dig * (1.25 + 0.95 * scoop) + run * (0.5 + 0.75 * Math.sin(clock * 13 + i * 2.2)) + step;
      arm.rotation.z = still ? z : S[i ? 'armR' : 'armL'].to(z, dt);
      arm.rotation.y = (i ? -1 : 1) * 0.36 * clamp(s.eat, 0, 1);
      arm.position.x = 0.285 + 0.10 * s.eat + 0.04 * stand + 0.21 * is('groom');
      arm.position.y = -0.035 + 0.05 * is('groom');
    });
    legs.forEach(({ leg, foot }, i) => {
      const side = i ? -1 : 1;
      const kick = dig * (0.35 + 0.45 * Math.sin(clock * 15 + i * Math.PI)) + run * (0.4 + 0.65 * Math.sin(clock * 13 + 2.6 + i * 1.4));
      const scratching = i === 0 ? is('scratch') : 0;
      leg.rotation.z = sit * -t * (1 - scratching) + scratching * (1.35 + 0.34 * wave(52)) - kick - hop.air * 1.05;
      leg.rotation.x = side * -0.10 * scratching;
      leg.position.set(0.03 + 0.17 * scratching, -0.060 + 0.13 * scratching, (0.232 + 0.03 * scratching) * side);
      foot.rotation.z = -hop.air * 0.55 - kick * 0.4 + scratching * 0.4;
    });
    // Sitting up, the rump would sink into the ground: lift it by as much.
    const rise = 0.10 * sit * smooth(0.3, 1.0, t);
    bodyMesh.position.set(Math.sin(t) * rise, Math.cos(t) * rise, 0);
    tail.position.set(-0.285 + bodyMesh.position.x, 0.055 + bodyMesh.position.y, 0);
    tail.rotation.z = 0.2 * pet * wave(17) + dig * 0.3 * wave(26) + s.glad * 0.35 * wave(24);
    tail.rotation.y = s.glad * 0.4 * wave(21);

    // --- face ---
    if (clock > blinkAt) blinkAt = clock + (Math.random() < 0.18 ? 0.28 : 1.8 + Math.random() * 3.4);
    const blink = !still && blinkAt - clock < 0.11 ? 1 : 0;
    const shut = Math.max(blink, smooth(0.35, 0.8, pet), smooth(0.4, 0.8, flop), is('groom'), is('yawn'), act === 'sneeze' && at > 0.4 ? 1 : 0, is('scratch'), s.eat * smooth(0.55, 0.9, wave(2.2)));
    const smile = Math.max(pet, s.glad, is('scratch'), s.eat * 0.9);
    eyeUniforms.uLid.value = clamp(go('lid', shut), 0, 1);
    eyeUniforms.uSmile.value = clamp(go('smile', smile), 0, 1);
    eyeUniforms.uGaze.value.set(clamp(s.yaw * -0.05, -0.1, 0.1), clamp(s.pitch * 0.16, -0.12, 0.12));
    const quick = 9 + 10 * s.reach + 9 * is('sniff');
    const twitch = still ? 0 : wave(quick) * (0.6 + 0.4 * wave(1.3));
    nose.scale.set(1, 1 + 0.10 * twitch, 1 + 0.07 * twitch);
    nose.position.y = tip[1] + 0.018 + 0.0035 * twitch;
    whiskers.forEach((w, i) => { w.rotation.y = (i ? 1 : -1) * 0.07 * twitch; w.rotation.z = 0.05 * twitch; });
    const chew = s.eat * (0.55 + 0.45 * wave(19));
    const jaw = go('jaw', Math.max(chew * 0.75, is('yawn') * 1.25, s.open));
    inside.visible = jaw > 0.05;
    inside.scale.y = 0.006 + 0.036 * jaw;
    inside.position.y = -0.122 - 0.018 * jaw;
    chin.position.set(0.140 + 0.006 * jaw, -0.112 - 0.056 * jaw, s.eat * 0.008 * wave(9.5));
    chin.rotation.z = -0.25 * jaw;
    for (const m of teeth) m.visible = jaw > 0.22;

    // --- springs that trail behind: ears and fur ---
    const px = root.position.x, py = root.position.y;
    if (!prev.ready) { prev.x = px; prev.y = py; prev.ready = true; }
    const vx = dt > 0 ? clamp((px - prev.x) / dt, -9, 9) : 0, vy = dt > 0 ? clamp((py - prev.y) / dt, -9, 9) : 0;
    const turned = f + s.spin + yaw - prev.yaw;
    const spun = dt > 0 ? clamp((turned - TAU * Math.round(turned / TAU)) / dt, -9, 9) : 0;
    prev.x = px; prev.y = py; prev.yaw = f + s.spin + yaw;
    if (clock > twitchAt) { twitchAt = clock + 1.4 + Math.random() * 3; twitchEar = Math.random() < 0.5 ? 0 : 1; }
    const flick = still ? 0 : Math.max(0, 1 - Math.abs(twitchAt - clock - 0.3) / 0.14);
    const forward = Math.cos(f) * vx;
    ears.forEach((e, i) => {
      const listening = Math.max(s.perk, is('periscope'), s.reach);
      const back = sit * mix(0.34, 0.04, listening) + pet * 1.05 + flop * 1.25 + dig * 1.7 + run * 1.75 + is('groom') * 0.55 + s.eat * 0.30
        + (i === twitchEar ? flick * 0.35 : 0) + clamp(forward * 0.10, -0.2, 0.6) + clamp(-vy * 0.05, -0.35, 0.35) * sit + is('sneeze') * 0.5;
      const out = 0.20 + 0.16 * flop + 0.22 * pet + (i === 0 ? s.yaw : -s.yaw) * 0.05 + shakeNow * (i ? 0.7 : -0.7) + s.glad * 0.08 * wave(20);
      const b = still ? e.back.set(back) : e.back.to(back, dt);
      const o = still ? e.out.set(out) : e.out.to(out, dt);
      e.ear.rotation.set(0, 0, 0);
      e.ear.quaternion.copy(q1.setFromAxisAngle(Z, b)).multiply(q2.setFromAxisAngle(X, o * e.side)).multiply(q3.setFromAxisAngle(Y, -0.62 * e.side));
      // The tips are late: they swing on after the head has stopped.
      const lag = still ? 0 : e.lag.to(clamp(-e.back.v * 0.035 - vy * 0.02 * sit - forward * 0.02, -0.22, 0.22), dt);
      const lagX = still ? 0 : e.lagX.to(clamp(-e.out.v * 0.03 + spun * 0.02 * e.side, -0.2, 0.2), dt);
      e.bend.value.set(mix(i ? 1.75 : 0.22, i ? 0.45 : 0.05, listening) * (1 - 0.5 * (dig + run)) + lag * 4, i ? 0.42 : 0.2, lagX * 0.6);
    });

    const fx = still ? 0 : S.fx.to(clamp(-vx * 0.22 + spun * 0.10, -1.2, 1.2), dt);
    const fy = still ? 0 : S.fy.to(clamp(-vy * 0.16, -1.1, 1.1), dt);
    shared.uForce.value.set(fx + shakeNow * 0.9, fy, 0);
    shared.uTime.value = clock;
    shared.uWind.value = still ? 0 : s.wind;
    shared.uScale.value = s.size;
    combs.forEach((c, i) => {
      c.k *= Math.exp(-dt * 1.1);
      shared.uComb.value[i].set(px + c.x, py + c.y, c.k > 0.02 ? c.k : 0, 13 / (s.size * s.size));
    });

    // Shade under the head and against the body, and the light in its eyes.
    root.updateMatrixWorld(true);
    head.getWorldPosition(v1);
    headShade.value.set(v1.x, v1.y - 0.10 * s.size, v1.z, 0.27 * s.size);
    bodyMesh.getWorldPosition(v1);
    bodyShade.value.set(v1.x, v1.y, v1.z, 0.26 * s.size);
    for (const e of eyes) {
      v1.copy(e.axis).transformDirection(head.matrixWorld);
      e.glint.value.set(v1.x * 0.8 - 0.26, v1.y * 0.8 + 0.42, Math.max(v1.z, 0.1) * 0.8 + 0.42).normalize();
    }
  }

  const point = (parent, x, y, z) => (out) => parent.localToWorld(out.set(x, y, z));
  return {
    root, head, update, comb, light, wet,
    paws: arms.map((arm) => point(arm, .032, -.268, 0)),
    mouth: point(head, 0.225, -0.105, 0),
    brow: point(head, 0.02, 0, 0),
    rump: point(tilt, -0.33, 0.07, 0),
    // Fewer shells for a slow machine; hairs to suit the size on the screen.
    quality(n) {
      shells = n; shell = shellAttr();
      for (const m of furry) { m.geometry.setAttribute('aShell', shell); m.geometry.instanceCount = n; }
    },
    pixels(perUnit) {
      const d = perUnit > 260 ? 1.7 : perUnit > 150 ? 1.25 : 0.8;
      shared.uDensity.value = d;
      shared.uLod.value = Math.max(0, Math.log2(512 * d / perUnit));
    },
    get shells() { return shells; },
  };
}

export const REST = {
  still: false, sit: 1, dig: 0, down: 0, up: 0, slope: 0, pet: 0, sleep: 0, eat: 0, reach: 0, glad: 0, open: 0, perk: 0, fat: 0,
  act: null, actT: 0, facing: -2.2, spin: 0, flip: 0, yaw: 0, pitch: 0, roll: 0, size: 1.35, wind: 0.1,
  hop: { air: 0, lean: 0, press: 0 },
};
