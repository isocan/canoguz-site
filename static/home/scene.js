import { runner, limb, mix } from './figures.js';
// The picture behind the portrait on the homepage.
// Left, the work: each dot of the hill is one of the 361 alloy surfaces of ACS Catal. 2025 (doi 10.1021/acscatal.5c04967),
// placed by its hydrogen adsorption energy (left to right) and its Activity-Stability-Cost Index (height).
// Move the mouse: the runner follows it, the sky links to it, the atoms rise under it. Click: hydrogen.
// Right, life after work: running by the sea, yoga, theatre and cinema. The ground is made of atoms.
const HILL = [[-263,90],[-250,89],[-275,89],[-266,89],[-273,86],[-287,85],[-267,85],[-241,85],[-261,84],[-266,84],[-287,83],[-287,83],[-248,83],[-256,82],[-289,82],[-245,82],[-302,82],[-300,82],[-253,82],[-294,82],[-251,81],[-255,80],[-230,80],[-234,80],[-288,80],[-284,80],[-231,80],[-319,80],[-287,80],[-266,79],[-245,79],[-226,79],[-249,79],[-313,79],[-291,79],[-234,78],[-235,78],[-220,78],[-233,78],[-216,78],[-321,78],[-230,78],[-302,78],[-228,77],[-224,77],[-235,77],[-336,77],[-224,77],[-298,77],[-226,76],[-311,76],[-317,76],[-221,76],[-227,76],[-224,75],[-222,75],[-284,75],[-211,74],[-211,74],[-205,74],[-206,73],[-213,73],[-217,73],[-223,73],[-326,73],[-345,73],[-344,73],[-204,72],[-193,72],[-208,72],[-202,72],[-212,72],[-208,72],[-208,72],[-200,72],[-205,72],[-220,72],[-206,71],[-181,71],[-282,71],[-199,71],[-191,71],[-201,71],[-197,70],[-340,70],[-316,70],[-200,70],[-182,69],[-204,69],[-189,69],[-188,69],[-192,69],[-346,69],[-346,69],[-338,68],[-196,68],[-200,68],[-188,68],[-371,68],[-357,68],[-284,68],[-152,68],[-298,68],[-187,67],[-281,67],[-357,67],[-274,67],[-175,66],[-272,66],[-273,66],[-177,65],[-150,65],[-341,65],[-290,65],[-264,64],[-326,64],[-153,64],[-270,64],[-372,64],[-257,64],[-284,64],[-166,64],[-264,63],[-223,63],[-278,63],[-246,62],[-263,62],[-170,62],[-156,62],[-258,62],[-333,61],[-242,61],[-204,61],[-169,60],[-144,60],[-348,60],[-150,60],[-158,60],[-340,60],[-244,59],[-146,59],[-149,59],[-369,59],[-257,59],[-159,59],[-226,59],[-395,59],[-146,59],[-133,59],[-346,58],[-147,58],[-105,58],[-125,58],[-313,58],[-182,58],[-129,58],[-136,57],[-306,57],[-278,57],[-359,57],[-234,57],[-247,57],[-251,57],[-116,57],[-136,57],[-295,57],[-233,56],[-109,56],[-103,56],[-344,56],[-235,56],[-325,56],[-120,56],[-219,55],[-353,55],[-290,55],[-311,55],[-222,55],[-121,54],[-303,54],[-390,54],[-270,54],[-340,54],[-112,53],[-319,53],[-115,53],[-212,53],[-316,52],[-117,52],[-345,52],[-319,52],[-355,52],[-206,52],[-240,52],[-263,52],[-126,51],[-118,51],[-351,51],[-303,51],[-392,50],[-357,50],[-125,50],[-359,50],[-321,50],[-152,50],[-222,50],[-284,49],[-296,49],[-349,49],[-336,49],[-202,48],[-315,48],[-345,48],[-381,48],[-257,48],[-182,48],[-208,48],[-224,48],[-380,47],[-326,47],[-285,47],[-184,47],[-299,47],[-283,47],[-280,47],[-197,47],[-116,46],[-340,46],[-339,46],[-176,46],[-294,46],[-368,46],[-292,46],[-174,46],[-315,46],[-350,46],[-214,46],[-338,46],[-345,45],[-270,45],[-200,45],[-106,45],[-210,45],[-314,45],[-166,45],[-351,45],[-374,44],[-365,44],[-355,44],[-245,44],[-346,43],[-166,43],[-392,43],[-278,43],[-279,43],[-160,43],[-309,42],[-172,42],[-253,42],[-207,42],[-363,42],[-170,42],[-153,42],[-321,42],[-387,42],[-371,42],[-287,41],[-331,41],[-338,41],[-378,41],[-306,41],[-372,41],[-148,41],[-290,40],[-282,40],[-387,40],[-383,40],[-142,40],[-143,39],[-339,39],[-323,39],[-238,39],[-337,39],[-155,39],[-296,39],[-144,39],[-202,39],[-138,38],[-356,38],[-136,38],[-398,38],[-378,38],[-130,37],[-338,37],[-136,37],[-359,37],[-134,37],[-329,36],[-128,36],[-380,35],[-112,35],[-322,34],[-345,34],[-363,34],[-334,34],[-369,33],[-398,33],[-349,33],[-124,33],[-111,33],[-106,33],[-351,32],[-276,32],[-351,32],[-344,31],[-140,31],[-361,31],[-117,31],[-103,31],[-120,31],[-347,30],[-354,30],[-372,30],[-381,30],[-178,30],[-363,29],[-352,29],[-399,29],[-383,29],[-297,29],[-384,29],[-358,28],[-190,28],[-397,27],[-361,27],[-376,27],[-346,27],[-395,27],[-360,26],[-388,26],[-382,26],[-385,26],[-382,25],[-335,25],[-383,25],[-396,25],[-383,25],[-111,25],[-370,24],[-384,24],[-398,24],[-335,23],[-396,22],[-336,22],[-398,21],[-358,17],[-376,16],[-362,16],[-397,16],[-399,8],[-112,5]]; // [energy in meV, index x 100]

const box = document.getElementById('home-scene'), canvas = box.querySelector('canvas'), g = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion:reduce)'), TAU = Math.PI * 2;
const LIGHT = { sky: ['#ffffff', '#eaf4f8', '#ffe9cf'], sea: ['#8fc6d3', '#2f7f95'], wave: '#ffffff', net: '#5b7c96', hill: ['#e3a47e', '#8f3208'], land: '#c9825844', a: '#d07f45', b: '#8a5ea8', edge: '#5a2d14', ink: '#14213a', skin: '#14213a', shirt: '#b34d17', page: '#ffffff' };
const DARK = { sky: ['#1e293b', '#17233a', '#2b3a5c'], sea: ['#2c5d78', '#12384d'], wave: '#cfe6ff', net: '#a9c3ea', hill: ['#a8623a', '#ffc08f'], land: '#e08a5530', a: '#b86f3b', b: '#775196', edge: '#1a0f0a', ink: '#eef3ff', skin: '#eef3ff', shirt: '#ff9a5c', page: '#1e293b' };
let W, H, D, C, P, back, nodes, links, raf = 0, seen = true, t0 = 0;
const dark = () => document.documentElement.classList.contains('dark');
let seed; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function layout() {
  W = box.clientWidth; H = box.clientHeight; D = Math.min(devicePixelRatio || 1, 2); canvas.width = W * D; canvas.height = H * D; C = dark() ? DARK : LIGHT;
  const small = W < 768, r = small ? 9 : 12.5, ground = H - r * 4.4, sea = H - 146;
  P = { small, r, ground, sea, cx: W / 2, k: small ? .72 : 1, hillX: small ? W * .16 : Math.max(W * .19, W / 2 - 430), hillW: small ? W * .3 : Math.min(420, W * .32), hillH: small ? 96 : Math.min(H - 146 - 146, 160),
    stage: small ? W * .85 : Math.min(W * .84, W / 2 + 470), ks: small ? .56 : .98, yoga: small ? W * .66 : Math.min(W * .69, W / 2 + 265) };
  seed = 7; nodes = []; const n = small ? 22 : 54;
  for (let i = 0; i < 900 && nodes.length < n; i++) { const p = { x: rnd() * W, y: 62 + rnd() * (sea - 100), s: 1.6 + rnd() * 2.2, f: rnd() * TAU };
    if (Math.hypot(p.x - P.cx, p.y - (H - 212)) > 105 && nodes.every(q => Math.hypot(p.x - q.x, p.y - q.y) > (small ? 38 : 56))) nodes.push(p); }
  const hit = (x, y) => (y < 136 && (x < Math.max(24, W / 2 - 512) + 225 && x > Math.max(24, W / 2 - 512) - 14 || x > W - Math.max(24, W / 2 - 512) - 275 && x < W - Math.max(24, W / 2 - 512) + 14)) || (Math.abs(x - P.hillX) < P.hillW * .64 && y > sea - P.hillH - 26) || Math.hypot(x - P.cx, y - (H - 212)) < 96;
  nodes = nodes.filter(p => !hit(p.x, p.y));
  const clear = (a, b) => [0, .2, .4, .6, .8, 1].every(u => !hit(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u));
  links = []; nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < (small ? 74 : 128) && clear(a, b)) links.push([a, b, rnd()]); }));
  back = document.createElement('canvas'); back.width = W * D; back.height = H * D; const c = back.getContext('2d'); c.scale(D, D); paintBack(c); draw(performance.now());
}
function paintBack(c) {
  let f = c.createLinearGradient(0, 0, 0, P.sea); f.addColorStop(0, C.sky[0]); f.addColorStop(.55, C.sky[1]); f.addColorStop(1, C.sky[2]); c.fillStyle = f; c.fillRect(0, 0, W, P.sea + 1);
  // hill of data
  P.hx = e => P.hillX + (e + 250) / 160 * P.hillW / 2; P.hy = v => P.sea - 3 - (v - 5) / 85 * P.hillH; const { hx, hy } = P;
  const top = []; for (let e = -410; e <= -90; e += 10) { let m = 5; for (const [x, v] of HILL) if (Math.abs(x - e) < 17) m = Math.max(m, v); top.push([hx(e), hy(m) - 5]); }
  c.fillStyle = C.land; c.beginPath(); c.moveTo(hx(-450), P.sea); top.forEach((p, i) => { const q = top[i + 1] || [hx(-50), P.sea]; c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }); c.lineTo(hx(-50), P.sea); c.fill();
  for (const [e, v] of HILL) { c.fillStyle = mix(C.hill[0], C.hill[1], Math.min(1, Math.max(0, (v - 25) / 60))); c.beginPath(); c.arc(hx(e), hy(v), P.small ? 1.5 : 2.6, 0, TAU); c.fill(); }
  // sea
  f = c.createLinearGradient(0, P.sea, 0, P.ground); f.addColorStop(0, C.sea[0]); f.addColorStop(1, C.sea[1]); c.fillStyle = f; c.fillRect(0, P.sea, W, H - P.sea);
  // ground: rows of atoms, fading into the page
  f = c.createLinearGradient(0, P.ground, 0, H); f.addColorStop(0, C.edge); f.addColorStop(1, C.page); c.fillStyle = f; c.fillRect(0, P.ground + P.r * .7, W, H);
  for (let k = 3; k >= 0; k--) for (let i = -1; i * 2 * P.r < W + 2 * P.r; i++) { const x = i * 2 * P.r + (k % 2) * P.r, y = P.ground + P.r + k * P.r * 1.72; atom(c, x, y, C[atomKind(i, k)]); }
  f = c.createLinearGradient(0, P.ground + P.r * 1.4, 0, H); f.addColorStop(0, C.page + '00'); f.addColorStop(1, C.page); c.fillStyle = f; c.fillRect(0, P.ground + P.r * 1.4, W, H);
  stage(c); sign(c);
}
const atomKind = (i, k) => (i + (k >> 1)) % 4 === (k % 2 ? 1 : 3) ? 'b' : 'a';
function atom(c, x, y, base) { const q = c.createRadialGradient(x - P.r * .35, y - P.r * .4, 1, x, y, P.r); q.addColorStop(0, mix(base, '#ffffff', .55)); q.addColorStop(.45, base); q.addColorStop(1, mix(base, '#100818', .5)); c.fillStyle = q; c.beginPath(); c.arc(x, y, P.r, 0, TAU); c.fill(); }
function stage(c) { // theatre outside, cinema inside
  const w = 148, h = 112; c.save(); c.translate(P.stage, P.ground + 1); c.scale(P.ks, P.ks);
  c.fillStyle = C === DARK ? '#5b3a2a' : '#6b2f16'; c.fillRect(-w / 2 - 8, -8, w + 16, 9); c.fillRect(-w / 2, -h, 9, h); c.fillRect(w / 2 - 9, -h, 9, h);
  c.beginPath(); c.moveTo(-w / 2 - 8, -h); c.lineTo(0, -h - 30); c.lineTo(w / 2 + 8, -h); c.closePath(); c.fill(); c.fillRect(-w / 2 - 8, -h - 3, w + 16, 8);
  c.fillStyle = '#121a30'; c.fillRect(-w / 2 + 9, -h + 5, w - 18, h - 13);
  c.fillStyle = '#f3c14b'; c.beginPath(); c.arc(-9, -h - 11, 6.5, 0, TAU); c.arc(9, -h - 10, 6.5, 0, TAU); c.fill(); // two masks
  c.strokeStyle = '#4a1f0d'; c.lineWidth = 1.5; c.beginPath(); c.arc(-9, -h - 11, 3.4, .3, Math.PI - .3); c.stroke(); c.beginPath(); c.arc(9, -h - 5, 3.4, Math.PI + .3, -.3); c.stroke();
  c.restore();
}
function curtains() { const w = 148, h = 112; g.save(); g.translate(P.stage, P.ground + 1); g.scale(P.ks, P.ks);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#a51f2d' : '#c9303c'; const x = s * (w / 2 - 9 - i * 7.5); g.beginPath(); g.moveTo(x, -h + 5); g.lineTo(x - s * 8, -h + 5); g.quadraticCurveTo(x - s * (8 - i), -46, s * (w / 2 - 9 - i * 4.2) - s * 5, -8); g.lineTo(s * (w / 2 - 9 - i * 4.2), -8); g.closePath(); g.fill(); }
  g.fillStyle = '#c9303c'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-w / 2 + 20 + i * 21.6, -h + 5, 11, 0, Math.PI); g.fill(); } g.restore(); }
function sign(c) { if (P.small) return; const x = P.cx + 122, y = P.ground + 1; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 34); c.stroke(); c.fillStyle = C === DARK ? '#eef3ff' : '#fff'; c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.roundRect(x - 30, y - 56, 60, 24, 5); c.fill(); c.stroke(); c.fillStyle = '#14213a'; c.font = '700 14px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('21.1 km', x, y - 39); }

const pen = (...a) => limb(g, ...a);
function tree(t) { // yoga, tree pose
  const b = Math.sin(t / 1500) * .8; g.save(); g.translate(P.yoga, P.ground + 1); g.scale(P.k, P.k); g.fillStyle = C === DARK ? '#5cc3de' : '#0f6f8c'; g.beginPath(); g.roundRect(-27, -4, 54, 4.5, 2); g.fill();
  pen([[1, -39], [1, -21], [0, -5], [6, -5]], 5.4, C.skin); pen([[-1, -39], [-15, -27], [0, -20]], 5.4, C.skin); pen([[0, -40], [0, -60 - b]], 9.5, C.shirt);
  pen([[-3, -62 - b], [-10, -76 - b], [0, -91 - b]], 4.2, C.skin); pen([[3, -62 - b], [10, -76 - b], [0, -91 - b]], 4.2, C.skin); g.fillStyle = C.skin; g.beginPath(); g.arc(0, -72 - b, 6.6, 0, TAU); g.fill(); g.restore();
}
function draw(now) {
  const t = still.matches ? 5200 : now - t0; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(back, 0, 0); g.setTransform(D, 0, 0, D, 0, 0);
  const dt = Math.min(.05, (now - (draw.last || now)) / 1000); draw.last = now; const m = mouse.on ? mouse : null;
  // graph neural network in the sky: nodes lean to the mouse and link to it, messages travel on the links
  for (const p of nodes) { let dx = Math.sin(t / 2600 + p.f) * 5, dy = Math.cos(t / 3100 + p.f) * 4; if (m) { const X = m.x - p.x, Y = m.y - p.y, d = Math.hypot(X, Y); if (d < 190 && d > 1) { const q = (1 - d / 190) * 26 / d; dx += X * q; dy += Y * q; } } p.dx = (p.dx || 0) + (dx - (p.dx || 0)) * .12; p.dy = (p.dy || 0) + (dy - (p.dy || 0)) * .12; p.X = p.x + p.dx; p.Y = p.y + p.dy; }
  g.strokeStyle = C.net; g.lineWidth = 1; g.globalAlpha = .28; g.beginPath(); for (const [a, b] of links) { g.moveTo(a.X, a.Y); g.lineTo(b.X, b.Y); } g.stroke();
  g.fillStyle = C.net; g.globalAlpha = .65; for (const p of nodes) { g.beginPath(); g.arc(p.X, p.Y, p.s, 0, TAU); g.fill(); }
  for (const [a, b, o] of links) { const u = (t / 3800 + o * 3) % 3; if (u < 1) { g.globalAlpha = Math.sin(u * Math.PI) * .9; g.beginPath(); g.arc(a.X + (b.X - a.X) * u, a.Y + (b.Y - a.Y) * u, 1.9, 0, TAU); g.fill(); } }
  if (m && m.y < P.sea) { g.strokeStyle = g.fillStyle = C.shirt; g.lineWidth = 1.4; for (const p of nodes) { const d = Math.hypot(p.X - m.x, p.Y - m.y); if (d < 170) { g.globalAlpha = (1 - d / 170) * .8; g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(p.X, p.Y); g.stroke(); const u = t / 900 % 1; g.beginPath(); g.arc(m.x + (p.X - m.x) * u, m.y + (p.Y - m.y) * u, 2.2, 0, TAU); g.fill(); } } }
  g.globalAlpha = 1;
  const deep = P.ground - P.sea; g.lineCap = 'round'; g.strokeStyle = C.wave; // light of the portrait on the water, then waves
  for (let i = 0; i < 7; i++) { const y = P.sea + 7 + i * deep / 7.6, w = (62 - i * 5) * (1 + .16 * Math.sin(t / 700 + i * 1.7)); g.globalAlpha = .62 - i * .06; g.lineWidth = 3; g.beginPath(); g.moveTo(P.cx - w, y); g.lineTo(P.cx + w, y); g.stroke(); }
  g.lineWidth = 1.6; for (let i = 0; i < W / 58; i++) { const y = P.sea + 9 + (i * 37 % 100) / 100 * (deep - 16), x = ((i * 131 + t * .006 * (1 + y / H)) % (W + 80)) - 40, l = 9 + i % 4 * 5; if (Math.abs(x + l / 2 - P.cx) < 95 || Math.abs(x + l / 2 - P.stage) < 100 * P.ks) continue; g.globalAlpha = .3 + .16 * Math.sin(t / 900 + i); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 3, x + l, y); g.stroke(); }
  for (let i = 0; i < (P.small ? 5 : 11); i++) { const u = (t / 4600 + i * .377) % 1, x = P.hillX - P.hillW * .45 + ((i * .618) % 1) * P.hillW * .95 + Math.sin(t / 600 + i) * 2, y = P.ground - 4 - u * (deep - 8); // H2 leaves the surface
    g.globalAlpha = Math.min(1, u * 6, (1 - u) * 6) * .95; h2(x, y, i * 1.3 + t / 1700); }
  const k = P.ks, flick = .82 + .12 * Math.sin(t / 130) * Math.sin(t / 410); g.globalAlpha = flick; g.fillStyle = '#dfeaff'; g.fillRect(P.stage - 38 * k, P.ground - 88 * k, 76 * k, 46 * k); g.globalAlpha = .13; g.beginPath(); g.moveTo(P.stage - 38 * k, P.ground - 42 * k); g.lineTo(P.stage + 38 * k, P.ground - 42 * k); g.lineTo(P.stage + 58 * k, P.ground - 8 * k); g.lineTo(P.stage - 58 * k, P.ground - 8 * k); g.fill(); g.globalAlpha = 1;
  g.save(); g.translate(P.stage, P.ground - 65 * k); g.scale(k, k); g.fillStyle = '#14213a'; g.beginPath(); g.moveTo(-6, -10); g.lineTo(11, 0); g.lineTo(-6, 10); g.fill(); g.restore();
  if (m) for (let i = Math.floor((m.x - 90) / (2 * P.r)); i <= (m.x + 90) / (2 * P.r); i++) { const x = i * 2 * P.r, up = lift(x); if (up > .3) atom(g, x, P.ground + P.r - up, C[atomKind(i, 0)]); } // the surface rises under the mouse
  for (const q of rings) { const u = (now - q.t) / 1500; if (u < 1) { g.globalAlpha = (1 - u) * .8; g.strokeStyle = C.wave; g.lineWidth = 1.8; g.beginPath(); g.ellipse(q.x, q.y, 6 + u * 46, 2 + u * 12, 0, 0, TAU); g.stroke(); } } rings = rings.filter(q => now - q.t < 1500);
  for (const q of burst) { const u = (now - q.t) / q.l; if (u < 1 && u > 0) { const x = q.x + q.v * u, y = P.ground - 4 - u * (deep - 6); g.globalAlpha = Math.min(1, (1 - u) * 4); h2(x, y, q.v + u * 5); } } burst = burst.filter(q => now - q.t < q.l); g.globalAlpha = 1;
  curtains(); tree(t); if (run.x === undefined) run.x = W * .3;
  let speed = 62 * P.k; if (m) { const d = m.x - run.x; speed = Math.abs(d) < 14 ? 0 : Math.max(-330, Math.min(330, d * 1.7)); } // the runner follows the mouse
  run.v += (speed - run.v) * Math.min(1, dt * 5); run.x += run.v * dt; if (!m && run.x > W + 60) run.x = -60; if (Math.abs(run.v) > 6) run.d = Math.sign(run.v); run.ph += dt * (3 + Math.min(11, Math.abs(run.v) / 14));
  runner(g, still.matches ? P.cx - 150 * P.k : run.x, P.ground - (m ? lift(run.x) : 0), still.matches ? 42.6 : run.ph, P.k, still.matches ? 1 : run.d, { skin: C.skin, shirt: C.shirt, far: mix(C.skin, C.sea[1], .38) });
  if (m) label(m);
}
// mouse
const mouse = { on: false, x: 0, y: 0 }, run = { v: 0, ph: 0, d: 1 }; let rings = [], burst = [], lastRing = 0;
const lift = x => 7 * Math.exp(-(((x - mouse.x) / 42) ** 2));
const h2 = (x, y, a) => { const dx = Math.cos(a) * 3.6, dy = Math.sin(a) * 3.6; for (const s of [-1, 1]) { g.fillStyle = '#fff'; g.strokeStyle = '#1b5a70'; g.lineWidth = 1.3; g.beginPath(); g.arc(x + s * dx, y + s * dy, 4.6, 0, TAU); g.fill(); g.stroke(); } };
function label(m) { // the nearest surface of the hill
  let best, d = 22; for (const [e, v] of HILL) { const q = Math.hypot(P.hx(e) - m.x, P.hy(v) - m.y); if (q < d) { d = q; best = [e, v]; } } if (!best) return;
  const x = P.hx(best[0]), y = P.hy(best[1]), text = `H: ${(best[0] / 1000).toFixed(2).replace('-', '−')} eV   index ${(best[1] / 100).toFixed(2)}`; g.fillStyle = C.shirt; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); g.stroke();
  g.font = '600 14px Inter, system-ui, sans-serif'; g.textAlign = 'left'; const w = g.measureText(text).width + 20, X = Math.min(W - w - 8, Math.max(8, x - w / 2)), Y = y + 16; g.fillStyle = '#14213a'; g.beginPath(); g.roundRect(X, Y, w, 28, 7); g.fill(); g.fillStyle = '#fff'; g.fillText(text, X + 10, Y + 19);
}
addEventListener('pointermove', e => { const b = box.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.on = !still.matches && e.pointerType !== 'touch' && mouse.y < H + 40; if (mouse.on && mouse.y > P.sea && mouse.y < P.ground && performance.now() - lastRing > 130) { lastRing = performance.now(); rings.push({ x: mouse.x, y: mouse.y, t: lastRing }); } });
document.documentElement.addEventListener('pointerleave', () => mouse.on = false);
box.addEventListener('pointerdown', e => { if (still.matches || e.target.closest('a')) return; const x = e.clientX - box.getBoundingClientRect().left, t = performance.now(); if (e.pointerType === 'touch') { mouse.x = x; mouse.y = P.ground; mouse.on = true; setTimeout(() => mouse.on = false, 2500); } for (let i = 0; i < 9; i++) burst.push({ x: x + (i - 4) * 5, v: (i - 4) * 9, t: t + i * 40, l: 1500 + i % 3 * 350 }); });
let lastDraw = 0; const loop = now => { raf = 0; if (now - lastDraw > 30) { lastDraw = now; draw(now); } go(); };
const paused = () => { try { return localStorage.getItem('motion') === 'off'; } catch { return false; } };
const go = () => { if (seen && !paused() && !document.hidden && !still.matches && !raf) raf = requestAnimationFrame(loop); };
addEventListener('motion', () => go()); layout(); go(); new ResizeObserver(() => { if (box.clientWidth !== W || box.clientHeight !== H) layout(); }).observe(box);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }).observe(box); document.addEventListener('visibilitychange', go); still.addEventListener('change', () => { layout(); go(); });
new MutationObserver(layout).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
