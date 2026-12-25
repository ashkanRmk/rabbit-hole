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
  for (int i = 0; i < NP; i++) {
    if (uPk[i].z > 0.) t = min(t, length(p - uPk[i].xy) - uPk[i].z);
  }
  if (uDen.z > 0.) {
    vec2 c = vec2(uEnd, -uDenD - uDen.y * .35);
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
  vec2 dm = p - uMouse.xy;
  float torch = uMouse.z * exp(-dot(dm, dm) / 1.3) * smoothstep(.0, .6, d);

  vec3 wall = soil * mix(.68, 1., smoothstep(0., .5, sd));
  wall = mix(wall, soil * 1.4, smoothstep(.09, .0, sd) * .55);
  wall += warm * (glow * .2 + torch * .11);
  wall *= mix(.74, 1., smoothstep(uTextX - .4, uTextX + 1.4, p.x));
  wall *= mix(.72, 1., smoothstep(.0, .4, d));

  vec3 hollow = soil * .3 + vec3(.80, .92, .90) * .32 * exp(-max(d, 0.) * .55);
  hollow *= .78 + .22 * smoothstep(0., -.4, sd);
  hollow += warm * (glow * .42 + torch * .2);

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
    // It leans in the wind, and away from the pointer.
    float near2 = p.x - uMouse.x;
    float push = uMouse.z * near2 * exp(-near2 * near2 * 2.2) * exp(-uMouse.y * uMouse.y * .9);
    float lift = max(p.y - ground, 0.);
    float bx = (p.x - lift * (push * 3.4 + .16 * sin(uTime * 1.3 + p.x * .9))) * 24.;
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
    uEnd: { value: 0 }, uMouse: { value: new T.Vector3() },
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
    const shine = part(ball, glint, head, 0.095, 0.058, 0.162 * side, 0.022);
    return { eye, shine };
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

  function throwDirt(x, y, vx, vy, z, d) {
    const c = clods[nextClod];
    c.x = x; c.y = y; c.z = z; c.vx = vx; c.vy = vy;
    c.life = 0.55 + Math.random() * 0.5;
    c.size = (0.03 + Math.random() * 0.05) * (L.wide ? 1 : 1.4);
    c.spin = Math.random() * 6;
    dirt.setColorAt(nextClod, soilColour(d, tint).multiplyScalar(0.8 + Math.random() * 0.5));
    dirt.instanceColor.needsUpdate = true;
    nextClod = (nextClod + 1) % DIRT;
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
  const roots = [root(0xe9557f, 2.6, 0.42, 0.17), root(0xf0913c, 3.5, 0.46, 0.13), root(0xe9557f, -2.4, 0.36, 0.15)];

  // What a visitor's own digging can turn up.
  const finds = [root(0xf0913c, 0, 0.6, 0.13), root(0xe9557f, 0, 0.42, 0.17), root(0xf0913c, 0, 0.5, 0.14)];
  for (const f of finds) f.visible = false;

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
    uniforms.uDen.value.x = L.wide ? 2.1 : 3.1;
    uniforms.uDen.value.y = L.wide ? 1.3 : 1.9;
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
    if (!L.wide) {
      // Beside the text there is no room, so the side tunnels run to the left
      // in the gap below each step.
      const below = (name, part) => {
        const el = stepEl(name);
        return depthAt(pageY(el) + el.offsetHeight + L.H * 0.44 * part);
      };
      const reach = L.tunnelPx / L.ppu;
      const f = (part) => below('fan', part), o = below('old', 0.45), k = (part) => below('fork', part);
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

    const dpr = Math.min(devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(L.W, L.H, false);
    uniforms.uInv.value = 1 / (L.ppu * dpr);
    roots.forEach((r, i) => { r.position.x = L.wide ? [2.65, -4.4, -2.5][i] : [-5.6, 99, 99][i]; });
    grassX = null;
    dirty = true;
  }

  // ---------------------------------------------------------- animation ----

  let depth = 0;          // of the rabbit; below zero it is still on the grass
  let dig = 0;            // the deepest it has been
  let speed = 0;
  const pose = { dig: 0, down: 0, up: 0 };
  let facing = -Math.PI;
  let clock = 0, last = performance.now(), dirty = true, idleSkip = false, ready = false;
  let twitchAt = 2, blinkAt = 3;

  const target = () => clamp((scrollY + L.H * L.line - L.groundPx) / L.ppu
    + L.extra * smooth(L.lastScroll - L.H * 0.9, L.lastScroll, scrollY), -1, L.den);

  // ------------------------------------------------------- the visitor ----
  // The rabbit looks at the pointer, follows it across the grass, likes to be
  // stroked and jumps when it is clicked. A click in the soil digs a pocket.

  const LEFT = -Math.PI;  // turning by way of -90 degrees shows its face
  const button = document.getElementById('rabbit');
  const bubble = document.getElementById('says');
  button.hidden = false;

  const mouse = { cx: 0, cy: 0, at: -1e9, touch: false, on: false, k: 0 };
  let grassX = null, goal = null, walking = false, walk = 0;
  let jump = 1, flip = false, clicks = 0;
  let stroke = 0, pet = 0, pettedAt = -1e9;
  let look = LEFT, pitch = 0, yaw = 0.3, perk = 0;
  let quietAt = 0, bubbleW = 0, digs = 0;
  const pockets = Array.from({ length: POCKETS }, () => ({ x: 0, y: 0, r: 0, k: 1, find: null }));

  const toWorld = (cx, cy) => ({ x: (cx - L.tunnelPx) / L.ppu, y: (L.groundPx - scrollY - cy) / L.ppu });
  const leap = (turnOver = false) => { if (!stillOnly.matches && jump >= 1) { jump = 0; flip = turnOver; } };

  function say(text) {
    bubble.textContent = text;
    bubble.classList.add('on');
    bubbleW = bubble.offsetWidth;
    quietAt = performance.now() + 2200 + text.length * 45;
    dirty = true;
  }

  const LINES = [
    'What else could it be?',
    'Who is it for?',
    'What do people do today instead?',
    'If I disagreed, I would say so.',
    'It is your idea. I only dig.',
    'Dropping it is fine too.',
  ];
  const WAYS = ['1. Go deeper on one thread.', '2. Look something up.', '3. Test the weak spot.'];

  button.addEventListener('click', () => {
    say(LINES[clicks % LINES.length]);
    clicks++;
    leap(clicks % 3 === 0);
  });

  function digPocket(w) {
    const r = (0.36 + Math.random() * 0.14) * (L.wide ? 1 : 1.6);
    const slot = pockets[digs % POCKETS];
    if (slot.find) slot.find.visible = false;
    Object.assign(slot, { x: w.x, y: Math.min(w.y, -r - 0.12), r, k: stillOnly.matches ? 1 : 0, find: null });
    if (digs % 3 === 0) {
      const f = finds[(digs / 3) % finds.length];
      for (const other of pockets) if (other.find === f) other.find = null;
      slot.find = f;
      f.visible = true;
      f.position.set(slot.x, slot.y + r * 0.1, -0.5);
      f.rotation.z = Math.random() * 0.8 - 0.4;
      say(digs === 0 ? 'Not what I was looking for. Still good.' : 'You are good at this.');
      leap();
    }
    digs++;
    if (!stillOnly.matches) {
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * TAU;
        throwDirt(slot.x + Math.cos(a) * r * 0.6, slot.y + Math.sin(a) * r * 0.6,
          Math.cos(a) * 1.6, 1.2 + Math.random() * 2.6, 0.9, -slot.y);
      }
    }
    dirty = true;
  }

  function press(e) {
    if (e.target.closest?.('a, button, p, h1, h2, h3, dl, .code')) return;
    if (String(getSelection())) return;
    const w = toWorld(e.clientX, e.clientY);
    if (w.y > 0.05) { goal = w.x; leap(); dirty = true; return; }
    const hit = stoneAt(w);
    if (hit >= 0) { say(WAYS[hit]); stones[hit].pop = 1; return; }
    if (note.visible && Math.hypot(w.x - note.position.x, w.y - note.position.y) < 0.5 * note.scale.x) {
      say('Your notes. They are still here tomorrow.');
      return;
    }
    const d = -w.y;
    if (d < dig && Math.abs(w.x - pathX(d)) < RADIUS) { leap(); return; }
    digPocket(w);
  }
  const stoneAt = (w) => stones.findIndex((s) => s.mesh.visible
    && Math.hypot(w.x - s.mesh.position.x, w.y - s.mesh.position.y) < 0.42 * s.size);

  let down = null;
  addEventListener('pointerdown', (e) => {
    down = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null;
    seen(e);
  }, { passive: true });
  addEventListener('pointerup', (e) => {
    if (down && e.timeStamp - down.t < 500 && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8) press(e);
    down = null;
  });
  addEventListener('pointercancel', () => { down = null; });
  addEventListener('pointermove', seen, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse.on = false; });

  function seen(e) {
    if (!e.isPrimary) return;
    if (mouse.on && e.target === button) stroke += Math.hypot(e.clientX - mouse.cx, e.clientY - mouse.cy);
    mouse.cx = e.clientX; mouse.cy = e.clientY;
    mouse.at = performance.now();
    mouse.touch = e.pointerType !== 'mouse';
    mouse.on = true;
    if (!mouse.touch) document.body.style.cursor = stoneAt(toWorld(e.clientX, e.clientY)) >= 0 ? 'pointer' : '';
    if (!stillOnly.matches) dirty = true;
  }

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

    const moving = Math.abs(speed) > 0.02 || Math.abs(want - depth) > 0.002
      || jump < 1 || walking || pet > 0.02 || now - mouse.at < 900;
    if (bubble.classList.contains('on') && now > quietAt) { bubble.classList.remove('on'); }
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
    // On a phone the rabbit is bigger where there is room: on the grass and in
    // the chamber at the bottom.
    const size = L.wide ? 1.5 : mix(1.5, 2.3, Math.max(hop, smooth(L.den - 1.2, L.den, d)));
    rabbit.scale.setScalar(size);

    // The pointer, in the scene's units.
    const m = toWorld(mouse.cx, mouse.cy);
    const heeds = !still && mouse.on && (!mouse.touch || now - mouse.at < 1600);
    mouse.k += ((heeds ? 1 : 0) - mouse.k) * (1 - Math.exp(-dt * 6));

    // On the grass it hops after the pointer, and stays on its side of the hole.
    const edgeL = -L.tunnelPx / L.ppu, edgeR = (L.W - L.tunnelPx) / L.ppu;
    if (grassX === null) { grassX = L.wide ? 1.25 : -1.9; goal = null; }
    let from = L.wide ? Math.max(edgeL, L.textX) + 0.9 : edgeL + 1.3;
    let to = edgeR - (L.wide ? 0.9 : 1.35);
    if (dig > 0.05) { if (L.wide) from = 1.25; else to = -1.9; }
    if (heeds && !mouse.touch && m.y > -1.2 && now - mouse.at < 2500) goal = m.x;
    const go2 = goal === null ? 0 : clamp(goal, from, Math.max(from, to)) - grassX;
    if (hop < 0.98 || still) walking = false;
    else if (Math.abs(go2) > 1) walking = true;
    else if (Math.abs(go2) < 0.12) walking = false;
    if (walking) grassX += Math.sign(go2) * Math.min(Math.abs(go2), dt * 2.6);
    walk += ((walking ? 1 : 0) - walk) * ease;

    if (jump < 1) jump = Math.min(1, jump + dt / (flip ? 0.75 : 0.5));
    const air = 4 * jump * (1 - jump);

    let x = pathX(d) + (grassX - pathX(0)) * hop;
    let y = -d + 0.4 * size * hop + 0.45 * Math.sin(Math.PI * above) * (1 - hop * 0.2);
    y -= smooth(L.den - 0.6, L.den, d) * (uniforms.uDen.value.y * 1.35 - 0.49 * size);
    y += air * (flip ? 0.75 : 0.45) + walk * Math.abs(Math.sin(clock * 9)) * 0.22;
    const slope = Math.atan((pathX(d + 0.05) - pathX(d - 0.05)) / 0.1);
    const bounce = (pose.down + pose.up) * Math.abs(Math.sin(clock * 11)) * 0.07;
    const shake = pose.dig * Math.sin(clock * 44) * 0.018;
    rabbit.position.set(x, y + bounce + shake, 0);

    // How it holds itself.
    const dx = m.x - x, dy = m.y - (y + 0.2 * size);
    if (heeds && Math.abs(dx) > 0.35) look = dx > 0 ? 0 : LEFT;
    if (walking) look = go2 > 0 ? 0 : LEFT;
    if (!mouse.on && !walking) look = LEFT;
    const wantFacing = sit > 0.5 ? look : 0;
    facing += (wantFacing - facing) * (1 - Math.exp(-dt * 7));
    if (still) facing = wantFacing;
    turn.rotation.y = facing;
    const downTilt = -Math.PI / 2 + slope;
    const upTilt = Math.PI / 2 - slope;
    tilt.rotation.z = sit * (0.5 - 0.35 * walk) + (pose.dig + pose.down) * downTilt + pose.up * upTilt;
    if (flip) tilt.rotation.z += TAU * smooth(0, 1, jump);
    if (jump >= 1) flip = false;

    // Being stroked: it shuts its eyes, folds its ears and leans in.
    stroke *= Math.exp(-dt * 1.6);
    pet += ((stroke > 90 && !still ? 1 : 0) - pet) * (1 - Math.exp(-dt * 5));
    if (pet > 0.7 && now - pettedAt > 14000) { pettedAt = now; say('Go on. I am listening.'); }

    // The nearer the pointer, the more its face turns to the visitor.
    const nearby = mouse.k * (1 - pet);
    const settle = 1 - Math.exp(-dt * 8);
    pitch += (nearby * clamp(Math.atan2(dy, Math.max(Math.abs(dx), 0.5)), -0.55, 0.8) - pitch) * settle;
    yaw += ((heeds ? 0.95 * (1 - clamp(Math.abs(dx) / 3.2, 0, 0.8)) : 0.3) - yaw) * settle;
    perk += (nearby * (1 - smooth(0.8, 2.6, Math.hypot(dx, dy))) - perk) * settle;
    head.rotation.z = sit * (-0.42 + pitch - pet * 0.25) + pose.dig * 0.2 + pose.up * -0.15;
    head.rotation.y = -Math.cos(facing) * sit * yaw;
    turn.rotation.x = pet * 0.1 * Math.sin(clock * 5);

    const fast = clock * 24;
    frontLegs.forEach((leg, i) => {
      const paw = Math.sin(fast + i * Math.PI);
      leg.rotation.z = sit * -0.45 + pose.dig * (0.55 + 0.75 * paw) + (pose.down + pose.up) * (0.4 + 0.5 * Math.sin(clock * 11 + i)) + (walk + air) * (0.5 + 0.5 * Math.sin(clock * 18 + i));
    });
    hindLegs.forEach((leg, i) => {
      leg.rotation.z = sit * -0.5 + pose.dig * (-0.25 + 0.4 * Math.sin(clock * 12 + i * Math.PI)) + (pose.down + pose.up) * (-0.5 + 0.5 * Math.sin(clock * 11 + 2 + i)) - (walk + air) * (0.3 + 0.5 * Math.sin(clock * 18 + 2 + i));
    });

    let twitch = 0;
    if (!still) {
      if (clock > twitchAt) twitchAt = clock + 2.2 + Math.random() * 3.5;
      twitch = Math.max(0, 1 - Math.abs(twitchAt - clock - 0.35) / 0.18);
      if (clock > blinkAt) blinkAt = clock + 2.5 + Math.random() * 3;
      const blink = Math.abs(blinkAt - clock - 0.2) < 0.07 ? 0.12 : 1;
      const open = Math.min(blink, 1 - 0.85 * pet);
      for (const { eye, shine } of eyes) { eye.scale.y = 0.07 * open * (1 + 0.15 * perk); shine.visible = open > 0.6; }
      nose.scale.setScalar(0.06 * (1 + 0.14 * Math.sin(clock * 9) * sit));
      torso.scale.y = 0.5 * (1 + 0.02 * Math.sin(clock * 2.4));
      tail.position.y = 0.08 + pose.dig * 0.02 * Math.sin(clock * 30);
    }
    ears.forEach((ear, i) => {
      const back = pose.dig * 2.0 + pose.down * 2.3 + pose.up * 1.5;
      ear.rotation.z = sit * mix(0.28 + i * 0.22, 0.06 + i * 0.08, perk) + pet * 0.9 + air * 0.5 + back + (i ? twitch * 0.45 : 0);
      ear.rotation.x = (i ? -1 : 1) * sit * 0.16;
    });

    // Dirt flies while it digs.
    if (!still && pose.dig > 0.25) {
      owed += dt * 70 * pose.dig * clamp(speed / 2, 0.3, 1.6);
      while (owed >= 1) {
        owed -= 1;
        const side = Math.random() * 2 - 1;
        throwDirt(x + side * 0.5, y - 0.6,
          side * (0.8 + Math.random() * 1.4) + Math.sin(slope) * 1.5, 2.4 + Math.random() * 3.6,
          Math.random() < 0.8 ? -0.9 : 0.9, d);
      }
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
    pockets.forEach((q, i) => {
      if (!q.r) return;
      if (q.k < 1) { q.k = Math.min(1, q.k + dt / 0.4); dirty = true; }
      const grown = q.k * (1 + 0.5 * Math.sin(Math.PI * q.k) * (1 - q.k));
      uniforms.uPk.value[i].set(q.x, q.y, q.r * grown);
      if (q.find) q.find.scale.setScalar(q.r * 1.75 * grown);
    });
    stones.forEach((s, i) => {
      const b = branches[8 + i];
      const k = smooth(0.85, 1, b.grown);
      s.mesh.position.set(b.bx, b.by, -0.5);
      s.size = L.wide ? 1 : 1.7;
      s.pop = Math.max(0, (s.pop ?? 0) - dt * 2);
      if (s.pop > 0) dirty = true;
      s.mesh.scale.setScalar(k * s.size * (1 + 0.35 * Math.sin(Math.PI * s.pop)));
      s.mesh.visible = k > 0.01;
    });
    const nb = branches[11];
    const nk = smooth(0.8, 1, nb.grown);
    note.position.set(nb.bx + 0.05, nb.by - 0.05, -0.5);
    note.scale.setScalar(nk * (L.wide ? 1 : 1.5));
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
    uniforms.uMouse.value.set(m.x, m.y, mouse.k);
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

    // The button that lies over the rabbit, and what it says.
    const sx = L.tunnelPx + x * L.ppu, sy = L.groundPx - scrollY - y * L.ppu, sp = size * L.ppu;
    button.style.width = button.style.height = `${(sp * 1.2).toFixed(1)}px`;
    button.style.transform = `translate(${(sx - sp * 0.6).toFixed(1)}px, ${(sy - sp * 0.75).toFixed(1)}px)`;
    if (bubble.classList.contains('on')) {
      const bx = clamp(sx, bubbleW / 2 + 12, L.W - bubbleW / 2 - 12);
      bubble.style.transform = `translate(${bx.toFixed(1)}px, ${(sy - sp * 0.86).toFixed(1)}px) translate(-50%, -100%)`;
      bubble.style.setProperty('--tail', `${(sx - bx + bubbleW / 2).toFixed(1)}px`);
    }
  }

  measure();
  addEventListener('resize', measure);
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  stillOnly.addEventListener('change', () => { dirty = true; });
  requestAnimationFrame(frame);
}
