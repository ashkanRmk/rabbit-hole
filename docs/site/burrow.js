// The landing page's scene: a cut through the ground, and a rabbit that digs
// down it as the page scrolls. One world unit is `ppu` pixels, the ground line
// is y = 0, and the tunnel's centre at the surface is x = 0.

import * as T from './vendor/three.min.js';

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

// A step's number lights up when the step reaches the middle of the window.
const stepWatch = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) e.target.classList.add('lit');
}, { rootMargin: '-35% 0px -45% 0px' });
for (const li of document.querySelectorAll('.steps li')) stepWatch.observe(li);

// --------------------------------------------------------------- maths ----

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;

const RADIUS = 0.86;      // of the tunnel
const BRANCHES = 14;

const canvas = document.getElementById('burrow');
const stillOnly = matchMedia('(prefers-reduced-motion: reduce)');

const L = {               // layout, filled by measure()
  W: 1, H: 1, ppu: 130, wide: true, tunnelPx: 0, groundPx: 0,
  den: 40, total: 42, amp: 0.6, textX: -1e4, line: 0.5,
};

// Where the tunnel is at depth d. The shader has the same function.
function pathX(d) {
  const k = smooth(0, 3, d) * (1 - smooth(L.den - 3, L.den, d));
  return k * L.amp * (0.62 * Math.sin(d * 0.55) + 0.38 * Math.sin(d * 0.23 + 1.3));
}

// ---------------------------------------------------------------- soil ----

const soilFragment = /* glsl */ `
precision highp float;
#define NB ${BRANCHES}
uniform vec2 uOrigin;
uniform float uInv, uTime, uDig, uTotal, uAmp, uR, uDenD, uTextX, uGlow;
uniform vec2 uRabbit;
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
  return k * uAmp * (.62 * sin(d * .55) + .38 * sin(d * .23 + 1.3));
}
float segment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0., 1.);
  return length(pa - ba * h);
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
    t = min(t, segment(p, a, b) - pr.x);
    t = min(t, length(p - b) - pr.y * smoothstep(.55, 1., pr.z));
  }
  if (uDen.z > 0.) {
    vec2 c = vec2(0., -uDenD - uDen.y * .35);
    vec2 r = uDen.xy * uDen.z;
    t = min(t, (length((p - c) / r) - 1.) * min(r.x, r.y));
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

void main() {
  vec2 p = uOrigin + gl_FragCoord.xy * uInv;
  float px = uInv * 1.5;
  float d = -p.y;
  float ground = .05 * sin(p.x * 1.3 + .5) + .03 * sin(p.x * 3.7);
  vec3 col;

  // Soil.
  vec3 soil = layers(d, p);
  soil *= .88 + .24 * fbm(p * 1.9);
  soil *= .94 + .12 * noise(p * 41.);
  float seam = sin((d + fbm(p * vec2(.3, 1.2)) * 1.6) * 7.);
  soil *= 1. + .05 * smoothstep(.9, 1., seam);

  // Stones, fewer where the text is.
  vec2 to;
  vec3 st = cells(p * 1.7, to);
  float stoneR = (.09 + .15 * st.z) * (1. + .3 * (noise(p * 9.) - .5));
  float quiet = mix(.35, 1., smoothstep(uTextX - .2, uTextX + .8, p.x));
  if (st.y > .86) {
    float edge = smoothstep(stoneR, stoneR - .025, st.x) * quiet;
    vec3 stone = mix(soil * 1.32, vec3(.34, .32, .32), .25);
    stone *= 1. + .2 * dot(to, vec2(.7, -.7)) / stoneR;
    soil = mix(soil, stone, edge);
  }
  // Far down the grains catch a little light.
  vec3 sp = cells(p * 5.3, to);
  float deep = smoothstep(.55, .9, d / uTotal);
  float twinkle = .6 + .4 * sin(uTime * 1.7 + sp.z * 40.);
  soil += deep * step(.93, sp.y) * smoothstep(.07, .0, sp.x) * twinkle * vec3(.75, .8, 1.);

  vec2 pw = p + .05 * (vec2(noise(p * 2.7), noise(p * 2.7 + 9.3)) - .5);
  float sd = dug(pw);
  vec2 dr = p - uRabbit;
  float glow = uGlow * exp(-dot(dr, dr) / 4.5);
  vec3 warm = vec3(1., .82, .58);

  vec3 wall = soil * mix(.68, 1., smoothstep(0., .5, sd));
  wall = mix(wall, soil * 1.4, smoothstep(.09, .0, sd) * .55);
  wall += warm * glow * .2;
  wall *= mix(.74, 1., smoothstep(uTextX - .4, uTextX + 1.4, p.x));
  wall *= mix(.72, 1., smoothstep(.0, .4, d));

  vec3 hollow = soil * .3 + vec3(.80, .92, .90) * .32 * exp(-max(d, 0.) * .55);
  hollow *= .78 + .22 * smoothstep(0., -.4, sd);
  hollow += warm * glow * .42;

  col = mix(hollow, wall, smoothstep(-px, px, sd));

  // Above the ground: sky, two hills and the grass.
  if (p.y > ground) {
    vec3 sky = mix(vec3(.933, .953, .870), vec3(.780, .895, .870), smoothstep(0., 6.5, p.y));
    float cloud = fbm(vec2(p.x * .2 + uTime * .012, p.y * .55 + 3.));
    sky = mix(sky, vec3(1.), smoothstep(.52, .78, cloud) * .6 * smoothstep(1.2, 3.2, p.y));
    float far = 1.05 + .45 * sin(p.x * .31 + 1.) + .18 * sin(p.x * .83 + 2.);
    sky = mix(sky, vec3(.745, .855, .745), smoothstep(far + px, far - px, p.y));
    float near = .46 + .22 * sin(p.x * .52 + 4.) + .08 * sin(p.x * 1.9);
    sky = mix(sky, vec3(.640, .790, .590), smoothstep(near + px, near - px, p.y));

    // Grass, with a gap where the hole is.
    float mouthR = uR * smoothstep(0., .7, uDig);
    float mouth = step(.001, uDig) * smoothstep(mouthR + .12, mouthR - .1, abs(p.x));
    float bx = p.x * 24.;
    float id = floor(bx);
    float lean = (fract(bx) - .5) * 2.;
    float blade = ground + (.1 + .17 * hash(vec2(id, 1.))) * (1. - lean * lean) * (1. - mouth);
    vec3 grass = mix(vec3(.36, .56, .30), vec3(.50, .70, .37), hash(vec2(id, 7.)));
    sky = mix(sky, grass, smoothstep(blade + px, blade - px, p.y));
    col = mix(sky, col, mouth * smoothstep(ground + .06, ground, p.y));
  }

  gl_FragColor = vec4(col, 1.);
}`;

const soilVertex = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 1., 1.); }`;

// --------------------------------------------------------------- scene ----

let renderer;
try {
  renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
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

  const hemi = new T.HemisphereLight(0xffffff, 0x7a6252, 1.5);
  const sun = new T.DirectionalLight(0xfff4e0, 1.6);
  sun.position.set(-2, 4, 6);
  const lamp = new T.PointLight(0xffd9a0, 0, 6, 1.4);
  scene.add(hemi, sun, lamp);

  // Three flat tones, for a drawn look.
  const tones = new T.DataTexture(new Uint8Array([120, 200, 255]), 3, 1, T.RedFormat);
  tones.minFilter = tones.magFilter = T.NearestFilter;
  tones.needsUpdate = true;
  const toon = (color) => new T.MeshToonMaterial({ color, gradientMap: tones });
  const ball = new T.SphereGeometry(0.5, 28, 20);
  const part = (geometry, material, parent, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    parent.add(m);
    return m;
  };

  // ------------------------------------------------------------ rabbit ----
  // Built facing +x. `turn` faces it left or right, `tilt` points its nose
  // up or down.

  const fur = toon(0xf7f1e7), white = toon(0xffffff), pink = toon(0xf4a3b8);
  const ink = new T.MeshBasicMaterial({ color: 0x2b1d17 });
  const glint = new T.MeshBasicMaterial({ color: 0xffffff });

  const rabbit = new T.Group();
  const turn = new T.Group();
  const tilt = new T.Group();
  rabbit.add(turn); turn.add(tilt);
  rabbit.scale.setScalar(1.5);
  scene.add(rabbit);

  const torso = part(ball, fur, tilt, 0, 0, 0, 0.62, 0.5, 0.46);
  part(ball, fur, tilt, -0.17, -0.01, 0, 0.56, 0.56, 0.5);
  part(ball, fur, tilt, 0.2, 0, 0, 0.4, 0.42, 0.4);
  const tail = part(ball, white, tilt, -0.45, 0.08, 0, 0.18);

  const head = new T.Group();
  head.position.set(0.36, 0.13, 0);
  tilt.add(head);
  part(ball, fur, head, 0, 0, 0, 0.4, 0.36, 0.35);
  part(ball, fur, head, 0.14, -0.05, 0, 0.24, 0.19, 0.24);
  const nose = part(ball, pink, head, 0.255, -0.03, 0, 0.06);
  const eyes = [1, -1].map((side) => {
    const eye = part(ball, ink, head, 0.075, 0.04, 0.14 * side, 0.07, 0.07, 0.05);
    part(ball, glint, head, 0.095, 0.058, 0.162 * side, 0.022);
    return eye;
  });

  const earShape = new T.CapsuleGeometry(0.052, 0.3, 6, 14);
  const earInside = new T.CapsuleGeometry(0.03, 0.24, 6, 12);
  const ears = [1, -1].map((side) => {
    const ear = new T.Group();
    ear.position.set(-0.06, 0.13, 0.075 * side);
    head.add(ear);
    part(earShape, fur, ear, 0, 0.2, 0, 1, 1, 0.5);
    part(earInside, pink, ear, 0, 0.2, 0.022 * side, 1, 1, 0.35);
    return ear;
  });

  const legShape = new T.CapsuleGeometry(0.05, 0.16, 6, 12);
  const frontLegs = [1, -1].map((side) => {
    const leg = new T.Group();
    leg.position.set(0.21, -0.13, 0.11 * side);
    tilt.add(leg);
    part(legShape, fur, leg, 0, -0.11, 0);
    part(ball, white, leg, 0.015, -0.23, 0, 0.12, 0.1, 0.11);
    return leg;
  });
  const footShape = new T.CapsuleGeometry(0.045, 0.2, 6, 12);
  const hindLegs = [1, -1].map((side) => {
    const leg = new T.Group();
    leg.position.set(-0.19, -0.11, 0.15 * side);
    tilt.add(leg);
    part(ball, fur, leg, 0, -0.03, 0, 0.32, 0.36, 0.17);
    const foot = part(footShape, white, leg, 0.09, -0.21, 0);
    foot.rotation.z = Math.PI / 2;
    return leg;
  });

  // -------------------------------------------------------------- dirt ----

  const DIRT = 110;
  const dirt = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), toon(0xffffff), DIRT);
  dirt.instanceMatrix.setUsage(T.DynamicDrawUsage);
  dirt.frustumCulled = false;
  scene.add(dirt);
  const clods = Array.from({ length: DIRT }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, life: 0, size: 0, spin: 0 }));
  const dummy = new T.Object3D();
  const tint = new T.Color();
  let nextClod = 0, owed = 0, flying = 0;
  for (let i = 0; i < DIRT; i++) { dummy.scale.setScalar(0); dummy.updateMatrix(); dirt.setMatrixAt(i, dummy.matrix); dirt.setColorAt(i, tint.set(0x5a4032)); }

  const LAYERS = [[0, 0x33241c], [0.08, 0x4d3124], [0.3, 0x5f3b2b], [0.52, 0x4d3939], [0.74, 0x302a3b], [1, 0x18142b]];
  const c1 = new T.Color(), c2 = new T.Color();
  function soilColour(d, out) {
    const t = clamp(d / L.total, 0, 1);
    let i = 1;
    while (i < LAYERS.length - 1 && LAYERS[i][0] < t) i++;
    const [t0, a] = LAYERS[i - 1], [t1, b] = LAYERS[i];
    return out.copy(c1.set(a)).lerp(c2.set(b), clamp((t - t0) / (t1 - t0), 0, 1)).multiplyScalar(1.75);
  }

  // ------------------------------------------------- things in the soil ----

  // What was dug out, beside the hole.
  const mound = part(ball, toon(0x8a6248), scene, -1.3, -0.04, -0.4, 1.7, 0.5, 0.9);

  // A radish and a carrot, growing where the rabbit can find them.
  const leaf = toon(0x6ea857);
  const leafShape = new T.CapsuleGeometry(0.04, 0.26, 4, 8);
  function root(colour, x, length, width) {
    const g = new T.Group();
    const body = part(new T.ConeGeometry(width, length, 14), toon(colour), g, 0, -length / 2 - 0.02, 0);
    body.rotation.z = Math.PI;
    part(ball, toon(colour), g, 0, -0.03, 0, width * 2, width * 1.1, width * 2);
    for (const a of [-0.5, 0, 0.5]) {
      const l = part(leafShape, leaf, g, Math.sin(a) * 0.17, 0.17, 0, 1, 1, 0.5);
      l.rotation.z = -a;
    }
    g.position.set(x, 0.02, -0.6);
    scene.add(g);
    return g;
  }
  const roots = [root(0xe9557f, 2.6, 0.42, 0.17), root(0xf0913c, 3.5, 0.78, 0.13), root(0xe9557f, -2.4, 0.36, 0.15)];

  // The page of notes, and the three numbered stones at the fork.
  function drawn(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }
  const noteTex = drawn(256, 330, (g, w, h) => {
    g.fillStyle = '#f5efe4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2b1d17'; g.font = '800 40px Figtree, system-ui, sans-serif';
    g.fillText('IDEA.md', 24, 62);
    g.fillStyle = '#e9557f'; g.fillRect(24, 82, 120, 8);
    g.fillStyle = 'rgba(43,29,23,.42)';
    [124, 152, 180, 228, 256, 284].forEach((y, i) => g.fillRect(24, y, [196, 170, 120, 190, 150, 100][i], 9));
  });
  const note = new T.Mesh(new T.PlaneGeometry(0.62, 0.8), new T.MeshBasicMaterial({ map: noteTex }));
  note.rotation.z = 0.12;
  scene.add(note);

  const paintStone = (g, n) => {
    g.clearRect(0, 0, 128, 128);
    g.fillStyle = '#f5efe4'; g.beginPath(); g.arc(64, 64, 58, 0, TAU); g.fill();
    g.fillStyle = '#2b1d17'; g.font = '84px Caprasimo, Georgia, serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(n), 64, 70);
  };
  const stones = [1, 2, 3].map((n) => {
    const tex = drawn(128, 128, (g) => paintStone(g, n));
    const mesh = new T.Mesh(new T.PlaneGeometry(0.52, 0.52), new T.MeshBasicMaterial({ map: tex, transparent: true }));
    scene.add(mesh);
    return { mesh, tex, n };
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
    L.ppu = L.wide ? clamp(L.W / 11, 104, 138) : 88;
    L.line = L.wide ? 0.5 : 0.72;       // how far down the window the rabbit keeps
    const wrap = document.querySelector('.hero .wrap').getBoundingClientRect();
    L.tunnelPx = L.wide ? wrap.left + wrap.width * 0.77 : L.W * 0.5;
    L.groundPx = pageY(document.getElementById('ground'));
    const deepest = (document.documentElement.scrollHeight - innerHeight + L.H * L.line - L.groundPx) / L.ppu;
    L.den = Math.max(8, Math.min(depthAt(pageY(document.getElementById('den-mark'))), deepest));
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
      L.amp = 0.4;
      L.textX = -1e4;
      left = clamp(L.tunnelPx / L.ppu - 0.5, 0.8, 1.9);
    }
    const right = clamp(room / L.ppu - 0.6, 0.8, 3.2);

    const mid = (name) => { const el = stepEl(name); return depthAt(pageY(el) + el.offsetHeight / 2); };
    const fan = mid('fan'), old = mid('old'), fork = mid('fork'), nook = mid('nook');
    const at = (d) => [pathX(d), -d];
    const run = (d, dx, dy, r, end, from = d) => {
      const [x, y] = at(d);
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
    ];
    for (let i = 0; i < BRANCHES; i++) {
      const b = branches[i];
      if (b) uniforms.uBrA.value[i].set(b.ax, b.ay, b.bx, b.by);
      uniforms.uBrP.value[i].set(b ? b.r : 0, b ? b.end : 0, 0);
    }
    uniforms.uTotal.value = L.total;
    uniforms.uAmp.value = L.amp;
    uniforms.uDenD.value = L.den;
    uniforms.uTextX.value = L.textX;

    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(L.W, L.H, false);
    uniforms.uInv.value = 1 / (L.ppu * dpr);
    roots.forEach((r, i) => { r.position.x = L.wide ? [2.65, -4.4, -2.5][i] : [-1.7, 9, 9][i]; });
    dirty = true;
  }

  // ---------------------------------------------------------- animation ----

  let depth = 0;          // of the rabbit; below zero it is still on the grass
  let dig = 0;            // the deepest it has been
  let speed = 0;
  const pose = { dig: 0, down: 0, up: 0 };
  let facing = Math.PI;
  let clock = 0, last = performance.now(), dirty = true, idleSkip = false, ready = false;
  let twitchAt = 2, blinkAt = 3;

  const target = () => clamp((scrollY + L.H * L.line - L.groundPx) / L.ppu, -1, L.den);

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const still = stillOnly.matches;

    const want = target();
    if (!ready) { depth = want; dig = Math.max(depth, 0); ready = true; }
    const before = depth;
    if (still) depth = want;
    else depth += (want - depth) * (1 - Math.exp(-dt * 5.5));
    const v = dt > 0 ? (depth - before) / dt : 0;
    speed += (v - speed) * (1 - Math.exp(-dt * 12));
    const atTip = depth > dig - 0.12 && depth > -0.2 && depth < L.den - 0.05;
    if (depth > dig) dig = depth;

    const moving = Math.abs(speed) > 0.02 || Math.abs(want - depth) > 0.002;
    if (still) {
      if (!moving && !dirty) return;
    } else if (!moving && !flying && !dirty) {
      idleSkip = !idleSkip;                    // sitting still: half the frames will do
      if (idleSkip) return;
    }
    dirty = false;
    clock += dt;

    const go = smooth(0.12, 1.1, Math.abs(speed));
    const ease = 1 - Math.exp(-dt * 9);
    pose.dig += ((speed > 0 && atTip ? go : 0) - pose.dig) * ease;
    pose.down += ((speed > 0 && !atTip && depth > 0 ? go : 0) - pose.down) * ease;
    pose.up += ((speed < 0 && depth > 0 ? go : 0) - pose.up) * ease;
    if (still) { pose.dig = pose.down = pose.up = 0; }
    const sit = clamp(1 - pose.dig - pose.down - pose.up, 0, 1);

    // Where it is.
    const d = Math.max(depth, 0);
    const above = clamp(-depth, 0, 1);
    const hop = smooth(0, 1, above);
    const denIn = smooth(L.den - 1.2, L.den, dig);
    let x = pathX(d) + (L.wide ? 1.25 : 1.0) * hop;
    let y = -d + 0.6 * hop + 0.45 * Math.sin(Math.PI * above) * (1 - hop * 0.2);
    y -= smooth(L.den - 0.6, L.den, d) * (uniforms.uDen.value.y * 1.35 - 0.74);
    const slope = Math.atan((pathX(d + 0.05) - pathX(d - 0.05)) / 0.1);
    const bounce = (pose.down + pose.up) * Math.abs(Math.sin(clock * 11)) * 0.07;
    const shake = pose.dig * Math.sin(clock * 44) * 0.018;
    rabbit.position.set(x, y + bounce + shake, 0);

    // How it holds itself.
    const wantFacing = sit > 0.5 ? Math.PI : 0;
    facing += (wantFacing - facing) * (1 - Math.exp(-dt * 7));
    if (still) facing = wantFacing;
    turn.rotation.y = facing;
    const downTilt = -Math.PI / 2 + slope;
    const upTilt = Math.PI / 2 - slope;
    tilt.rotation.z = sit * 0.5 + (pose.dig + pose.down) * downTilt + pose.up * upTilt;
    head.rotation.z = sit * -0.42 + pose.dig * 0.2 + pose.up * -0.15;

    const fast = clock * 24;
    frontLegs.forEach((leg, i) => {
      const paw = Math.sin(fast + i * Math.PI);
      leg.rotation.z = sit * -0.45 + pose.dig * (0.55 + 0.75 * paw) + (pose.down + pose.up) * (0.4 + 0.5 * Math.sin(clock * 11 + i));
    });
    hindLegs.forEach((leg, i) => {
      leg.rotation.z = sit * -0.5 + pose.dig * (-0.25 + 0.4 * Math.sin(clock * 12 + i * Math.PI)) + (pose.down + pose.up) * (-0.5 + 0.5 * Math.sin(clock * 11 + 2 + i));
    });

    let twitch = 0;
    if (!still) {
      if (clock > twitchAt) twitchAt = clock + 2.2 + Math.random() * 3.5;
      twitch = Math.max(0, 1 - Math.abs(twitchAt - clock - 0.35) / 0.18);
      if (clock > blinkAt) blinkAt = clock + 2.5 + Math.random() * 3;
      const blink = Math.abs(blinkAt - clock - 0.2) < 0.07 ? 0.12 : 1;
      for (const eye of eyes) eye.scale.y = 0.07 * blink;
      nose.scale.setScalar(0.06 * (1 + 0.14 * Math.sin(clock * 9) * sit));
      torso.scale.y = 0.5 * (1 + 0.02 * Math.sin(clock * 2.4));
      tail.position.y = 0.08 + pose.dig * 0.02 * Math.sin(clock * 30);
    }
    ears.forEach((ear, i) => {
      const back = pose.dig * 2.0 + pose.down * 2.3 + pose.up * 1.5;
      ear.rotation.z = sit * (0.28 + i * 0.22) + back + (i ? twitch * 0.45 : 0);
      ear.rotation.x = (i ? -1 : 1) * sit * 0.16;
    });

    // Dirt flies while it digs.
    if (!still && pose.dig > 0.25) {
      owed += dt * 70 * pose.dig * clamp(speed / 2, 0.3, 1.6);
      while (owed >= 1) {
        owed -= 1;
        const c = clods[nextClod];
        const side = Math.random() * 2 - 1;
        c.x = x + side * 0.5; c.y = y - 0.6; c.z = Math.random() < 0.8 ? -0.9 : 0.9;
        c.vx = side * (0.8 + Math.random() * 1.4) + Math.sin(slope) * 1.5;
        c.vy = 2.4 + Math.random() * 3.6;
        c.life = 0.55 + Math.random() * 0.5;
        c.size = 0.03 + Math.random() * 0.05;
        c.spin = Math.random() * 6;
        soilColour(d, tint).multiplyScalar(0.8 + Math.random() * 0.5);
        dirt.setColorAt(nextClod, tint);
        nextClod = (nextClod + 1) % DIRT;
      }
      dirt.instanceColor.needsUpdate = true;
    }
    flying = 0;
    for (let i = 0; i < DIRT; i++) {
      const c = clods[i];
      if (c.life <= 0) continue;
      c.life -= dt;
      c.vy -= 9 * dt;
      c.x += c.vx * dt; c.y += c.vy * dt;
      const s = c.life > 0 ? c.size * Math.min(1, c.life * 4) : 0;
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(c.spin + clock * 5, c.spin, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      dirt.setMatrixAt(i, dummy.matrix);
      if (c.life > 0) flying++;
    }
    dirt.instanceMatrix.needsUpdate = true;

    // What has been dug so far.
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      const grown = b.from === null ? 1 : smooth(0, 1, (dig - b.from + 0.2) / 1.7);
      uniforms.uBrP.value[i].z = grown;
      b.grown = grown;
    }
    uniforms.uDen.value.z = denIn;
    stones.forEach((s, i) => {
      const b = branches[8 + i];
      const k = smooth(0.85, 1, b.grown);
      s.mesh.position.set(b.bx, b.by, -0.5);
      s.mesh.scale.setScalar(k);
      s.mesh.visible = k > 0.01;
    });
    const nb = branches[11];
    const nk = smooth(0.8, 1, nb.grown);
    note.position.set(nb.bx + 0.05, nb.by - 0.05, -0.5);
    note.scale.setScalar(nk);
    note.visible = nk > 0.01;
    mound.scale.set(1.7, 0.5, 0.9).multiplyScalar(smooth(0, 5, dig));

    // Light: day on the grass, the rabbit's own glow below.
    const dark = smooth(0.5, 7, d);
    hemi.intensity = mix(1.55, 0.85, dark);
    sun.intensity = mix(1.6, 0.75, dark);
    lamp.intensity = dark * 2.2;
    lamp.position.set(x, y + 0.2, 1.6);
    uniforms.uGlow.value = dark;
    uniforms.uRabbit.value.set(x, y);
    uniforms.uDig.value = dig;
    uniforms.uTime.value = clock;

    // The camera follows the page exactly.
    const top = (L.groundPx - scrollY) / L.ppu;
    camera.left = -L.tunnelPx / L.ppu;
    camera.right = (L.W - L.tunnelPx) / L.ppu;
    camera.top = top;
    camera.bottom = top - L.H / L.ppu;
    camera.updateProjectionMatrix();
    uniforms.uOrigin.value.set(camera.left, camera.bottom);

    renderer.render(scene, camera);
  }

  measure();
  addEventListener('resize', measure);
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  stillOnly.addEventListener('change', () => { dirty = true; });
  requestAnimationFrame(frame);
}
