// The moving pictures of the Research page. One set of atoms builds all four: as you scroll, the same atoms fly to the next picture.
// The drawings show the ideas. They are not simulation results.
const TAU = Math.PI * 2, N = 250, root = document.getElementById('research-page'), slots = [...root.querySelectorAll('.pic')], buttons = [...root.querySelectorAll('.pic-button')], still = matchMedia('(prefers-reduced-motion:reduce)');
const canvas = document.createElement('canvas'), g = canvas.getContext('2d'); canvas.className = 'backdrop'; canvas.setAttribute('aria-hidden', 'true'); document.body.prepend(canvas);
const COLOR = { cu: '#d07f45', sb: '#8a5ea8', ir: '#2f86a3', no: '#a9b4c3', c: '#56637a', n: '#3f6fd1', o: '#d63f3a', h: '#f4f7fb', fe: '#e07a2c', sn: '#4f9d8f', au: '#e4b43c', pd: '#6480a8', me: '#7a879c' };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, lerp = (a, b, k) => a + (b - a) * k;
const h = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
const mode = [0, 0, 1, 0], soft = [0, 0, 1, 0]; let touched = false, dark, W, H, D, off = false, t = 4.2, last = 0, raf = 0; const m = { x: -999, y: -999 };

/* 1. Many surfaces fall in. A neural network, DFT and price take most of them out. */
const LEVEL = [-.36, .06, .47], half = y => .8 - .3 * (y + 1);
function screen(i, t) {
  const u = (h(i, 0) + t / 13) % 1, q = h(i, 1), keep = lerp(.15, .05, soft[0]), out = q < .55 ? 0 : q < .83 - .02 * soft[0] ? 1 : q < 1 - keep ? 2 : 3, key = ['cu', 'sb', 'ir'][i % 3], side = h(i, 2) * 2 - 1;
  const y = -1.02 + u * 2.15, stop = out < 3 ? LEVEL[out] - .045 : .84, a = clamp(u * 9);
  if (y < stop) return { x: side * half(y) * .92, y, r: out === 3 && y > LEVEL[1] ? .045 : .034, key: out === 3 && y > LEVEL[1] ? 'cu' : key, a };
  const w = y - stop; if (out === 3) return { x: side * half(stop) * .92, y: stop, r: .055, key: 'cu', a: clamp((1 - u) * 12) };
  const d = side < 0 ? -1 : 1; return { x: side * half(stop) * .92 + d * w * 2.3, y: stop + Math.max(0, w * 2.3 - half(stop) * (1 - Math.abs(side)) - .06) * .9, r: .03, key: 'no', a: clamp(1 - w * 2.6) };
}
screen.over = (P, t, a) => { g.lineWidth = 3; g.lineCap = 'round'; ['Neural network', 'DFT', 'Stable and cheap?'].forEach((s, k) => { const y = LEVEL[k], w = half(y) + .05; g.globalAlpha = a * .8; g.strokeStyle = ink(.75); g.setLineDash([1, 9]); g.beginPath(); g.moveTo(...P(-w, y)); g.lineTo(...P(w, y)); g.stroke(); g.setLineDash([]); if (P.s > 190) word(s, ...P(w + .05, y), a, 'left'); else word(s, W - 12, P(0, y)[1] - 14, a, 'right'); }); };

/* 2. One iron atom held by four nitrogen atoms in carbon turns O2 into water. */
const SHEET = (() => { const s = [], q = Math.sqrt(3); for (let u = -9; u <= 9; u++) for (let v = -9; v <= 9; v++) for (const b of [0, 1]) { const x = u * 1.5 + .5 + (b ? -1 : 0), y = q * (v + (u % 2 ? .5 : 0)); if ((x / 7.6) ** 2 + (y / 6.2) ** 2 < 1 && !(Math.abs(Math.abs(x) - .5) < .01 && Math.abs(y) < .01)) s.push([x, y, Math.abs(Math.abs(x) - 1) < .01 && Math.abs(Math.abs(y) - q / 2) < .01 ? 'n' : 'c']); }
  return s.sort((a, b) => a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2).slice(0, N - 7); })();
const flat = (x, y, t) => { const a = .28 + Math.sin(t / 5) * .12, X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [X * .135, .42 + Y * .135 * .44, Y]; };
const STEPS = ['O₂ lands', 'First H arrives: OOH', 'Water leaves, one O stays', 'Next H arrives: OH', 'Water leaves, the site is free', 'Ready for the next O₂'];
function sac(i, t) {
  const up = soft[1] * .05, top = .42 - up;
  if (i > 6) { const s = SHEET[i - 7]; if (!s) return null; const [x, y, z] = flat(s[0], s[1], t), e = Math.hypot(s[0] / 7.6, s[1] / 6.2); return { x, y, z, r: s[2] === 'n' ? .054 : .036, key: s[2], a: clamp((1 - e) * 5, .1) }; }
  if (i === 6) return { x: 0, y: top, z: .3, r: lerp(.092, .108, soft[1]), key: soft[1] > .5 ? 'sn' : 'fe', a: 1 };
  const p = (t / 2.3) % 6, go = k => ease((p - k) / .75), A = [0, top - .17], B = [.12, top - .3]; // A stays on the metal, B is the outer O
  const land = go(0), leave1 = ease((p - 2.35) / .9), leave2 = ease((p - 4.35) / .9), f1 = [leave1 * .75, -leave1 * .8], f2 = [-leave2 * .75, -leave2 * .95], fall = (1 - land) * -.75;
  const hyd = (k, from, to) => { const g1 = go(k); return [lerp(from[0], to[0], g1), lerp(from[1], to[1], g1), clamp((p - k) * 4)]; }; let q;
  if (i === 0) return { x: A[0] + f2[0], y: A[1] + f2[1] + fall, z: 9, r: .07, key: 'o', a: clamp(p * 4) * (1 - leave2) };
  if (i === 1) return { x: B[0] + f1[0], y: B[1] + f1[1] + fall, z: 9, r: .07, key: 'o', a: clamp(p * 4) * (1 - leave1) };
  if (i < 4) { q = hyd(i === 2 ? 1 : 1.75, [.95, -.55 + (i - 2) * .4], [B[0] + (i === 2 ? .1 : -.03), B[1] + (i === 2 ? -.04 : -.11)]); return { x: q[0] + f1[0], y: q[1] + f1[1], z: 10, r: .043, key: 'h', a: q[2] * (1 - leave1) }; }
  q = hyd(i === 4 ? 3 : 3.75, [-.95, -.5 + (i - 4) * .4], [A[0] + (i === 4 ? -.09 : .07), A[1] + (i === 4 ? -.07 : -.09)]); return { x: q[0] + f2[0], y: q[1] + f2[1], z: 10, r: .043, key: 'h', a: q[2] * (1 - leave2) };
}
sac.under = (P, t, a) => { g.lineWidth = 2; g.strokeStyle = ink(.5); g.globalAlpha = a * .55; g.beginPath(); for (let i = 0; i < SHEET.length; i++) { const p = P(...flat(SHEET[i][0], SHEET[i][1], t)); if (SHEET[i][2] === 'n') { g.moveTo(...p); g.lineTo(...P(0, .42)); } for (let j = i + 1; j < Math.min(SHEET.length, i + 60); j++) if ((SHEET[i][0] - SHEET[j][0]) ** 2 + (SHEET[i][1] - SHEET[j][1]) ** 2 < 1.1 && Math.hypot(SHEET[j][0] / 7.6, SHEET[j][1] / 6.2) < .93) { g.moveTo(...p); g.lineTo(...P(...flat(SHEET[j][0], SHEET[j][1], t))); } } g.stroke(); };
sac.over = (P, t, a) => word(STEPS[Math.floor((t / 2.3) % 6)], ...P(0, -.62), a, 'center');

/* 3. CO gas pulls palladium up to the surface of gold. */
const SITE = []; for (let k = 0; k < 3; k++) for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) SITE.push([(i - 4.25 + (k % 2) * .5), (j - 2.75 + (k % 2) * .5), k]);
const PAIR = [1, 4, 7, 12, 15, 20, 24, 28, 31, 35, 38, 43, 46, 50].map((a, n) => [a, 54 + (a * 7 + n * 5) % 54]).filter((p, n, L) => L.findIndex(q => q[1] === p[1]) === n), SWAP = new Map(); PAIR.forEach(([a, b], n) => { SWAP.set(a, [b, n, -1]); SWAP.set(b, [a, n, 1]); });
const slab = ([x, y, k]) => { const c = .2, X = x * .97 + y * .24, Y = y * .97 - x * .24; return [X * .195, .1 + Y * .195 * .46 + k * .195 * .66, Y - k * 20]; };
const phase = n => ease(soft[2] * 2 - n / PAIR.length);
function alloy(i, t) {
  if (i < SITE.length) { const w = SWAP.get(i), A = slab(SITE[i]); if (!w) return { x: A[0], y: A[1], z: A[2], r: .099, key: 'au', a: 1 }; const B = slab(SITE[w[0]]), s = phase(w[1]), b = Math.sin(s * Math.PI) * .13 * w[2]; return { x: lerp(A[0], B[0], s) + b, y: lerp(A[1], B[1], s), z: lerp(A[2], B[2], s), r: .099, key: w[2] > 0 ? 'pd' : 'au', a: 1 }; }
  const n = (i - SITE.length) >> 1, up = (i - SITE.length) % 2; if (n >= PAIR.length) return null; const T = slab(SITE[PAIR[n][0]]), s = ease((phase(n) - .55) / .45), b = Math.sin(t * 1.7 + n) * .012; return { x: T[0] + b * (1 + up) + (1 - s) * (h(n, 5) - .5) * .7, y: T[1] - .125 - up * .105 - (1 - s) * .85, z: 30 + T[2], r: up ? .054 : .047, key: up ? 'o' : 'c', a: s };
}
alloy.over = (P, t, a) => word(soft[2] > .5 ? 'With CO: palladium comes up' : 'In vacuum: gold covers the surface', ...P(0, -.7), a, 'center');

/* 4. A small molecule (acetone) in a liquid. The dashed line is the cavity of a simple solvent model. */
const SOLUTE = [[0, .02, 'c', .06], [0, -.2, 'o', .068], [-.18, .13, 'c', .06], [.18, .13, 'c', .06], [-.31, .05, 'h', .045], [-.23, .26, 'h', .045], [-.1, .24, 'h', .045], [.31, .05, 'h', .045], [.23, .26, 'h', .045], [.1, .24, 'h', .045]], M = 34;
const turnS = t => Math.sin(t / 3.4) * .3;
function liquid(i, t) {
  const c = Math.cos(turnS(t)), s = Math.sin(turnS(t)); if (i < 10) { const q = SOLUTE[i]; return { x: q[0] * c - q[1] * s, y: q[0] * s + q[1] * c, z: 5 + (q[2] === 'h' ? 0 : 1), r: q[3], key: q[2], a: 1 }; }
  const n = Math.floor((i - 10) / 3), b = (i - 10) % 3; if (n >= M) return null; const inner = n < 12, k = inner ? n / 12 : (n - 12) / 22, th = k * TAU + (inner ? 0 : .14) + turnS(t) * (inner ? .9 : .4) + Math.sin(t * .5 + n * 2) * .06, R = (inner ? .59 : .9) + Math.sin(t * .8 + n * 1.7) * .022, x = Math.cos(th) * R * 1.03, y = Math.sin(th) * R;
  const near = Math.cos(th + Math.PI / 2 - turnS(t)), face = inner ? near : h(n, 3) * 2 - 1, inw = th + Math.PI, wob = Math.sin(t * 1.1 + n * 3) * .22, v = soft[3], a = inner ? 1 : .62;
  const wa = (face > .1 ? inw : th + (h(n, 4) - .5)) + wob, W3 = b ? [x + Math.cos(wa + (b === 1 ? -.91 : .91)) * .078, y + Math.sin(wa + (b === 1 ? -.91 : .91)) * .078] : [x, y]; // water: H toward the O of the molecule
  const na = (face > .1 ? inw + 1.1 : th + .9) + wob * .6, e = (b - 1) * .095, A3 = [x - Math.cos(na) * e, y - Math.sin(na) * e], w = v < .5;
  return { x: lerp(W3[0], A3[0], v), y: lerp(W3[1], A3[1], v), z: b ? 1 : 2, r: w ? (b ? .036 : .058) : [.062, .048, .052][b], key: w ? (b ? 'h' : 'o') : ['me', 'c', 'n'][b], a: a * (1 - .5 * Math.sin(v * Math.PI)) };
}
liquid.under = (P, t, a) => { const a0 = turnS(t), at = i => { const o = liquid(i, t); return P(o.x, o.y); }; g.globalAlpha = a; g.strokeStyle = ink(.6); g.lineWidth = Math.max(3, .026 * P.s); g.lineCap = 'round'; g.beginPath(); for (const [i, j] of [[0, 2], [0, 3], [2, 4], [2, 5], [2, 6], [3, 7], [3, 8], [3, 9]]) { g.moveTo(...at(i)); g.lineTo(...at(j)); } const A = at(0), B = at(1), l = Math.hypot(B[0] - A[0], B[1] - A[1]), nx = -(B[1] - A[1]) / l * .02 * P.s, ny = (B[0] - A[0]) / l * .02 * P.s; for (const k of [-1, 1]) { g.moveTo(A[0] + nx * k, A[1] + ny * k); g.lineTo(B[0] + nx * k, B[1] + ny * k); } g.stroke(); g.globalAlpha = a * .9; g.lineWidth = 2; g.strokeStyle = accent(); g.setLineDash([6, 7]); g.beginPath(); for (let k = 0; k <= 60; k++) { const q = k / 60 * TAU, r = .385 + .03 * Math.cos(2 * q) - .035 * Math.sin(3 * q), p = P(Math.cos(q + a0) * r, Math.sin(q + a0) * r); k ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); g.setLineDash([]); };
liquid.over = (P, t, a) => word(soft[3] > .5 ? 'In acetonitrile' : 'In water', ...P(0, -1.03), a, 'center');

const SCENES = [screen, sac, alloy, liquid], ink = a => dark ? `rgba(214,224,240,${a})` : `rgba(38,52,77,${a})`, accent = () => dark ? '#f0935a' : '#b34d17';
function word(s, x, y, a, align) { g.globalAlpha = a; g.font = '600 15px Inter, system-ui, sans-serif'; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = dark ? '#1e293b' : '#fff'; g.strokeText(s, x, y); g.fillStyle = ink(1); g.fillText(s, x, y); g.globalAlpha = 1; }
const balls = {}; function ball(key) { if (balls[key]) return balls[key]; const c = document.createElement('canvas'); c.width = c.height = 96; const q = c.getContext('2d'), n = parseInt(COLOR[key].slice(1), 16), v = [n >> 16, n >> 8 & 255, n & 255], mix = (to, k) => `rgb(${v.map(e => Math.round(e + (to - e) * k))})`, r = q.createRadialGradient(34, 30, 2, 48, 48, 47); r.addColorStop(0, mix(255, .75)); r.addColorStop(.4, COLOR[key]); r.addColorStop(1, mix(12, .5)); q.fillStyle = r; q.beginPath(); q.arc(48, 48, 47, 0, TAU); q.fill(); return balls[key] = c; }
const place = (b, k) => { const s = Math.min(b.width / 2.35, b.height / 2.3), x = b.left + b.width / 2 - (k === 0 ? s * (W < 768 ? .22 : .16) : 0), y = b.top + b.height / 2; const f = (u, v) => [x + u * s, y + v * s]; f.s = s; return f; };
const dust = (i, t) => { const y = ((h(i, 7) * (H + 60) - t * (4 + 8 * h(i, 8))) % (H + 60) + H + 60) % (H + 60) - 30; return { X: h(i, 6) * W + Math.sin(t / 4 + i) * 14, Y: y, R: 1.4 + h(i, 9) * 2.2, key: ['cu', 'sb', 'ir', 'no'][i % 4], a: .4, z: -99 }; };
const put = (o, P, i, t) => { if (!o) return dust(i, t); const [X, Y] = P(o.x, o.y); return { X, Y, R: o.r * P.s, key: o.key, a: o.a, z: o.z || 0 }; };
function paint(list) { list.sort((a, b) => a.z - b.z); for (const o of list) { if (o.a < .02 || o.Y < -80 || o.Y > H + 80) continue; let { X, Y } = o; const dx = X - m.x, dy = Y - m.y, d = Math.hypot(dx, dy); if (d < 90 && d > .1) { const p = (1 - d / 90) ** 2 * 16; X += dx / d * p; Y += dy / d * p; } g.globalAlpha = o.a; g.drawImage(ball(o.key), X - o.R, Y - o.R, 2 * o.R, 2 * o.R); } g.globalAlpha = 1; }
function draw() {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); const B = slots.map(s => s.getBoundingClientRect()), P = B.map(place), mid = H * .5, Y = B.map(b => b.top + b.height / 2);
  if (frozen()) { SCENES.forEach((f, k) => { if (B[k].bottom < 0 || B[k].top > H) return; f.under?.(P[k], t, 1); paint(Array.from({ length: N }, (_, i) => f(i, t)).map((o, i) => o && put(o, P[k], i, t)).filter(Boolean)); f.over?.(P[k], t, 1); }); return; }
  let i = 0; while (i < 3 && mid > Y[i + 1]) i++; const span = i < 3 ? Y[i + 1] - Y[i] : 1, F = i < 3 ? clamp((mid - Y[i]) / span) : 0, intro = i === 0 && F === 0 ? clamp(1 - (Y[0] - mid - H * .3) / (H * .4)) : 1;
  const k = (F - .16) / .42, A = SCENES[i], C = SCENES[i + 1], first = clamp(1 - k * 4) * intro, next = clamp(k * 4 - 3);
  if (first > 0) A.under?.(P[i], t, first); if (next > 0) C.under?.(P[i + 1], t, next); const all = [];
  for (let n = 0; n < N; n++) { const a = put(A(n, t), P[i], n, t); let o = a, q = ease(k * 1.35 - h(n, 11) * .35); if (C && q > 0) o = blend(a, put(C(n, t), P[i + 1], n, t), q); if (intro < 1) o = blend(dust(n, t), o, ease(intro * 1.4 - h(n, 12) * .4)); all.push(o); }
  paint(all); if (first > 0) A.over?.(P[i], t, first); if (next > 0) C.over?.(P[i + 1], t, next);
}
function blend(a, b, q) { if (q <= 0) return a; if (q >= 1) return b; const w = Math.sin(q * Math.PI); return { X: lerp(a.X, b.X, q) + w * 30 * Math.sin(a.Y * .03 + a.X), Y: lerp(a.Y, b.Y, q), R: lerp(a.R, b.R, q), key: q < .5 ? a.key : b.key, a: lerp(a.a, b.a, q), z: q < .5 ? a.z : b.z }; }
const frozen = () => still.matches || off, go = () => { if (!frozen() && !document.hidden && !raf) raf = requestAnimationFrame(tick); };
function tick(now) { raf = 0; const dt = (now - last) / 1000; if (dt > .03) { last = now; const d = Math.min(.05, dt); t += d; if (!touched) mode[2] = Math.floor(t / 7) % 2 ? 0 : 1; mode.forEach((v, k) => soft[k] += (v - soft[k]) * (1 - Math.exp(-d * (k === 2 ? 1.5 : 4)))); draw(); names(); } go(); }
function size() { W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.75); canvas.width = W * D; canvas.height = H * D; dark = document.documentElement.classList.contains('dark'); draw(); go(); }
const names = () => buttons.forEach((b, k) => { const s = b.dataset[mode[k] ? 'second' : 'first']; if (b.textContent !== s) b.textContent = s; });
buttons.forEach((b, k) => b.onclick = () => { if (k === 2) touched = true; mode[k] = mode[k] ? 0 : 1; if (frozen()) { soft[k] = mode[k]; draw(); } names(); });
const note = document.createElement('div'), pause = document.createElement('button'); note.className = 'backdrop-note small research-note'; pause.type = 'button'; note.append(pause); document.body.append(note);
const say = () => { pause.textContent = off ? 'Play motion' : 'Pause motion'; pause.hidden = still.matches; }; try { off = localStorage.getItem('motion') === 'off'; } catch {}
pause.onclick = () => { off = !off; try { localStorage.setItem('motion', off ? 'off' : 'on'); } catch {} say(); draw(); go(); };
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { m.x = e.clientX; m.y = e.clientY; } }); document.documentElement.addEventListener('pointerleave', () => m.x = -999);
addEventListener('scroll', () => { if (frozen()) draw(); }, { passive: true }); addEventListener('resize', size); document.addEventListener('visibilitychange', go); still.addEventListener('change', () => { say(); size(); });
new MutationObserver(size).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); say(); names(); size();
