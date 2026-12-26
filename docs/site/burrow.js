// The landing page's scene: a cut through the ground, and a rabbit that digs
// down it as the page scrolls. One world unit is `ppu` pixels, the ground line
// is y = 0, and the tunnel's centre at the surface is x = 0. The rabbit itself
// is in rabbit.js.

import * as T from './vendor/three.min.js';
import { makeRabbit, REST, FOOT } from './rabbit.js';

// ---------------------------------------------------------------- page ----

for (const button of document.querySelectorAll('.copy')) {
  button.addEventListener('click', async () => {
    const text = button.parentElement.querySelector('code').textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select the line and copy it';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 2400);
  });
}

// Claude Code or Codex: one of the two install lines shows at a time.
const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
const choose = (tab) => {
  for (const t of tabs) {
    t.setAttribute('aria-selected', String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
  }
};
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => choose(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const next = tabs[(i + 1) % tabs.length];
    choose(next); next.focus();
  });
});

// --------------------------------------------------------------- maths ----

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;

const RADIUS = 0.73;      // of the tunnel
const BRANCHES = 14;
const POCKETS = 8;        // holes the visitor has dug

const canvas = document.getElementById('burrow');
const stillOnly = matchMedia('(prefers-reduced-motion: reduce)');

const L = {               // layout, filled by measure()
  W: 1, H: 1, ppu: 130, wide: true, tunnelPx: 0, groundPx: 0,
  den: 40, total: 42, amp: 0.6, textX: -1e4, line: 0.5,
  end: 0, extra: 0, lastScroll: 0,
};

// Where the tunnel is at depth d. The shader has the same function.
function pathX(d) {
  const k = smooth(0, 3, d) * (1 - smooth(L.den - 3, L.den, d));
  return k * L.amp * (0.62 * Math.sin(d * 0.55) + 0.38 * Math.sin(d * 0.23 + 1.3))
    + L.end * smooth(L.den - 5.5, L.den - 1, d);
}

// ---------------------------------------------------------------- soil ----

const soilFragment = /* glsl */ `
precision highp float;
#define NB ${BRANCHES}
#define NP ${POCKETS}
uniform vec2 uOrigin;
uniform float uInv, uTime, uDig, uTotal, uAmp, uR, uDenD, uTextX, uGlow, uEnd;
uniform vec2 uRabbit;
uniform vec3 uPerch;        // the ledge it sits on: place, and how much of it there is
uniform vec3 uMouse;        // where the pointer is, and how much it counts
uniform vec3 uPk[NP];       // a pocket's place and radius
uniform vec3 uDen;          // rx, ry, how far dug
uniform vec4 uBrA[NB];      // a branch runs from xy to zw
uniform vec3 uBrP[NB];      // its radius, its end chamber, how far dug

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = .5, s = 0.;
  for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.03 + 17.; a *= .5; }
  return s / .875;
}
// Nearest point of a scattered grid: distance, two random numbers, and the way to it.
vec3 cells(vec2 p, out vec2 to) {
  vec2 i = floor(p), f = fract(p);
  float best = 9.; vec2 id = vec2(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = vec2(hash(i + g), hash(i + g + 31.7));
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < best) { best = d; id = i + g; to = r; }
  }
  return vec3(sqrt(best), hash(id + 3.1), hash(id + 9.7));
}

float pathX(float d) {
  float k = smoothstep(0., 3., d) * (1. - smoothstep(uDenD - 3., uDenD, d));
  return k * uAmp * (.62 * sin(d * .55) + .38 * sin(d * .23 + 1.3))
    + uEnd * smoothstep(uDenD - 5.5, uDenD - 1., d);
}
// Two hollows that run into each other, with the corners worn round.
float merge(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}
// A side tunnel: wide where it leaves, bent on its way, and it opens into a room
// with a low arched roof and an even floor.
float sideTunnel(vec2 p, vec2 a, vec2 b, float r, float room, float turn) {
  vec2 pa = p - a, ba = b - a;
  float l = max(length(ba), 1e-3), h = clamp(dot(pa, ba) / (l * l), 0., 1.);
  vec2 bow = vec2(-ba.y, ba.x) / l * turn * min(.34, l * .13) * sin(h * 3.1416);
  float way = length(pa - ba * h - bow) - r * (1. + .7 * exp(-h * l * 1.1) - .12 * sin(h * 3.1416));
  vec2 q = p - b;
  float hall = length(q * vec2(.80, 1.02)) - room * 1.06;
  float ground = -q.y - room * .74;
  float k = max(room * .55, 1e-3), e = max(k - abs(hall - ground), 0.) / k;
  hall = max(hall, ground) + e * e * k * .25;
  return room > .01 ? merge(way, hall, .5 * room + .1) : way;
}

// Signed distance to everything that has been dug. Negative is inside.
float dug(vec2 p) {
  float d = -p.y, t = 1e3;
  if (uDig > .001) {
    float dc = clamp(d, 0., uDig);
    float px = pathX(dc);
    float slope = (pathX(dc + .05) - pathX(dc - .05)) / .1;
    vec2 q = vec2(p.x - px, d - dc);
    float dist = (d >= 0. && d <= uDig) ? abs(q.x) / sqrt(1. + slope * slope) : length(q);
    t = dist - uR * smoothstep(0., .7, uDig);
  }
  for (int i = 0; i < NB; i++) {
    vec3 pr = uBrP[i];
    if (pr.z <= 0.) continue;
    vec2 a = uBrA[i].xy, b = mix(a, uBrA[i].zw, pr.z);
    t = merge(t, sideTunnel(p, a, b, pr.x, pr.y * smoothstep(.45, 1., pr.z), i % 2 == 0 ? 1. : -1.), .42);
  }
  for (int i = 0; i < NP; i++) {
    if (uPk[i].z > 0.) t = min(t, length(p - uPk[i].xy) - uPk[i].z);
  }
  if (uDen.z > 0.) {
    vec2 c = vec2(uEnd, -uDenD - uDen.y * .35);
    vec2 r = uDen.xy * uDen.z;
    t = min(t, (length((p - c) / r) - 1.) * min(r.x, r.y));
  }
  if (uPerch.z > .02) {
    vec2 q = p - uPerch.xy;
    float ledge = max((length(q / (vec2(1.72, .62) * uPerch.z)) - 1.) * .3, q.y + .03 * sin(q.x * 9.));
    t = max(t, -ledge);
  }
  return t;
}

vec3 layers(float d, vec2 p) {
  float t = clamp(d / uTotal + (fbm(p * vec2(.16, .5)) - .5) * .09, 0., 1.);
  vec3 c = vec3(.200, .141, .110);
  c = mix(c, vec3(.300, .192, .143), smoothstep(.01, .08, t));
  c = mix(c, vec3(.373, .231, .168), smoothstep(.14, .30, t));
  c = mix(c, vec3(.300, .225, .222), smoothstep(.40, .52, t));
  c = mix(c, vec3(.190, .166, .230), smoothstep(.60, .74, t));
  c = mix(c, vec3(.094, .080, .168), smoothstep(.84, 1., t));
  return c;
}

// The same light falls across the distant ridges and the nearby grass.
vec3 meadow(vec2 p, float ground, float mouth) {
  vec2 sun = p - vec2(-.65, 3.65);
  float light = exp(-dot(sun, sun) * .27);
  vec3 sky = mix(vec3(1., .927, .778), vec3(.61, .825, .867), smoothstep(.7, 6., p.y));
  float cloud = fbm(p * vec2(.45, 1.15) + vec2(uTime * .012, 3.));
  sky = mix(sky, vec3(1., .988, .935), smoothstep(.4, .76, cloud) * .67);
  sky = mix(sky, vec3(1., .956, .795), light * .85);
  sky += vec3(.085, .065, .045) * exp(-dot(sun, sun) * 2.);

  float dapple = fbm(p * vec2(3., 6.));
  float farHill = 1.12 + .38 * sin(p.x * .58 + 1.) + .3 * fbm(vec2(p.x * 1.3, 5.));
  vec3 farColour = mix(vec3(.94, .902, .689), vec3(.55, .733, .615),
    smoothstep(0., .68, farHill - p.y + dapple * .19));
  sky = mix(sky, farColour, smoothstep(-.13, .13, farHill - p.y));
  float hill = .54 + .23 * sin(p.x * .9 + 4.) + .25 * dapple;
  vec3 field = mix(vec3(.855, .878, .505), vec3(.378, .626, .392),
    smoothstep(-.12, .66, hill - p.y + .36 * (dapple - .5)));
  sky = mix(sky, field, smoothstep(-.062, .08, hill - p.y));
  sky += .075 * (dapple - .5) + .09 * light;

  float h = p.y - ground;
  if (h > .64) return sky;
  // Small patches of buttercups and pale seed heads behind the front tufts.
  vec2 to;
  vec3 bud = cells(p * vec2(7., 8.), to);
  float blossom = smoothstep(.08, .28, h) * (1. - smoothstep(.34, .64, h));
  sky = mix(sky, mix(vec3(1., .78, .29), vec3(1., .99, .85), bud.z),
    blossom * step(.56, bud.y) * (1. - smoothstep(.035, .24, bud.x)) * (1. - mouth));

  float dx = p.x - uMouse.x;
  float push = uMouse.z * dx * exp(-dx * dx * 2.2 - uMouse.y * uMouse.y * .9);
  float wind = push * 3.4 + .21 * sin(uTime * 1.3 + p.x * .9);
  for (int i = 0; i < 2; i++) {
    float row = float(i);
    float bx = (p.x - h * (wind + .74 * (dapple - .5) + .26 - .51 * row)) * (16. + 6. * row);
    float seed = hash(vec2(floor(bx), row));
    float lean = 2. * fract(bx) - 1.;
    float height = (.11 + .22 * seed + .2 * (dapple - .5)) * (1. - .42 * row);
    float blade = height * (1. - lean * lean * .72) * (1. - mouth);
    vec3 grass = mix(vec3(.245, .428, .225), vec3(.829, .877, .418),
      clamp(h * 2.25 + .22 * seed + .18 * dapple - .1 * row, 0., 1.));
    sky = mix(sky, grass, (1. - smoothstep(blade - .035, blade + .035, h)) * (1. - mouth));
  }
  return sky;
}

void main() {
  vec2 p = uOrigin + gl_FragCoord.xy * uInv;
  float px = uInv * 1.5;
  float d = -p.y;
  float ground = .05 * sin(p.x * 1.3 + .5) + .03 * sin(p.x * 3.7);
  // Loose soil builds up alongside the entrance as the rabbit digs.
  float mound = smoothstep(0., 5., uDig) * (1. - smoothstep(.0, .74, abs(p.x + 1.48)));
  ground += mound * (.15 + .13 * noise(vec2(p.x * 9., 3.)));
  float mouthR = uR * smoothstep(0., .7, uDig);
  float mouth = step(.001, uDig) * (1. - smoothstep(mouthR - .1, mouthR + .12, abs(p.x)));
  vec3 sky = vec3(0.);
  if (p.y > ground - .1) {
    sky = meadow(p, ground, mouth);
    if (p.y > ground + .085) {
      gl_FragColor = vec4(sky + .016 * (hash(floor(p * 108.)) - .5), 1.);
      return;
    }
  }
  vec3 col;

  // Soil.
  vec3 soil = layers(d, p);
  float crumb = fbm(p * 16.);
  float clod = fbm(p * vec2(2.8, 4.) + crumb * .18);
  float quiet = mix(.15, 1., smoothstep(uTextX - .2, uTextX + .8, p.x));
  soil *= mix(1., .68 + .46 * clod + .24 * crumb, .38 + .62 * quiet);
  soil += vec3(.13, .075, .039) * smoothstep(.38, .82, clod) * quiet;
  soil += vec3(.13, .067, .026) * exp(-abs(d) * 1.6);
  // Fine roots taper as they descend from the turf.
  if (d < .65) {
    float root = p.x * 4. + .55 * clod + .21 * crumb;
    float rootLength = .16 + .46 * hash(vec2(floor(root), 7.));
    float width = .06 * (1. - smoothstep(.0, rootLength, d));
    soil += vec3(.15, .106, .058) * (1. - smoothstep(.0, width + .025, abs(fract(root) - .5))) * width * 16.;
  }

  // Stones, fewer where the text is.
  vec2 to;
  vec3 st = cells(p * 1.7, to);
  float stoneR = (.045 + .17 * st.z) * (1. + .3 * (noise(p * 9.) - .5));
  if (st.y > .73) {
    float edge = (1. - smoothstep(stoneR * .55, stoneR + .035, st.x)) * quiet;
    vec3 stone = mix(soil * 1.15, vec3(.34, .32, .32), .25);
    stone *= 1. + .48 * dot(to, vec2(.7, -.7)) / stoneR;
    soil = mix(soil, stone, edge);
  }
  // Far down the grains catch a little light.
  vec3 sp = cells(p * 5.3, to);
  float deep = smoothstep(.55, .9, d / uTotal);
  float twinkle = .6 + .4 * sin(uTime * 1.7 + sp.z * 40.);
  soil += deep * step(.93, sp.y) * smoothstep(.07, .0, sp.x) * twinkle * vec3(.75, .8, 1.);

  vec2 pw = p + .16 * (vec2(noise(p * 2.7), noise(p * 2.7 + 9.3)) - .5);
  float sd = dug(pw) + .082 * (crumb - .5) + .14 * (clod - .5);
  vec2 dr = p - uRabbit;
  float glow = uGlow * exp(-dot(dr, dr) / 4.5);
  vec3 warm = vec3(1., .82, .58);
  vec2 dm = p - uMouse.xy;
  float torch = uMouse.z * exp(-dot(dm, dm) / 1.3) * smoothstep(.0, .6, d);

  // The rounded rim catches light on its upper face and shades the recess.
  float rim = exp(-abs(sd - .085) * 6.);
  float facing = clamp(dFdy(sd) / uInv, -1., 1.);
  vec3 wall = soil * (1. - .36 * exp(-abs(sd) * 3.) + rim * (.42 - .38 * facing));
  wall += warm * rim * .052;
  wall += warm * (glow * .2 + torch * .11);
  wall *= mix(.60, 1., smoothstep(uTextX - .3, uTextX + 1.2, p.x));
  wall *= mix(.72, 1., smoothstep(.0, .4, d));

  vec3 hollow = soil * .38 + vec3(.80, .92, .90) * .32 * exp(-max(d, 0.) * .55);
  hollow *= .39 + .61 * (1. - smoothstep(-.46, .0, sd));
  hollow += warm * (glow * .36 + torch * .2);

  col = mix(hollow, wall, smoothstep(-.045 - px, .038 + px, sd));

  // A ragged, moss-covered lip joins the grass to the cut earth.
  float lip = ground - p.y + .09 * (crumb - .5);
  vec3 moss = mix(vec3(.32, .46, .205), soil, smoothstep(.0, .14, lip));
  col = mix(moss, col, max(max(mouth, mound), smoothstep(.06, .23, lip)));
  col = mix(col, sky, (1. - mouth) * (1. - smoothstep(-.018, .035, lip)));
  col += .025 * (hash(floor(p * 108.)) - .5);
  gl_FragColor = vec4(col, 1.);
}`;

const soilVertex = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 1., 1.); }`;

// --------------------------------------------------------------- scene ----

let renderer;
try {
  renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch {
  renderer = null;        // the CSS background stays
}

if (renderer) start();

function start() {
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
  camera.position.z = 20;

  const uniforms = {
    uOrigin: { value: new T.Vector2() }, uInv: { value: 1 }, uTime: { value: 0 },
    uDig: { value: 0 }, uTotal: { value: 40 }, uAmp: { value: 0.6 }, uR: { value: RADIUS },
    uDenD: { value: 40 }, uTextX: { value: -1e4 }, uGlow: { value: 0 },
    uRabbit: { value: new T.Vector2() }, uDen: { value: new T.Vector3(2.1, 1.3, 0) },
    uEnd: { value: 0 }, uMouse: { value: new T.Vector3() }, uPerch: { value: new T.Vector3() },
    uPk: { value: Array.from({ length: POCKETS }, () => new T.Vector3()) },
    uBrA: { value: Array.from({ length: BRANCHES }, () => new T.Vector4()) },
    uBrP: { value: Array.from({ length: BRANCHES }, () => new T.Vector3()) },
  };
  const soil = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({ uniforms, vertexShader: soilVertex, fragmentShader: soilFragment, depthTest: false, depthWrite: false }),
  );
  soil.frustumCulled = false;
  soil.renderOrder = -1;
  scene.add(soil);

  const rabbit = makeRabbit();
  scene.add(rabbit.root);

  const flat = new T.PlaneGeometry(1, 1);
  const ball = new T.SphereGeometry(0.5, 24, 16);
  const at = (mesh, parent, x = 0, y = 0, z = 0) => { mesh.position.set(x, y, z); parent.add(mesh); return mesh; };

  // A picture drawn on a canvas, as a texture.
  function drawn(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }
  const picture = (tex, opacity = 1) => new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity });
  const halo = drawn(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  });
  const glowOf = (colour, opacity) => { const m = picture(halo, opacity); m.color.set(colour); return m; };

  // ----------------------------------------------------- dirt and crumbs ----

  const DIRT = 130;
  // Deform the same way at shared vertices so the crumbs have no cracks.
  const lump = new T.IcosahedronGeometry(1, 2);
  const surface = lump.attributes.position;
  for (let i = 0; i < surface.count; i++) {
    const x = surface.getX(i), y = surface.getY(i), z = surface.getZ(i);
    const r = 1 + .16 * Math.sin(4*x + 3*y) * Math.cos(5*z - y) + .09 * Math.sin(8*y + 7*z);
    surface.setXYZ(i, r*x, r*y, r*z);
  }
  lump.computeVertexNormals();
  // Blend the small facets into the rounded overall shape.
  const normals = lump.attributes.normal;
  const radial = new T.Vector3(), face = new T.Vector3();
  for (let i = 0; i < surface.count; i++) {
    radial.fromBufferAttribute(surface, i).normalize();
    face.fromBufferAttribute(normals, i).lerp(radial, .65).normalize();
    normals.setXYZ(i, face.x, face.y, face.z);
  }
  const dirt = new T.InstancedMesh(lump, rabbit.wet([1, 1, 1], 0, 1, true), DIRT);
  dirt.instanceMatrix.setUsage(T.DynamicDrawUsage);
  dirt.frustumCulled = false;
  scene.add(dirt);
  const clods = Array.from({ length: DIRT }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, life: 0, size: 0, spin: 0, fall: 9 }));
  const dummy = new T.Object3D();
  const tint = new T.Color();
  let nextClod = 0, lastScoop = -1, flying = 0;
  for (let i = 0; i < DIRT; i++) { dummy.scale.setScalar(0); dummy.updateMatrix(); dirt.setMatrixAt(i, dummy.matrix); dirt.setColorAt(i, tint.setRGB(0.4, 0.3, 0.2)); }

  const LAYERS = [[0, 0x33241c], [0.08, 0x4d3124], [0.3, 0x5f3b2b], [0.52, 0x4d3939], [0.74, 0x302a3b], [1, 0x18142b]]
    .map(([t, c]) => [t, [(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255]]);
  function soilColour(d) {
    const t = clamp(d / L.total, 0, 1);
    let i = 1;
    while (i < LAYERS.length - 1 && LAYERS[i][0] < t) i++;
    const [t0, a] = LAYERS[i - 1], [t1, b] = LAYERS[i], k = clamp((t - t0) / (t1 - t0), 0, 1);
    return [0, 1, 2].map((j) => mix(a[j], b[j], k) * 1.57);
  }
  function toss(x, y, vx, vy, z, colour, size = 1, fall = 9) {
    const c = clods[nextClod];
    const mass = Math.random() ** 2;
    Object.assign(c, { x, y, z, vx, vy, fall, tunnel: false,
      life: .32 + .35 * mass + .22 * Math.random(), spin: Math.random() * TAU,
      roll: (Math.random() - .5) * 23, aspect: .56 + .48 * Math.random(), drag: 3.2 - 2.7 * mass });
    c.size = (.012 + mass * .059) * (L.wide ? 1 : 1.32) * size;
    const k = .76 + Math.random() * .52;
    dirt.setColorAt(nextClod, tint.setRGB(colour[0] * k, colour[1] * k, colour[2] * k));
    dirt.instanceColor.needsUpdate = true;
    nextClod = (nextClod + 1) % DIRT;
    return c;
  }
  function burst(x, y, n, colour, r = 0.2, size = 1) {
    if (stillOnly.matches) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU;
      toss(x + Math.cos(a) * r, y + Math.sin(a) * r, Math.cos(a) * 1.7, 1 + Math.random() * 2.6, 0.9, colour, size);
    }
  }

  // Hearts, sparkles and snores: small pictures that rise and fade.
  function floaters(tex, n, dust = false) {
    const list = Array.from({ length: n }, () => {
      const m = at(new T.Mesh(flat, picture(tex)), scene, 0, 0, 3);
      m.visible = false;
      return { m, life: 0 };
    });
    let next = 0;
    return {
      add(x, y, size, colour, vx = 0, vy = 0.8, life = 1.3) {
        if (stillOnly.matches) return;
        const f = list[next]; next = (next + 1) % n;
        Object.assign(f, { x, y, vx, vy, life, full: life, size, turn: Math.random() * 0.6 - 0.3 });
        f.m.material.color.set(colour);
      },
      move(dt) {
        let some = false;
        for (const f of list) {
          if (f.life <= 0) { f.m.visible = false; continue; }
          some = true;
          f.life -= dt;
          const t = 1 - Math.max(f.life, 0) / f.full;
          f.x += f.vx * dt; f.y += f.vy * dt * (1 - t * 0.6);
          f.m.visible = true;
          f.m.position.set(f.x + Math.sin(t * 6 + f.turn * 9) * 0.05, f.y, dust ? -.9 : 3);
          f.m.rotation.z = f.turn;
          f.m.scale.setScalar(f.size * (dust ? .24 + t : smooth(0, 0.2, t)));
          f.m.material.opacity = dust ? .26 * (1 - t) : smooth(1, 0.6, t);
        }
        return some;
      },
    };
  }
  const dust = floaters(halo, 12, true);
  const hearts = floaters(drawn(64, 64, (g) => {
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(32, 57);
    g.bezierCurveTo(-8, 28, 10, 2, 32, 19); g.bezierCurveTo(54, 2, 72, 28, 32, 57); g.fill();
  }), 14);
  const sparkles = floaters(drawn(64, 64, (g) => {   // the four-pointed star people know from AI
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(32, 1);
    for (const [cx, cy, x, y] of [[36, 28, 63, 32], [36, 36, 32, 63], [28, 36, 1, 32], [28, 28, 32, 1]]) g.quadraticCurveTo(cx, cy, x, y);
    g.fill();
  }), 26);
  const snores = floaters(drawn(64, 64, (g) => {
    g.fillStyle = '#fff'; g.font = '800 58px Figtree, system-ui, sans-serif'; g.textAlign = 'center'; g.fillText('z', 32, 48);
  }), 6);
  const CLAY = 0xd97757, IRIS = 0x8f8cff, ROSE = 0xff8fa8;
  function celebrate(x, y, n = 10) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + Math.random() * 0.4;
      sparkles.add(x + Math.cos(a) * 0.3, y + Math.sin(a) * 0.3, 0.16 + Math.random() * 0.16, i % 2 ? CLAY : IRIS, Math.cos(a) * 1.1, 0.5 + Math.sin(a) * 0.9, 0.9 + Math.random() * 0.5);
    }
  }

  // ------------------------------------------------------------- carrots ----

  // Several shapes as one, so a carrot is drawn in a few calls.
  function joined(list) {
    const pos = [], nor = [], index = [];
    for (const [g, m] of list) {
      const base = pos.length / 3, p = g.attributes.position, n = g.attributes.normal, v = new T.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(m); pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(n, i).transformDirection(m); nor.push(v.x, v.y, v.z);
      }
      for (let i = 0; i < g.index.count; i++) index.push(base + g.index.getX(i));
    }
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
    out.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3));
    out.setIndex(index);
    return out;
  }
  const RINGS = 24, AROUND = 18, LONG = 0.66;
  const girth = (t) => 0.150 * Math.pow(1 - t, 0.62) * (0.86 + 0.14 * smooth(0, 0.12, t)) * (1 + 0.035 * Math.sin(t * 34)) + 0.004;
  // Rings from the crown to the tip, in that order, so that a bite is only a
  // matter of drawing fewer of them.
  function carrotBody() {
    const pos = [], nor = [], index = [];
    for (let j = 0; j <= RINGS; j++) {
      const t = j / RINGS, r = girth(t), slope = (girth(Math.min(1, t + 0.02)) - girth(Math.max(0, t - 0.02))) / 0.04 / LONG;
      for (let i = 0; i < AROUND; i++) {
        const a = i / AROUND * TAU, c = Math.cos(a), s = Math.sin(a), l = Math.hypot(1, slope);
        pos.push(c * r, -t * LONG, s * r); nor.push(c / l, slope / l, s / l);
        if (j < RINGS) {
          const q = j * AROUND + i, n = j * AROUND + (i + 1) % AROUND;
          index.push(q, n, n + AROUND, q, n + AROUND, q + AROUND);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3));
    g.setIndex(index);
    return g;
  }
  const topShape = (() => {
    const parts = [], stem = new T.CapsuleGeometry(0.014, 0.22, 3, 6), blade = new T.SphereGeometry(1, 8, 6);
    for (const [a, b, l] of [[-0.75, 0.2, 0.8], [-0.36, -0.4, 1], [0.02, 0.3, 1.15], [0.40, -0.2, 1], [0.78, 0.25, 0.8]]) {
      dummy.scale.setScalar(1); dummy.rotation.set(b * 0.6, 0, -a); dummy.position.set(Math.sin(a) * 0.12 * l, Math.cos(a) * 0.12 * l, b * 0.05); dummy.updateMatrix();
      parts.push([stem, dummy.matrix.clone()]);
      for (let i = 1; i <= 6; i++) {
        const up = (0.07 + i * 0.034) * l, side = i % 2 ? 1 : -1, w = (0.030 + 0.010 * Math.sin(i * 0.9)) * (i === 6 ? 1.2 : 1);
        dummy.position.set(Math.sin(a) * up + Math.cos(a) * side * 0.026, Math.cos(a) * up - Math.sin(a) * side * 0.026, b * 0.05);
        dummy.rotation.set(0, 0, -a - side * 0.7); dummy.scale.set(w * 0.62, w * 1.25, w * 0.5); dummy.updateMatrix();
        parts.push([blade, dummy.matrix.clone()]);
      }
    }
    return joined(parts);
  })();
  const orange = rabbit.wet([1.02, 0.53, 0.20], 0.16), leafy = rabbit.wet([0.47, 0.74, 0.35]), core = rabbit.wet([1.08, 0.74, 0.40]);

  function makeCarrot() {
    const group = new T.Group(), body = new T.Mesh(carrotBody(), orange);
    const shade = at(new T.Mesh(flat, glowOf(0x140b08, 0.75)), scene, 0, 0, -1.2);
    group.add(body);
    at(new T.Mesh(ball, orange), group, 0, -0.002, 0).scale.set(0.262, 0.07, 0.262);
    at(new T.Mesh(topShape, leafy), group, 0, 0.01, 0);
    const cut = at(new T.Mesh(ball, core), group);
    scene.add(group);
    const c = { group, body, cut, shade, state: 'none', home: { x: 0, y: 0, turn: 0, size: 1 }, grown: 1, wait: 0, again: 0, buried: false, wobble: 0, left: 1 };
    c.eaten = (k) => {                    // how much is gone, from the tip
      const rings = Math.max(1, Math.round(RINGS * (1 - k)));
      body.geometry.setDrawRange(0, rings * AROUND * 6);
      const t = rings / RINGS, r = girth(t);
      cut.visible = k > 0.001;
      cut.position.y = -t * LONG;
      cut.scale.set(r * 2, 0.03, r * 2);
      c.left = t;
    };
    c.eaten(0);
    return c;
  }
  const SURFACE = 3, BURIED = 8, FOUND = 3;
  const carrots = Array.from({ length: SURFACE + BURIED + FOUND }, makeCarrot);
  const found = carrots.slice(SURFACE + BURIED);
  function plant(c, x, y, turn, size, again, buried) {
    c.home = { x, y, turn, size };
    c.again = again; c.buried = buried;
    if (c.state === 'none') { c.state = 'soil'; c.grown = 1; }
  }

  // ----------------------------------------------- the marks of the agents ----
  // The skill works in Claude Code and in Codex. Their marks grow in the meadow
  // as two flowers, and lie further down in two chambers that meet in one tunnel.

  const marks = ['claude', 'codex'].map((name) => {
    const path = new Path2D(document.getElementById(`mark-${name}`).getAttribute('d'));
    return drawn(256, 256, (g) => {
      g.translate(20, 20); g.scale(9, 9);
      if (name === 'codex') {
        const r = g.createLinearGradient(0, 0, 0, 24);
        r.addColorStop(0, '#b1a7ff'); r.addColorStop(0.5, '#7a9dff'); r.addColorStop(1, '#4a52ff');
        g.fillStyle = '#fff'; g.beginPath(); g.arc(12, 12, 8.2, 0, TAU); g.fill();
        g.fillStyle = r;
      } else g.fillStyle = '#d97757';
      g.fill(path, 'evenodd');
    });
  });
  const stemShape = (bend) => new T.TubeGeometry(new T.CatmullRomCurve3([
    new T.Vector3(0, 0.03, 0), new T.Vector3(bend * 0.6, 0.35, 0), new T.Vector3(bend * 0.4, 0.7, 0), new T.Vector3(0, 1, 0)]), 16, 0.022, 6);
  const flowers = marks.map((tex, i) => {
    const plantOf = new T.Group();
    plantOf.add(new T.Mesh(stemShape(i ? -0.12 : 0.12), leafy));
    for (const s of [1, -1]) {
      const l = at(new T.Mesh(ball, leafy), plantOf, 0.12 * s, 0.26 + 0.1 * s * (i ? 1 : -1), 0);
      l.scale.set(0.32, 0.132, 0.086); l.rotation.z = 0.5 * s;
    }
    scene.add(plantOf);
    const bloom = at(new T.Mesh(flat, picture(tex)), scene, 0, 0, 0);
    const worn = at(new T.Mesh(flat, picture(tex)), scene, 0, 0, 0);
    worn.renderOrder = 2; worn.visible = false;
    return { plant: plantOf, bloom, worn, x: 0, size: 1, tall: i ? 0.78 : 1.02, grown: 1, fly: -1, from: { x: 0, y: 0 }, on: false, nudge: 0 };
  });
  const gems = marks.map((tex, i) => ({
    glow: at(new T.Mesh(flat, glowOf(i ? IRIS : CLAY, 0.5)), scene, 0, 0, -0.8),
    face: at(new T.Mesh(flat, picture(tex)), scene, 0, 0, -0.7),
    pop: 0, size: 1,
  }));

  // Contact shadow under the rabbit.
  const shadow = at(new T.Mesh(flat, glowOf(0x1d2a14, 0.4)), scene, 0, 0, -1);

  // The page of notes, and the three numbered stones at the fork.
  const noteTex = drawn(256, 330, (g, w, h) => {
    g.fillStyle = '#f5efe4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2b1d17'; g.font = '800 40px Figtree, system-ui, sans-serif';
    g.fillText('IDEA.md', 24, 62);
    g.fillStyle = '#e9557f'; g.fillRect(24, 82, 120, 8);
    g.fillStyle = 'rgba(43,29,23,.42)';
    [124, 152, 180, 228, 256, 284].forEach((y, i) => g.fillRect(24, y, [196, 170, 120, 190, 150, 100][i], 9));
  });
  const note = at(new T.Mesh(new T.PlaneGeometry(0.62, 0.8), new T.MeshBasicMaterial({ map: noteTex })), scene);
  note.rotation.z = 0.12;

  const paintStone = (g, n) => {
    g.clearRect(0, 0, 128, 128);
    g.fillStyle = '#f5efe4'; g.beginPath(); g.arc(64, 64, 58, 0, TAU); g.fill();
    g.fillStyle = '#2b1d17'; g.font = '84px Caprasimo, Georgia, serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(n), 64, 70);
  };
  const stones = [1, 2, 3].map((n) => {
    const tex = drawn(128, 128, (g) => paintStone(g, n));
    return { mesh: at(new T.Mesh(new T.PlaneGeometry(0.52, 0.52), picture(tex)), scene), tex, n, size: 1, pop: 0 };
  });
  // The numbers are drawn again once their typeface has arrived.
  document.fonts?.ready.then(() => {
    for (const s of stones) { paintStone(s.tex.image.getContext('2d'), s.n); s.tex.needsUpdate = true; }
    dirty = true;
  });

  // -------------------------------------------------------------- layout ----

  // Side tunnels. `from` is the depth at which the rabbit begins one, or null
  // for a burrow that was there before it came.
  let branches = [];
  const stepEl = (name) => document.querySelector(`[data-step="${name}"]`);
  const pageY = (el) => el.getBoundingClientRect().top + scrollY;
  const depthAt = (y) => (y - L.groundPx) / L.ppu;

  function measure() {
    L.W = innerWidth;
    L.H = canvas.clientHeight || innerHeight;
    L.wide = L.W >= 900;
    // On a narrow window the tunnel keeps to a lane at the right edge, beside
    // the text. The lane's width is --lane in style.css.
    L.ppu = L.wide ? clamp(L.W / 11, 104, 138) : clamp(L.W / 8.9, 36, 88);
    const wrap = document.querySelector('.hero .wrap').getBoundingClientRect();
    L.tunnelPx = L.wide ? wrap.left + wrap.width * 0.77 : L.W - 1.05 * L.ppu;
    L.groundPx = pageY(document.getElementById('ground'));
    L.lastScroll = document.documentElement.scrollHeight - innerHeight;
    L.den = Math.max(8, depthAt(pageY(document.getElementById('den-mark'))));
    // What is missing to the bottom chamber when the page can scroll no further.
    L.extra = L.den - (L.lastScroll + L.H * L.line - L.groundPx) / L.ppu;
    L.end = L.wide ? 0 : (L.W / 2 - L.tunnelPx) / L.ppu;
    uniforms.uEnd.value = L.end;
    uniforms.uDen.value.x = L.wide ? 2.2 : 3.1;
    uniforms.uDen.value.y = L.wide ? 1.45 : 2.0;
    L.total = L.den + 2.5;

    const room = L.W - L.tunnelPx;            // to the right of the tunnel
    let left = 1.6;                           // how far a branch may reach to the left
    if (L.wide) {
      const col = document.querySelector('#why .col').getBoundingClientRect();
      const gap = (L.tunnelPx - col.right) / L.ppu;
      L.amp = clamp(gap - RADIUS - 0.5, 0.12, 0.9);
      L.textX = (col.right - L.tunnelPx) / L.ppu;
      left = clamp(gap - 0.9, 0.8, 2.6);
    } else {
      L.amp = 0.12;
      L.textX = -1.25;
    }
    const right = clamp(room / L.ppu - 0.6, 0.8, 3.2);

    const mid = (name) => { const el = stepEl(name); return depthAt(pageY(el) + el.offsetHeight / 2); };
    const fan = mid('fan'), old = mid('old'), fork = mid('fork'), nook = mid('nook'), meet = mid('meet');
    const spot = (d) => [pathX(d), -d];
    const run = (d, dx, dy, r, end, from = d) => {
      const [x, y] = spot(d);
      return { ax: x, ay: y, bx: x + dx, by: y - dy, r, end, from };
    };
    branches = [
      // Opening the idea up: five ways it could go.
      run(fan - 1.6, right * 0.7, 0.4, 0.2, 0.34),
      run(fan - 0.8, -left, 0.7, 0.2, 0.32),
      run(fan + 0.1, right, 0.9, 0.22, 0.38),
      run(fan + 0.9, -left * 0.8, 1.2, 0.2, 0.3),
      run(fan + 1.6, right * 0.6, 1.5, 0.2, 0.3),
      // What already exists: an old burrow that the tunnel runs into.
      run(old - 0.2, right * 1.2, -0.35, 0.21, 0.5, null),
      run(old - 0.2, -left * 1.05, 0.3, 0.21, 0.38, null),
      { ...run(old - 0.2, 0, 0, 0.19, 0.3, null), ax: pathX(old - 0.2) + right * 0.6, ay: -(old - 0.38), bx: pathX(old - 0.2) + right * 0.75, by: -(old + 1.0) },
      // Three directions to pick from.
      run(fork, right * 0.62, 1.9, 0.26, 0.46),
      run(fork, right, 0.5, 0.26, 0.46),
      run(fork, -left, 1.3, 0.26, 0.46),
      // Where the notes are kept.
      run(nook, right * 0.82, 0.12, 0.3, 0.74),
      // Two agents, one burrow.
      run(meet - 0.5, -Math.min(left, 2.0), -1.1, 0.26, 0.66, meet - 2.7),
      run(meet - 0.5, Math.min(right * 0.8, 2.2), -1.1, 0.26, 0.66, meet - 2.7),
    ];
    if (!L.wide) {
      // Beside the text there is no room, so the side tunnels run to the left
      // in the gap below each step.
      const below = (name, part) => {
        const el = stepEl(name);
        return depthAt(pageY(el) + el.offsetHeight + L.H * 0.44 * part);
      };
      const reach = L.tunnelPx / L.ppu;
      const f = (part) => below('fan', part), o = below('old', 0.45), k = (part) => below('fork', part);
      const door = depthAt(pageY(stepEl('meet')) - L.H * 0.24);
      branches = [
        run(f(0.14), -reach * 0.42, 0.3, 0.26, 0.42),
        run(f(0.28), -reach * 0.74, 0.5, 0.28, 0.5),
        run(f(0.46), -reach * 0.36, 0.6, 0.26, 0.42),
        run(f(0.6), -reach * 0.66, 0.6, 0.28, 0.5),
        run(f(0.76), -reach * 0.3, 0.6, 0.24, 0.4),
        run(o, 1.6, -0.2, 0.28, 0.4, null),
        run(o, -reach * 0.8, 0.3, 0.28, 0.62, null),
        { ...run(o, 0, 0, 0.24, 0.45, null), ax: -reach * 0.42, ay: -(o + 0.15), bx: -reach * 0.5, by: -(o + 1.9) },
        run(k(0.2), -reach * 0.72, 0.3, 0.3, 0.74),
        run(k(0.36), -reach * 0.46, 0.9, 0.3, 0.74),
        run(k(0.62), -reach * 0.7, 0.7, 0.3, 0.74),
        run(below('nook', 0.4), -reach * 0.48, 0.2, 0.36, 1.05),
        run(door, -reach * 0.74, 0.1, 0.32, 1.0, door - 0.5),
        run(door, -reach * 0.34, 0.1, 0.32, 1.0, door - 0.5),
      ];
    }
    for (let i = 0; i < BRANCHES; i++) {
      const b = branches[i];
      if (b) uniforms.uBrA.value[i].set(b.ax, b.ay, b.bx, b.by);
      uniforms.uBrP.value[i].set(b ? b.r : 0, b ? b.end : 0, 0);
    }
    uniforms.uTotal.value = L.total;
    uniforms.uAmp.value = L.amp;
    uniforms.uDenD.value = L.den;
    uniforms.uTextX.value = L.textX;

    resize();
    meadow(room / L.ppu, right, left);
    grassX = null;
    dirty = true;
  }

  function resize() {
    // Never below 1.6: on a plain screen the hairs need the finer grid.
    const dpr = clamp(devicePixelRatio || 1, 1.6, 2) * sharp;
    renderer.setPixelRatio(dpr);
    renderer.setSize(L.W, L.H, false);
    uniforms.uInv.value = 1 / (L.ppu * dpr);
    rabbit.pixels(L.ppu * dpr * (L.wide ? 1.4 : 1.7));
  }

  // Where things grow: three carrots and two flowers in the grass, and more
  // carrots down in the soil, clear of the text and of the side tunnels.
  function meadow(room, right, left) {
    const big = L.wide ? 1 : 1.75;
    const spots = L.wide ? [Math.min(2.35, room - 0.45), -2.55, -4.6] : [-4.7, -3.3, 99];
    spots.forEach((x, i) => plant(carrots[i], x, groundY(x) - 0.03, [-0.12, 0.10, 0.05][i], big * [1, 0.86, 0.9][i], 9, false));
    const at2 = L.wide ? [-1.95, -1.42] : [-7.0, -6.05];
    flowers.forEach((f, i) => { f.x = at2[i]; f.size = big * 0.94; });

    const clear = (x, y) => branches.every((b) => {
      const vx = b.bx - b.ax, vy = b.by - b.ay, l = vx * vx + vy * vy || 1;
      const t = clamp(((x - b.ax) * vx + (y - b.ay) * vy) / l, 0, 1);
      return Math.hypot(x - b.ax - vx * t, y - b.ay - vy * t) > b.r + 0.5 && Math.hypot(x - b.bx, y - b.by) > b.end + 0.55 * big;
    });
    const spotsBelow = [];
    if (L.wide) {
      const step = Math.max(1.7, (L.den - 5) / 13);
      for (let d = 2.4, i = 0; d < L.den - 3.4 && spotsBelow.length < BURIED; d += step, i++) {
        for (const x of i % 3 === 2 ? [-Math.min(left + 0.4, 1.75), 1.75] : [Math.min(right + 0.2, 1.8 + (i % 2) * 0.55), -1.7]) {
          const y = -d + 0.3, px = pathX(d) + x;
          if (px > L.textX + 0.4 && px < room - 0.35 && clear(px, y)) { spotsBelow.push([px, y, x > 0 ? 0.55 : -0.55]); break; }
        }
      }
    } else {
      const panels = [...document.querySelectorAll('.panel')].map((p) => [pageY(p), pageY(p) + p.offsetHeight]).sort((a, b) => a[0] - b[0]);
      for (let i = 0; i + 1 < panels.length && spotsBelow.length < BURIED; i++) {
        const gap = panels[i + 1][0] - panels[i][1];
        if (gap < 2.2 * L.ppu) continue;
        const y = -depthAt(panels[i][1] + gap * 0.5) + 0.5;
        for (const x of [-3.2, -5.4, -2.4, -6.4]) if (clear(x, y)) { spotsBelow.push([x, y, x > -4 ? -0.5 : 0.5]); break; }
      }
    }
    for (let i = 0; i < BURIED; i++) {
      const c = carrots[SURFACE + i], p = spotsBelow[i];
      if (p) plant(c, p[0], p[1], p[2], big * 0.92, 18, true);
      else if (c.state === 'soil') c.state = 'none';
    }
  }
  const groundY = (x) => 0.05 * Math.sin(x * 1.3 + 0.5) + 0.03 * Math.sin(x * 3.7);

  // --------------------------------------------------------- the visitor ----
  // The rabbit looks at the pointer and hops after it, likes to be stroked, and
  // answers a click by where it was clicked. Carrots can be pulled up and fed
  // to it: with a mouse by carrying one over, by touch with a tap.

  let depth = 0;          // of the rabbit; below zero it is still on the grass
  let dig = 0;            // the deepest it has been
  let speed = 0, dug = 0;
  const pose = { dig: 0, down: 0, up: 0 };
  let clock = 0, last = performance.now(), dirty = true, idleSkip = false, ready = false;
  let sharp = 1, slow = 0, frames = 0;

  const target = () => clamp((scrollY + L.H * L.line - L.groundPx) / L.ppu
    + L.extra * smooth(L.lastScroll - L.H * 0.9, L.lastScroll, scrollY), -1, L.den);

  const button = document.getElementById('rabbit');
  const bubble = document.getElementById('says');
  button.hidden = false;

  const s = { ...REST, hop: { ...REST.hop } };      // what the rabbit is told, see rabbit.js
  const mouse = { cx: 0, cy: 0, at: -1e9, touch: false, on: false, k: 0, wx: 0, wy: 0 };
  let grassX = null, goal = null;
  const gait = { t: 1, from: 0, to: 0, rest: 0 };
  const leapt = { t: 1, time: 0.6, spin: 0, flip: 0, high: 0.6 };
  let act = null, actT = 0, actTime = 1, nextAct = 4, awake = performance.now(), sleeping = false, snoreAt = 0;
  let faceGoal = -2.1, press = 0, settled = 0, perch = 0, floor = 0;
  let stroke = 0, pet = 0, pettedAt = -1e9, heartAt = 0, clicks = 0, glad = 0;
  let wander = { x: -1, y: 0.4, until: 0 };
  let meal = null, mealT = 0, bites = 0, eaten = 0, plump = 0, held = null, hover = null, reach = 0, open = 0;
  let quietAt = 0, bubbleW = 0, digs = 0;
  const pockets = Array.from({ length: POCKETS }, () => ({ x: 0, y: 0, r: 0, k: 1, find: null }));
  const mouth = new T.Vector3(), brow = new T.Vector3(), rump = new T.Vector3(), v = new T.Vector3();
  const quat = new T.Quaternion(), quat2 = new T.Quaternion(), AXIS = new T.Vector3(0, 0, 1);

  const toWorld = (cx, cy) => ({ x: (cx - L.tunnelPx) / L.ppu, y: (L.groundPx - scrollY - cy) / L.ppu });
  const any = (list) => list[Math.floor(Math.random() * list.length)];

  function leap({ spin = 0, flip = 0, high = 0.6, time = 0.6 } = {}) {
    if (!stillOnly.matches && leapt.t >= 1) Object.assign(leapt, { t: 0, spin, flip, high, time });
  }
  function begin(name, time) {
    if (stillOnly.matches || (act && name !== 'shake')) return;
    act = name; actT = 0; actTime = time;
  }
  function wake(scrolling = false) {
    awake = performance.now();
    if (scrolling) {
      // Scrolling is already moving the body. Do not layer a startle jump
      // or a seated grooming action over the dive.
      sleeping = false;
      act = null;
      goal = null;
      return;
    }
    if (sleeping) { sleeping = false; act = null; begin('shake', 0.8); leap({ high: 0.35, time: 0.4 }); }
  }
  function say(text) {
    bubble.textContent = text;
    bubble.classList.add('on');
    bubbleW = bubble.offsetWidth;
    quietAt = performance.now() + 1900 + text.length * 45;
    dirty = true;
  }

  const LINES = ['What else could it be?', 'Who is it for?', 'What do people do today?', 'I would say so if I disagreed.', 'It is your idea. I only dig.', 'Dropping it is fine too.'];
  const WAYS = ['1. Go deeper on one thread.', '2. Look something up.', '3. Test the weak spot.'];
  const YUM = ['Crunch. Thank you.', 'That one was sweet.', 'I think better with carrots.', 'One more? I have room.', 'You dig, I eat. Good team.'];

  // A click on the rabbit: what happens depends on where.
  button.addEventListener('click', (e) => {
    wake();
    if (e.detail === 0) {                             // from the keyboard: feed it, if there is anything
      const near = carrots.filter((c) => c.state === 'soil' && c.grown >= 1 && onScreen(c.home.y));
      if (near.length) { throwTo(near[0]); return; }
    }
    const w = toWorld(e.clientX, e.clientY), size = s.size;
    clicks++;
    if (e.detail !== 0 && w.y > brow.y + 0.26 * size) { begin('shake', 0.7); say('That tickles.'); return; }
    if (e.detail !== 0 && Math.hypot(w.x - mouth.x, w.y - mouth.y) < 0.2 * size) { begin('sneeze', 0.9); say('Achoo!'); return; }
    say(LINES[(clicks - 1) % LINES.length]);
    glad = 1;
    if (e.detail !== 0 && Math.hypot(w.x - rump.x, w.y - rump.y) < 0.28 * size) leap({ spin: 1, high: 0.75, time: 0.65 });
    else leap(clicks % 3 === 0 ? { flip: 1, high: 0.95, time: 0.75 } : { high: 0.5, time: 0.5 });
  });

  const onScreen = (y) => { const py = L.groundPx - scrollY - y * L.ppu; return py > 0 && py < L.H; };
  const reachOf = (c) => {                            // the middle of a planted carrot, and how near counts
    const { x, y, turn, size } = c.home;
    const m = c.buried ? 0.22 : 0.02;
    return { x: x + Math.sin(turn) * m * size, y: y - Math.cos(turn) * m * size + (c.buried ? 0 : 0.08 * size), r: (c.buried ? 0.46 : 0.42) * size };
  };
  const carrotAt = (w) => carrots.find((c) => {
    if (c.state !== 'soil' || c.grown < 0.9) return false;
    const q = reachOf(c);
    return Math.hypot(w.x - q.x, w.y - q.y) < q.r;
  });
  const flowerAt = (w) => flowers.findIndex((f) => f.grown > 0.9 && Math.hypot(w.x - f.x, w.y - groundY(f.x) - f.tall * f.size) < 0.36 * f.size);
  const stoneAt = (w) => stones.findIndex((q) => q.mesh.visible && Math.hypot(w.x - q.mesh.position.x, w.y - q.mesh.position.y) < 0.42 * q.size);
  const gemAt = (w) => gems.findIndex((q) => q.face.visible && Math.hypot(w.x - q.face.position.x, w.y - q.face.position.y) < 0.5 * q.size);

  function pull(c) {                                  // out of the ground, with a tug
    c.state = 'held';
    c.shade.visible = false;
    c.x = c.group.position.x; c.y = c.group.position.y; c.vx = c.vy = 0; c.turn = c.group.rotation.z; c.spin = 0;
    burst(c.x, c.y - 0.1, 14, soilColour(Math.max(0.4, -c.y)), 0.16);
    if (c.buried && c !== held) digPocket({ x: c.home.x + Math.sin(c.home.turn) * 0.25, y: c.home.y - 0.25 }, false);
    wake();
    if (!eaten) say('Is that for me?');
  }
  function throwTo(c) {
    if (c.state === 'soil') pull(c);
    c.state = 'fly'; c.t = 0;
    c.from = { x: c.x, y: c.y, turn: c.turn };
    c.time = stillOnly.matches ? 0.01 : clamp(0.42 + Math.hypot(c.x - mouth.x, c.y - mouth.y) * 0.07, 0.42, 0.95);
    dirty = true;
  }
  function serve(c) {                                 // into the mouth
    if (meal) finish(false);
    meal = c; mealT = 0; bites = 0;
    c.state = 'mouth';
    act = null;
  }
  function finish(happy) {
    const c = meal;
    meal = null;
    c.state = 'gone'; c.wait = c.again; c.eaten(0);
    if (!happy) return;
    eaten++; plump = Math.min(1, plump + 0.16); glad = 1.6;
    say(eaten % 5 === 0 ? `That makes ${eaten} carrots.` : YUM[(eaten - 1) % YUM.length]);
    celebrate(brow.x, brow.y + 0.3, 12);
    leap(eaten % 2 ? { spin: 1, high: 0.8, time: 0.7 } : { flip: 1, high: 0.95, time: 0.75 });
  }

  function pick(i) {                                  // a flower, to wear by the ear
    const f = flowers[i];
    f.fly = 0; f.grown = 0; f.on = false;
    f.from = { x: f.x, y: groundY(f.x) + f.tall * f.size };
    wake();
    dirty = true;
  }

  function digPocket(w, look = true) {
    const r = (0.36 + Math.random() * 0.14) * (L.wide ? 1 : 1.6);
    const slot = pockets[digs % POCKETS];
    if (slot.find && slot.find.state === 'soil') slot.find.state = 'none';
    Object.assign(slot, { x: w.x, y: Math.min(w.y, -r - 0.12), r, k: stillOnly.matches ? 1 : 0, find: null });
    if (look && digs % 2 === 0) {
      const f = found.find((c) => c.state === 'none' || c.state === 'gone');
      if (f) {
        slot.find = f; f.state = 'none';
        plant(f, slot.x, slot.y + r * 0.45, Math.random() * 0.8 - 0.4, r * 2.1, 0, true);
        f.grown = stillOnly.matches ? 1 : 0;
        say(eaten ? 'Another carrot.' : 'A carrot. Throw it here.');
      }
    }
    digs++;
    burst(slot.x, slot.y, 16, soilColour(-slot.y), r * 0.6);
    dirty = true;
  }

  const plain = (e) => !e.target.closest?.('a, button, p, h1, h2, h3, dl, .code, .tabs');
  function pressed(e) {
    if (!plain(e) || String(getSelection())) return;
    const w = toWorld(e.clientX, e.clientY);
    const c = carrotAt(w);
    if (c) { throwTo(c); return; }
    const fl = flowerAt(w);
    if (fl >= 0) { pick(fl); return; }
    if (w.y > 0.05) { goal = w.x; leap({ high: 0.3, time: 0.4 }); dirty = true; return; }
    const hit = stoneAt(w);
    if (hit >= 0) { say(WAYS[hit]); stones[hit].pop = 1; return; }
    const g = gemAt(w);
    if (g >= 0) { gems[g].pop = 1; celebrate(gems[g].face.position.x, gems[g].face.position.y, 8); say(g ? 'In Codex, type $rabbit-hole:explore.' : 'In Claude Code, type /rabbit-hole:explore.'); return; }
    if (note.visible && Math.hypot(w.x - note.position.x, w.y - note.position.y) < 0.5 * note.scale.x) { say('Your notes. Still here tomorrow.'); return; }
    const d = -w.y;
    if (d < dig && Math.abs(w.x - pathX(d)) < RADIUS) { leap({ high: 0.35, time: 0.45 }); return; }
    digPocket(w);
  }

  let down = null;
  addEventListener('pointerdown', (e) => {
    down = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null;
    seen(e);
    if (down && e.pointerType === 'mouse' && plain(e)) {
      const c = carrotAt(toWorld(e.clientX, e.clientY));
      if (c) { pull(c); held = c; document.body.classList.add('carrying'); }
    }
  }, { passive: true });
  addEventListener('mousedown', (e) => { if (held) e.preventDefault(); });      // no text selection meanwhile
  addEventListener('pointerup', (e) => {
    if (held) drop();
    else if (down && e.timeStamp - down.t < 500 && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) pressed(e);
    down = null;
  });
  addEventListener('pointercancel', () => { down = null; if (held) drop(); });
  addEventListener('blur', () => { if (held) drop(); });
  addEventListener('pointermove', seen, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse.on = false; });
  function drop() {
    const c = held;
    held = null;
    document.body.classList.remove('carrying');
    if (c.state === 'held') throwTo(c);
  }

  function seen(e) {
    if (!e.isPrimary) return;
    const w = toWorld(e.clientX, e.clientY), dx = e.clientX - mouse.cx, dy = e.clientY - mouse.cy;
    if (mouse.on && e.target === button && !held) {
      stroke += Math.hypot(dx, dy);
      if (!stillOnly.matches && Math.hypot(w.x - mouse.wx, w.y - mouse.wy) > 0.07) {
        rabbit.comb(w.x, w.y, w.x - mouse.wx, w.y - mouse.wy);
        mouse.wx = w.x; mouse.wy = w.y;
      }
    } else { mouse.wx = w.x; mouse.wy = w.y; }
    mouse.cx = e.clientX; mouse.cy = e.clientY;
    mouse.at = performance.now();
    mouse.touch = e.pointerType !== 'mouse';
    mouse.on = true;
    if (sleeping ? Math.hypot(dx, dy) > 6 : true) wake();
    hover = null;
    if (!mouse.touch && !held) {
      hover = plain(e) ? carrotAt(w) || null : null;
      const fl = plain(e) ? flowerAt(w) : -1;
      if (fl >= 0) flowers[fl].nudge = 1;
      document.body.style.cursor = hover ? 'grab' : fl >= 0 || (plain(e) && (stoneAt(w) >= 0 || gemAt(w) >= 0)) ? 'pointer' : '';
    }
    if (!stillOnly.matches) dirty = true;
  }

  // ------------------------------------------------------------- a frame ----

  function frame(now) {
    requestAnimationFrame(frame);
    const real = (now - last) / 1000, dt = Math.min(0.05, real);
    last = now;
    const still = stillOnly.matches;

    // A machine that cannot keep up gets a thinner coat, then a coarser picture.
    if (!still && !document.hidden && real < 0.4) {
      frames++; if (real > 0.024) slow++;
      if (frames >= 90) {
        if (slow > 50) {
          if (rabbit.shells > 12) rabbit.quality(rabbit.shells - 7);
          else if (sharp > 0.6) { sharp -= 0.2; resize(); }
        }
        frames = slow = 0;
      }
    }

    const want = target();
    if (!ready) { depth = want; dig = Math.max(depth, 0); ready = true; }
    const before = depth;
    if (still) depth = want;
    else depth += (want - depth) * (1 - Math.exp(-dt * 5.5));
    const vel = dt > 0 ? (depth - before) / dt : 0;
    speed += (vel - speed) * (1 - Math.exp(-dt * 12));
    const atTip = depth > dig - 0.12 && depth > -0.2 && depth < L.den - 0.05;
    if (depth > dig) { dug += depth - dig; dig = depth; }

    const moving = Math.abs(speed) > 0.02 || Math.abs(want - depth) > 0.002 || leapt.t < 1 || gait.t < 1
      || pet > 0.02 || act || meal || held || now - mouse.at < 900 || carrots.some((c) => c.state === 'fly');
    if (bubble.classList.contains('on') && now > quietAt) bubble.classList.remove('on');
    if (still && !moving && !dirty) return;
    // Throttle drawing only. Springs, breath and blink timers need every dt.
    idleSkip = !still && !moving && !flying && !dirty && !idleSkip;
    dirty = false;
    clock += dt;
    const near = (k) => 1 - Math.exp(-dt * k);

    // --- how it moves down the hole ---
    const go = smooth(0.12, 1.1, Math.abs(speed));
    pose.dig += ((speed > 0 && atTip ? go : 0) - pose.dig) * near(9);
    pose.down += ((speed > 0 && !atTip && depth > 0 ? go : 0) - pose.down) * near(9);
    pose.up += ((speed < 0 && depth > 0 ? go : 0) - pose.up) * near(9);
    if (still) { pose.dig = pose.down = pose.up = 0; }
    const sit = clamp(1 - pose.dig - pose.down - pose.up, 0, 1);
    if (Math.abs(speed) > 0.3) wake(true);

    const d = Math.max(depth, 0);
    const above = clamp(-depth, 0, 1);
    const onGrass = smooth(0, 1, above);
    const denIn = smooth(L.den - 1.2, L.den, dig);
    const inDen = smooth(L.den - 1.2, L.den, d);
    // The rabbit is bigger where there is room: on the grass and in the chamber
    // at the bottom.
    const size = s.size = L.wide ? mix(1.42, 1.8, Math.max(onGrass, inDen)) : mix(1.45, 2.15, Math.max(onGrass, inDen));

    // --- the pointer, or the carrot, or whatever it is looking at ---
    const m = toWorld(mouse.cx, mouse.cy);
    const heeds = !still && mouse.on && (!mouse.touch || now - mouse.at < 1600);
    mouse.k += ((heeds ? 1 : 0) - mouse.k) * near(6);
    const treat = held || carrots.find((c) => c.state === 'fly') || null;
    if (!sleeping && clock > wander.until) wander = { x: Math.random() * 5 - 2.5, y: Math.random() * 1.2 - 0.2, until: clock + 1.5 + Math.random() * 3 };
    const rx = rabbit.root.position.x, ry = rabbit.root.position.y;
    const eye = treat ? { x: treat.x, y: treat.y } : heeds && !sleeping && now - mouse.at < 6000 ? m : { x: rx + wander.x, y: ry + 0.4 * size + wander.y };

    // --- on the grass it hops after the pointer, on its side of the hole ---
    const edgeL = -L.tunnelPx / L.ppu, edgeR = (L.W - L.tunnelPx) / L.ppu;
    if (grassX === null) { grassX = L.wide ? Math.min(0.95, edgeR - 1.2) : -2.2; goal = null; gait.t = 1; }
    let from = L.wide ? Math.max(edgeL, L.textX) + 1.0 : edgeL + 1.5;
    let to = edgeR - (L.wide ? 1.1 : 1.5);
    if (dig > 0.05) { if (L.wide) from = Math.min(1.55, edgeR - 0.9); else to = -2.2; }
    to = Math.max(from, to);
    if (treat && treat === held) goal = treat.x - Math.sign(treat.x - grassX) * 0.55 * size;
    else if (heeds && !mouse.touch && m.y > -1.2 && now - mouse.at < 2500) goal = Math.abs(m.x - grassX) > 1.2 * size ? m.x - Math.sign(m.x - grassX) * 0.7 * size : goal;
    const away = goal === null ? 0 : clamp(goal, from, to) - grassX;
    const mayHop = onGrass > 0.98 && !still && !meal && !sleeping && leapt.t >= 1;
    if (gait.t >= 1) {
      gait.rest -= dt;
      if (mayHop && Math.abs(away) > 0.3 && gait.rest <= 0) {
        act = null;
        gait.t = 0; gait.from = grassX;
        gait.to = grassX + Math.sign(away) * Math.min(Math.abs(away), size * 0.62);
      } else if (Math.abs(away) <= 0.3) goal = null;
    }
    let lean = 0, lift = 0;
    if (gait.t < 1) {
      gait.t = Math.min(1, gait.t + dt / 0.36);
      const t = clamp((gait.t - 0.14) / 0.86, 0, 1);
      grassX = mix(gait.from, gait.to, t);
      lift = 4 * t * (1 - t);
      lean = 0.34 * Math.cos(Math.PI * t) * smooth(0, 0.2, t);
      if (gait.t < 0.14) press = 0.12;
      if (gait.t >= 1) { gait.rest = 0.07; press = 0.13; if (L.wide) burst(grassX, 0.03, 3, [0.45, 0.62, 0.33], 0.2, 0.6); }
    }

    // --- a leap: on the spot, with a turn or a somersault ---
    let air = 0;
    s.spin = s.flip = 0;
    if (leapt.t < 1) {
      if (leapt.t === 0) press = 0.18;
      leapt.t = Math.min(1, leapt.t + dt / leapt.time);
      const t = smooth(0.12, 1, leapt.t) * 0.5 + clamp((leapt.t - 0.12) / 0.88, 0, 1) * 0.5;
      air = 4 * t * (1 - t);
      s.spin = leapt.spin * TAU * smooth(0.1, 0.9, t);
      s.flip = leapt.flip * TAU * smooth(0.12, 0.88, t);
      if (leapt.t >= 1) press = 0.17;
    }
    press *= Math.exp(-dt * 13);

    // --- where it is ---
    const slope = Math.atan((pathX(d + 0.05) - pathX(d - 0.05)) / 0.1);
    // Resting at the end of the hole it sits on the bottom. Further up it kicks
    // a little ledge together to sit on.
    floor += ((atTip && depth > 0 ? sit : 0) - floor) * near(7);
    const wantsLedge = sit > 0.75 && !atTip && depth > 0.35 && depth < L.den - 0.3;
    perch += ((wantsLedge ? 1 : 0) - perch) * near(wantsLedge ? 5 : 12);
    if (still) { floor = atTip && depth > 0 ? 1 : 0; perch = wantsLedge ? 1 : 0; }
    const x = pathX(d) + (grassX - pathX(0)) * onGrass;
    const bottom = -d - RADIUS + 0.04 + FOOT * size;
    let y = mix(-d, bottom, floor * (1 - inDen) * smooth(0, 0.8, d));
    y = mix(y, -L.den - uniforms.uDen.value.y * 1.35 + 0.05 + FOOT * size, inDen);
    y = mix(y, groundY(x) + FOOT * size, onGrass) + 0.5 * Math.sin(Math.PI * above) * (above < 1 ? 1 : 0);
    y += air * leapt.high * size * 0.75 + lift * 0.24 * size;
    y += (pose.down + pose.up) * Math.abs(Math.sin(clock * 13)) * 0.07 + pose.dig * Math.sin(clock * 44) * 0.016;
    rabbit.root.position.set(x, y, 0);
    uniforms.uPerch.value.set(pathX(d) - RADIUS - 0.1, -d - FOOT * size + 0.02, perch);

    // --- being stroked: it shuts its eyes, folds its ears and leans in ---
    stroke *= Math.exp(-dt * 1.5);
    pet += ((stroke > 90 && !still && !meal ? 1 : 0) - pet) * near(5);
    if (pet > 0.6) {
      act = null;
      if (now > heartAt) { heartAt = now + 420; hearts.add(brow.x + (Math.random() - 0.5) * 0.5 * size, brow.y + 0.34 * size, 0.2 + Math.random() * 0.1, ROSE, 0, 0.7); }
      if (now - pettedAt > 14000) { pettedAt = now; say('Go on. I am listening.'); }
    }
    glad = Math.max(0, glad - dt);

    // --- what it does by itself ---
    if (act) { actT += dt / actTime; if (actT >= 1) { act = null; nextAct = clock + 2.5 + Math.random() * 4; } }
    const calm = sit > 0.95 && Math.abs(speed) < .3 && !still && !meal && !treat && gait.t >= 1 && leapt.t >= 1 && pet < 0.1;
    if (calm && dug > 2.5) { dug = 0; begin('shake', 0.8); }         // the dirt out of its fur
    if (act === 'shake' && actT < 0.8 && Math.random() < dt * 50 && depth > 0) {
      toss(x + (Math.random() - 0.5) * size * 0.7, y + 0.3 * size, (Math.random() - 0.5) * 5, 1 + Math.random() * 2, 0.9, soilColour(d), 0.7);
    }
    if (calm && !act && goal === null && now - awake > 8000) sleeping = true;
    if (calm && !sleeping && !act && clock > nextAct && now - mouse.at > 1400) {
      const what = any(onGrass > 0.98 ? ['groom', 'periscope', 'scratch', 'sniff', 'yawn', 'hop', 'binky'] : ['groom', 'periscope', 'scratch', 'sniff', 'yawn']);
      if (what === 'hop') { goal = from + Math.random() * (to - from); nextAct = clock + 3 + Math.random() * 3; }
      else if (what === 'binky') { leap({ spin: 1, high: 0.7, time: 0.65 }); nextAct = clock + 3 + Math.random() * 4; }
      else begin(what, { groom: 2.8, periscope: 2.8, scratch: 1.7, sniff: 2.2, yawn: 2 }[what]);
    }
    if (sleeping && !calm) sleeping = false;
    s.sleep += ((sleeping ? 1 : 0) - s.sleep) * near(2.4);
    if (sleeping && s.sleep > 0.8 && clock > snoreAt) { snoreAt = clock + 1.3; snores.add(brow.x + 0.1, brow.y + 0.35 * size, 0.24, 0xffffff, 0.22, 0.5, 2.2); }

    // --- which way it faces, and where it looks ---
    const dx = eye.x - x, dy = eye.y - brow.y;
    const wide = clamp(dx / 2.6, -1, 1);
    let wantFace = -Math.PI / 2 + wide * 1.12;
    if (gait.t < 1 || Math.abs(away) > 0.5 && mayHop) wantFace = away > 0 || (gait.t < 1 && gait.to > gait.from) ? -0.3 : -2.84;
    else if (meal) wantFace = faceGoal > -Math.PI / 2 ? -0.72 : -2.42;
    else if (Math.abs(wantFace - faceGoal) < 0.5) wantFace = faceGoal;    // small things are for the head alone
    if (Math.abs(wantFace - faceGoal) > 0.5 && sit > 0.9 && gait.t >= 1) press = Math.max(press, 0.07);
    faceGoal = wantFace;
    s.facing = mix(-0.12, faceGoal, smooth(0.4, 0.6, sit));
    s.yaw = meal ? 0 : clamp(-Math.PI / 2 + clamp(dx / 1.5, -1, 1) * 1.4 - faceGoal, -0.95, 0.95);
    s.pitch = meal ? 0.08 : clamp(Math.atan2(dy, Math.abs(dx) * 0.7 + 0.75) * 0.75, -0.5, 0.62);
    const close = mouse.k * smooth(2.2, 0.7, Math.hypot(m.x - x, m.y - brow.y));
    s.roll = treat ? 0.10 * Math.sin(clock * 3) : close * 0.13 * Math.sin(clock * 0.9);
    s.perk = Math.max(close, treat ? 1 : 0);

    // --- a carrot in reach, then in the mouth ---
    const off = treat ? Math.hypot(treat.x - mouth.x, treat.y - mouth.y) / size : 9;
    reach += ((treat && sit > 0.8 ? smooth(1.9, 0.7, off) : 0) - reach) * near(8);
    open += ((treat && sit > 0.6 ? smooth(0.9, 0.45, off) : 0) - open) * near(14);
    if (held && off < 0.42 && sit > 0.6) { const c = held; held = null; document.body.classList.remove('carrying'); serve(c); }
    if (meal && sit > 0.7) {
      mealT += dt / (still ? 0.01 : 3.0);
      const n = Math.floor(clamp(mealT, 0, 1) * 7);
      if (n > bites) {
        bites = n;
        meal.eaten(Math.min(1, n / 7));
        burst(mouth.x, mouth.y, 5, [1.0, 0.55, 0.2], 0.04, 0.55);
      }
      if (mealT >= 1.05) finish(true);
    }

    s.still = still; s.sit = sit; s.dig = pose.dig; s.down = pose.down; s.up = pose.up; s.slope = slope;
    s.pet = pet; s.glad = Math.min(1, glad * 1.6); s.reach = reach; s.open = open; s.fat = plump;
    s.eat += ((meal ? 1 : 0) * smooth(0.5, 0.9, sit) - s.eat) * near(9);
    s.act = act; s.actT = actT; s.wind = mix(0.05, 0.13, onGrass);
    s.hop.air = Math.max(air, lift * 0.8); s.hop.lean = lean; s.hop.press = still ? 0 : press;
    rabbit.update(dt, s);
    rabbit.mouth(mouth); rabbit.brow(brow); rabbit.rump(rump);
    plump = Math.max(0, plump - dt * 0.004);

    // --- the carrots ---
    for (const c of carrots) {
      const g = c.group, h = c.home;
      g.visible = c.state !== 'none' && c.state !== 'gone';
      if (c.state === 'gone' && c.again) { c.wait -= dt; if (c.wait <= 0) { c.state = 'soil'; c.grown = still ? 1 : 0; } }
      c.shade.visible = c.state === 'soil' && c.buried;
      if (c.state === 'soil') {
        if (c.grown < 1) { c.grown = Math.min(1, c.grown + dt / 0.7); dirty = true; }
        const k = c.grown * (1 + 0.35 * Math.sin(Math.PI * c.grown) * (1 - c.grown));
        c.wobble += ((c === hover ? 1 : 0) - c.wobble) * near(10);
        const breeze = c.buried || still ? 0 : 0.03 * Math.sin(clock * 1.7 + h.x);
        g.position.set(h.x, h.y + c.wobble * 0.07 * h.size + (c.buried ? 0 : (k - 1) * 0.3), c.buried ? -1 : 0.6);
        g.rotation.set(0, 0, h.turn + breeze + c.wobble * 0.14 * Math.sin(clock * 19));
        g.scale.setScalar(Math.max(0.001, h.size * k));
        c.shade.position.set(h.x + Math.sin(h.turn) * 0.2 * h.size, h.y - 0.2 * h.size, -1.2);
        c.shade.scale.setScalar(1.25 * h.size * k);
      } else if (c.state === 'held') {
        // It hangs from the hand by its leaves, and swings.
        const ax = (m.x - c.x) * 260 - c.vx * 24, ay = (m.y - 0.16 * h.size - c.y) * 260 - c.vy * 24;
        c.vx += ax * dt; c.vy += ay * dt; c.x += c.vx * dt; c.y += c.vy * dt;
        c.spin += ((clamp(c.vx * 0.10, -0.9, 0.9) - c.turn) * 120 - c.spin * 9) * dt;
        c.turn += c.spin * dt;
        g.position.set(c.x, c.y, 2); g.rotation.set(0, 0, c.turn); g.scale.setScalar(h.size);
      } else if (c.state === 'fly') {
        c.t = Math.min(1, c.t + dt / c.time);
        const t = c.t, e = t * t * (3 - 2 * t) * 0.5 + t * 0.5;
        c.x = mix(c.from.x, mouth.x, e); c.y = mix(c.from.y, mouth.y, e) + 4 * t * (1 - t) * 0.55 * size;
        g.position.set(c.x, c.y, 2);
        g.rotation.set(0, 0, c.from.turn + t * TAU * (mouth.x > c.from.x ? -1 : 1));
        g.scale.setScalar(mix(h.size, 0.92 * size, t));
        if (t >= 1) serve(c);
      }
      if (c.state === 'mouth') {
        // Tip in the mouth, leaves out in front.
        rabbit.head.getWorldQuaternion(quat);
        quat2.setFromAxisAngle(AXIS, -Math.PI / 2 - 0.10 + 0.05 * Math.sin(clock * 19) * s.eat);
        g.quaternion.copy(quat).multiply(quat2);
        const scale = 0.92 * size;
        v.set(0, c.left * LONG * scale - 0.03 * size, 0).applyQuaternion(g.quaternion);
        g.position.copy(mouth).add(v);
        g.scale.setScalar(scale);
      }
    }

    // --- the flowers, in the meadow or by its ears ---
    flowers.forEach((f, i) => {
      if (f.grown < 1) { f.grown = Math.min(1, f.grown + dt / (f.fly >= 0 ? 6 : 3)); dirty = true; }
      const k = smooth(0.4, 1, f.grown), gy = groundY(f.x);
      f.nudge = Math.max(0, f.nudge - dt * 1.4);
      const sway = still ? 0 : 0.05 * Math.sin(clock * 1.4 + i * 2) + f.nudge * 0.12 * Math.sin(clock * 16)
        + mouse.k * clamp((f.x - m.x) * 0.5, -0.25, 0.25) * Math.exp(-((f.x - m.x) ** 2) * 1.6) * Math.exp(-Math.max(0, m.y - 1.2));
      f.plant.position.set(f.x, gy, -1.4);
      f.plant.rotation.z = -sway;
      f.plant.scale.set(f.size, f.size * f.tall * Math.max(0.25, k), f.size);
      const top = f.tall * f.size * Math.max(0.25, k);
      f.bloom.position.set(f.x + Math.sin(sway) * top, gy + Math.cos(sway) * top, -1.3);
      f.bloom.rotation.z = -sway * 1.5;
      f.bloom.scale.setScalar(Math.max(0.001, 0.60 * f.size * k * (1 + 0.12 * f.nudge)));
      if (f.fly >= 0 || f.on) {
        // By the foot of its left or right ear.
        rabbit.head.localToWorld(v.set(0.02, 0.225, i ? -0.140 : 0.140));
        const worn = 0.27 * size;
        if (f.fly >= 0) {
          f.fly = Math.min(1, f.fly + dt / 0.6);
          const t = still ? 1 : smooth(0, 1, f.fly);
          f.worn.position.set(mix(f.from.x, v.x, t), mix(f.from.y, v.y, t) + 4 * t * (1 - t) * 0.5, 4);
          f.worn.rotation.z = (1 - t) * 5;
          f.worn.scale.setScalar(mix(0.6 * f.size, worn, t));
          if (f.fly >= 1) {
            f.fly = -1; f.on = true; glad = 1.2;
            celebrate(v.x, v.y, 8);
            say(flowers.every((q) => q.on) ? 'Claude Code and Codex. One rabbit.' : i ? 'Codex suits me.' : 'Claude Code suits me.');
          }
        } else {
          f.worn.position.set(v.x, v.y, v.z + 0.12);
          f.worn.rotation.z = (i ? -1 : 1) * 0.2 + s.roll;
          f.worn.scale.setScalar(worn);
        }
        f.worn.visible = true;
      }
    });

    // --- dirt, hearts and sparkles ---
    // Each alternating backstroke releases one fan of grit at the paw.
    const scoop = Math.floor(clock * 22 / Math.PI);
    if (!still && pose.dig > .25 && speed > .1 && scoop !== lastScoop) {
      lastScoop = scoop;
      const side = scoop % 2 ? -1 : 1;
      rabbit.paws[scoop % 2](v);
      const colour = soilColour(d);
      dust.add(v.x, v.y, .9, 0xcf9e74, side * .55, 1.25, .6);
      const grains = Math.ceil(5 + 9 * pose.dig * clamp(speed / 3, 0, 1));
      for (let i = 0; i < grains; i++) {
        const vx = side * (.7 + Math.random() * 1.95) + Math.sin(slope);
        const vy = 1.35 + Math.random() * 2.85;
        const c = toss(v.x + (Math.random() - .5) * .15, v.y, vx, vy,
          Math.random() < .72 ? -1.6 : 1.6, colour, i < 3 ? 1 : .48, 10.5);
        c.tunnel = true;
      }
    }
    flying = 0;
    for (let i = 0; i < DIRT; i++) {
      const c = clods[i];
      if (c.life <= 0) continue;
      c.life -= dt;
      const damping = Math.exp(-c.drag * dt);
      c.vx *= damping;
      c.vy = c.vy * damping - c.fall * dt;
      c.x += c.vx * dt; c.y += c.vy * dt;
      if (c.tunnel && c.y < 0) {
        const centre = pathX(-c.y);
        const wall = RADIUS - c.size;
        if (Math.abs(c.x - centre) > wall) {
          const side = Math.sign(c.x - centre);
          c.x = centre + side * wall;
          c.vx = -side * Math.abs(c.vx) * .32;
          c.vy *= .66;
          c.roll *= -.45;
          c.life = Math.min(c.life, .32);
        }
        if (c.y < -dig - RADIUS + c.size) c.life = 0;
      }
      c.spin += dt * c.roll;
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(c.spin * .68, c.spin * .37, c.spin);
      const radius = c.size * smooth(0, .17, c.life);
      dummy.scale.set(radius, radius * c.aspect, radius * .82);
      dummy.updateMatrix();
      dirt.setMatrixAt(i, dummy.matrix);
      if (c.life > 0) flying++;
    }
    dirt.instanceMatrix.needsUpdate = true;
    for (const f of [hearts, sparkles, snores, dust]) if (f.move(dt)) flying++;

    // --- what has been dug so far ---
    branches.forEach((b, i) => {
      b.grown = b.from === null ? 1 : smooth(0, 1, (dig - b.from + 0.2) / 1.7);
      uniforms.uBrP.value[i].z = b.grown;
    });
    uniforms.uDen.value.z = denIn;
    pockets.forEach((q, i) => {
      if (!q.r) return;
      if (q.k < 1) { q.k = Math.min(1, q.k + dt / 0.4); dirty = true; }
      uniforms.uPk.value[i].set(q.x, q.y, q.r * q.k * (1 + 0.5 * Math.sin(Math.PI * q.k) * (1 - q.k)));
    });
    stones.forEach((q, i) => {
      const b = branches[8 + i], k = smooth(0.85, 1, b.grown);
      q.size = L.wide ? 1 : 1.7;
      q.pop = Math.max(0, q.pop - dt * 2);
      if (q.pop > 0) dirty = true;
      q.mesh.position.set(b.bx, b.by, -0.5);
      q.mesh.scale.setScalar(k * q.size * (1 + 0.35 * Math.sin(Math.PI * q.pop)));
      q.mesh.visible = k > 0.01;
    });
    gems.forEach((q, i) => {
      const b = branches[12 + i], k = smooth(0.8, 1, b.grown), beat = still ? 0 : Math.sin(clock * 1.8 + i * Math.PI);
      q.size = L.wide ? 0.82 : 1.25;
      q.pop = Math.max(0, q.pop - dt * 1.6);
      q.face.visible = q.glow.visible = k > 0.01;
      q.face.position.set(b.bx, b.by + 0.02 * beat, -0.7);
      q.face.rotation.z = i ? 0 : clock * (still ? 0 : 0.12);
      q.face.scale.setScalar(k * q.size * (1 + 0.03 * beat + 0.3 * Math.sin(Math.PI * q.pop)));
      q.glow.position.set(b.bx, b.by, -0.8);
      q.glow.scale.setScalar(k * q.size * (2.5 + 0.18 * beat));
      if (q.face.visible && !still && Math.random() < dt * 0.9 && onScreen(b.by)) {
        const a = Math.random() * TAU;
        sparkles.add(b.bx + Math.cos(a) * 0.45 * q.size, b.by + Math.sin(a) * 0.45 * q.size, 0.13 * q.size, i ? IRIS : CLAY, 0, 0.25, 1.2);
      }
    });
    const nb = branches[11], nk = smooth(0.8, 1, nb.grown);
    note.position.set(nb.bx + 0.05, nb.by - 0.05, -0.5);
    note.scale.setScalar(Math.max(0.001, nk * (L.wide ? 1 : 1.5)));
    note.visible = nk > 0.01;
    const lifted = air + lift * 0.5;
    shadow.visible = onGrass > 0.6;
    shadow.position.set(x, groundY(x) + 0.01, -1);
    shadow.scale.set(size * (1.3 - 0.4 * lifted), size * 0.17, 1);
    shadow.material.opacity = 0.42 * onGrass * (1 - 0.6 * lifted);

    // --- light: day on the grass, the rabbit's own glow below ---
    const dark = smooth(0.5, 7, d), l = rabbit.light;
    l.uSky.value.set(mix(0.755, 0.59, dark), mix(0.755, 0.55, dark), mix(0.765, 0.55, dark));
    l.uEarth.value.set(mix(0.70, 0.41, dark), mix(0.625, 0.34, dark), mix(0.615, 0.34, dark));
    l.uSun.value.set(mix(0.35, 0.14, dark), mix(0.325, 0.12, dark), mix(0.27, 0.10, dark));
    l.uLamp.value.set(0.38 * dark, 0.33 * dark, 0.26 * dark);
    uniforms.uGlow.value = dark;
    uniforms.uRabbit.value.set(x, y + 0.2 * size);
    uniforms.uMouse.value.set(m.x, m.y, mouse.k);
    uniforms.uDig.value = dig;
    uniforms.uTime.value = clock;

    // The camera follows the page exactly.
    const top = (L.groundPx - scrollY) / L.ppu;
    camera.left = edgeL; camera.right = edgeR;
    camera.top = top; camera.bottom = top - L.H / L.ppu;
    camera.updateProjectionMatrix();
    uniforms.uOrigin.value.set(camera.left, camera.bottom);
    if (!idleSkip || flying || act) renderer.render(scene, camera);

    // The button that lies over the rabbit, and what it says.
    const sp = size * L.ppu, hx = L.tunnelPx + brow.x * L.ppu, hy = L.groundPx - scrollY - brow.y * L.ppu;
    const cx = (hx + L.tunnelPx + x * L.ppu) / 2, cy = (hy + L.groundPx - scrollY - y * L.ppu) / 2;
    button.style.width = `${(sp * 1.15).toFixed(1)}px`;
    button.style.height = `${(sp * 1.3).toFixed(1)}px`;
    button.style.transform = `translate(${(cx - sp * 0.575).toFixed(1)}px, ${(cy - sp * 0.72).toFixed(1)}px)`;
    if (bubble.classList.contains('on')) {
      const bx = clamp(hx, bubbleW / 2 + 12, L.W - bubbleW / 2 - 12);
      bubble.style.transform = `translate(${bx.toFixed(1)}px, ${Math.max(60, hy - sp * 0.92).toFixed(1)}px) translate(-50%, -100%)`;
      bubble.style.setProperty('--tail', `${(hx - bx + bubbleW / 2).toFixed(1)}px`);
    }
  }

  measure();
  addEventListener('resize', measure);
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  stillOnly.addEventListener('change', () => { dirty = true; });
  requestAnimationFrame(frame);
}
