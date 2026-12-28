import { Slab, view, COLOR } from './atoms.js';
import * as python from './python.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (t, props = {}, ...kids) => { const n = Object.assign(document.createElement(t), props); n.append(...kids); return n; };
const svg = (t, a = {}, text) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) n.setAttribute(k, a[k]); if (text !== undefined) n.textContent = text; return n; };
const get = f => fetch(new URL(f, import.meta.url)).then(r => { if (!r.ok) throw new Error(f + ' did not load'); return r; });
const TARGET = -.27, minus = v => String(v).replace('-', '−'), eV = (v, n = 2) => minus(v.toFixed(n)) + ' eV';
const sub = f => f.replace(/\d+/g, d => [...d].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''));
const name = s => `${sub(s.f)} (${s.hkl})`;
const [S, X, sur, saved, code] = await Promise.all([get('data/surfaces.json').then(r => r.json()), get('data/structures.json').then(r => r.json()), get('data/surrogate.json').then(r => r.json()), get('data/saved.json').then(r => r.json()),
  Promise.all(['rank', 'predict', 'surface_mc'].map(async n => [n, await get(`models/${n}.py`).then(r => r.text())])).then(Object.fromEntries)]);

/* periodic table */
const PT = 'H1-1 He18-1 Li1-2 Be2-2 B13-2 C14-2 N15-2 O16-2 F17-2 Ne18-2 Na1-3 Mg2-3 Al13-3 Si14-3 P15-3 S16-3 Cl17-3 Ar18-3 K1-4 Ca2-4 Sc3-4 Ti4-4 V5-4 Cr6-4 Mn7-4 Fe8-4 Co9-4 Ni10-4 Cu11-4 Zn12-4 Ga13-4 Ge14-4 As15-4 Se16-4 Br17-4 Kr18-4 Rb1-5 Sr2-5 Y3-5 Zr4-5 Nb5-5 Mo6-5 Tc7-5 Ru8-5 Rh9-5 Pd10-5 Ag11-5 Cd12-5 In13-5 Sn14-5 Sb15-5 Te16-5 I17-5 Xe18-5 Cs1-6 Ba2-6 La3-6 Hf4-6 Ta5-6 W6-6 Re7-6 Os8-6 Ir9-6 Pt10-6 Au11-6 Hg12-6 Tl13-6 Pb14-6 Bi15-6 Po16-6 At17-6 Rn18-6'.split(' ').map(t => t.match(/([A-Za-z]+)(\d+)-(\d)/).slice(1));
const ELS = sur.elements, by = Object.fromEntries(ELS.map(e => [e, S.filter(s => s.a === e || s.b === e)]));
const PROP = {
  n: { v: a => a.length, f: v => v, t: 'Number = surfaces that contain the metal.' },
  best: { v: a => Math.max(...a.map(s => s.asci)), f: v => v.toFixed(2), t: 'Number = best Activity–Stability–Cost Index with this metal. 1 is best.' },
  near: { v: a => a.filter(s => Math.abs(s.E - TARGET) <= .05).length / a.length, f: v => Math.round(v * 100) + '%', t: 'Number = share of surfaces within 0.05 eV of −0.27 eV.' },
  g: { v: a => Math.min(...a.map(s => s.g)), f: v => v.toFixed(2), t: 'Number = lowest surface energy, J/m². Darker is more stable.', low: true } };
let picked = [], slot = 0, chosen = [S.findIndex(s => s.rank === 1), S.findIndex(s => s.rank === 2)];
const table = $('#table'), cell = {};
for (const [e, x, y] of PT) {
  const area = `${y}/${x}`;
  if (!by[e]) { const n = el('span', { textContent: e, ariaHidden: 'true' }); n.style.gridArea = area; table.append(n); continue; }
  const b = cell[e] = el('button', { onclick: () => { picked = picked.includes(e) ? picked.filter(p => p !== e) : [...picked, e].slice(-2); draw(); } }, e, el('small')); b.style.gridArea = area; table.append(b);
}
function paint() {
  const p = PROP[$('#prop').value], v = ELS.map(e => p.v(by[e])), lo = Math.min(...v), hi = Math.max(...v);
  ELS.forEach((e, i) => { let t = (v[i] - lo) / (hi - lo || 1); if (p.low) t = 1 - t; const L = 90 - 45 * t; cell[e].style.background = `oklch(${L}% ${.04 + .11 * t} 48)`; cell[e].style.setProperty('--c', L < 66 ? '#fff' : '#1b1008'); cell[e].lastChild.textContent = p.f(v[i]); cell[e].ariaPressed = picked.includes(e); });
  $('#scale').textContent = p.t; $('#clear').hidden = !picked.length;
}
const inPick = s => picked.every(e => s.a === e || s.b === e);

/* list, compare, map */
const slabs = [new Slab($('#viewA')), new Slab($('#viewB'))];
function load(i, to = slot) { chosen[to] = i; draw(); }
function setSlot(k) { slot = k; $$('[data-slot]').forEach(b => b.ariaPressed = +b.dataset.slot === k); }
function list() {
  const f = S.map((s, i) => [s, i]).filter(([s]) => inPick(s)).sort((a, b) => a[0].rank - b[0].rank);
  $('#count').textContent = picked.length ? `${f.length} ${f.length === 1 ? 'surface' : 'surfaces'} with ${picked.join(' and ')}` : `All ${S.length} surfaces, best first`;
  $('#list').replaceChildren(...f.map(([s, i]) => el('li', {}, el('button', { onclick: () => load(i), className: (chosen[0] === i ? 'inA ' : '') + (chosen[1] === i ? 'inB' : '') }, el('span', { textContent: name(s) + ' ' }, el('small', { textContent: s.site })), el('small', { textContent: eV(s.E) }), el('small', { textContent: '#' + s.rank })))));
  if (!f.length) $('#list').append(el('li', { textContent: 'No surface in the study has both metals. Clear one to go on.', style: 'padding:16px 8px' }));
}
const range = k => { const v = S.map(s => s[k]); return [Math.min(...v), Math.max(...v)]; }, G = range('g'), C = range('cost').map(Math.log);
const price = c => c >= 1000 ? '$' + Math.round(c / 1000) + 'k/kg' : '$' + c.toFixed(c < 10 ? 1 : 0) + '/kg';
const site = s => s.site.replace('top', 'on top') + ' · ' + (s.near.match(/[A-Z][a-z]?/g) || []).join(', ');
const FACT = [
  ['H adsorption energy, DFT', s => eV(s.E, 3), s => Math.max(0, 1 - Math.abs(s.E - TARGET) / .15)],
  ['Same, EquiformerV2 model', s => eV(s.ml, 3), s => Math.max(0, 1 - Math.abs(s.ml - TARGET) / .15)],
  ['Surface energy', s => s.g.toFixed(2) + ' J/m²', s => 1 - (s.g - G[0]) / (G[1] - G[0])],
  ['Metal price', s => price(s.cost), s => 1 - (Math.log(s.cost) - C[0]) / (C[1] - C[0])],
  ['Index and rank', s => `${s.asci.toFixed(2)} · #${s.rank}`, s => s.asci],
  ['Where H sits', site], ['Crystal', s => s.sys + (s.seen ? ', made before' : ', only predicted')]];
function compare() {
  chosen.forEach((i, k) => { const s = S[i], L = 'AB'[k]; slabs[k].set(X[i]); $('#name' + L).textContent = name(s);
    $('#atoms' + L).replaceChildren(...[s.a, s.b, 'H'].map(e => { const d = el('i'); d.style.background = COLOR[e]; return el('span', {}, d, e); }), el('a', { href: 'https://next-gen.materialsproject.org/materials/' + s.mp, textContent: s.mp, style: 'color:inherit' }));
    $('#view' + L).ariaLabel = `${name(s)} with H ${site(s)}, in 3D`; });
  const [a, b] = chosen.map(i => S[i]);
  $('#facts').replaceChildren(...FACT.map(([t, f, w]) => { const side = s => { const d = el('div', {}, el('b', { textContent: f(s) })); if (w) { const u = el('u'); u.style.setProperty('--w', Math.round(w(s) * 100) + '%'); d.append(u); } else d.className = 'plain'; return d; }; return el('div', { className: 'row' }, side(a), el('span', { textContent: t }), side(b)); }), el('p', { className: 'atoms', textContent: 'A longer bar is better. For the two energies it means closer to −0.27 eV.', style: 'margin-top:10px' }));
}
function plot() {
  const n = $('#plot'), w = n.clientWidth, h = n.clientHeight; if (!w) return;
  const x0 = -.41, x1 = -.09, y1 = 3.1, L = 46, px = v => L + (v - x0) / (x1 - x0) * (w - L - 14), py = v => h - 46 - v / y1 * (h - 66);
  n.replaceChildren(svg('rect', { x: px(-.32), y: 12, width: px(-.22) - px(-.32), height: h - 58, fill: 'var(--cu)', opacity: .13 }), svg('text', { x: px(TARGET), y: 28, 'text-anchor': 'middle' }, 'target −0.27'));
  for (const v of [-.4, -.3, -.2, -.1]) n.append(svg('text', { x: px(v), y: h - 26, 'text-anchor': v === -.1 ? 'end' : 'middle' }, minus(v.toFixed(1))));
  for (const v of [0, 1, 2, 3]) n.append(svg('line', { class: 'ax', x1: L, x2: w - 14, y1: py(v), y2: py(v) }), svg('text', { x: L - 10, y: py(v) + 5, 'text-anchor': 'end' }, v));
  n.append(svg('text', { x: (L + w) / 2, y: h - 4, 'text-anchor': 'middle' }, 'H adsorption energy (eV)'), svg('text', { x: 0, y: 0, transform: `translate(13 ${h / 2 - 20}) rotate(-90)`, 'text-anchor': 'middle' }, 'Surface energy (J/m²)'));
  const order = S.map((s, i) => i).sort((a, b) => inPick(S[a]) - inPick(S[b]));
  for (const i of order) { const s = S[i], on = inPick(s), c = svg('circle', { cx: px(s.E), cy: py(s.g), r: on ? 6 : 4, fill: on ? 'var(--ink)' : 'var(--line)', opacity: on ? (picked.length ? .9 : .42) : .8 });
    c.onpointerenter = () => { const t = $('#tip'); t.hidden = false; t.textContent = `${name(s)}: ${eV(s.E)}, ${s.g.toFixed(2)} J/m², rank ${s.rank}`; t.style.left = Math.min(px(s.E) + 12, w - 230) + 'px'; t.style.top = Math.max(0, py(s.g) - 52) + 'px'; }; c.onpointerleave = () => $('#tip').hidden = true; c.onclick = () => load(i); n.append(c); }
  const gap = Math.hypot(px(S[chosen[0]].E) - px(S[chosen[1]].E), py(S[chosen[0]].g) - py(S[chosen[1]].g));
  chosen.forEach((i, k) => { const s = S[i], col = k ? 'var(--b)' : 'var(--cu)', x = px(s.E) - (gap < 26 ? 14 * (k ? -1 : 1) : 0), y = py(s.g); n.append(svg('circle', { cx: x, cy: y, r: 13, fill: col, 'pointer-events': 'none' }), svg('text', { x, y: y + 5, 'text-anchor': 'middle', style: 'fill:var(--on);font-weight:700', 'pointer-events': 'none' }, 'AB'[k])); });
}
function draw() { paint(); list(); compare(); plot(); }
$('#prop').onchange = paint; $('#clear').onclick = () => { picked = []; draw(); };
$$('[data-slot]').forEach(b => b.onclick = () => setSlot(+b.dataset.slot));

/* rotate both */
const both = () => slabs.forEach(s => s.draw());
for (const c of [$('#viewA'), $('#viewB')]) {
  let p; c.onpointerdown = e => { p = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!p) return; view.yaw += (e.clientX - p[0]) * .01; if (e.pointerType === 'mouse') view.pitch = Math.max(0, Math.min(1.57, view.pitch - (e.clientY - p[1]) * .01)); p = [e.clientX, e.clientY]; both(); };
  c.onpointerup = c.onpointercancel = () => p = null;
  c.onkeydown = e => { const k = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key]; if (!k) return; e.preventDefault(); view.yaw += k[0]; view.pitch = Math.max(0, Math.min(1.57, view.pitch + k[1])); both(); };
}
$$('[data-view]').forEach(b => b.onclick = () => { view.pitch = { side: 1.5, tilt: 1.02, top: 0 }[b.dataset.view]; both(); });
let last; const turn = t => { if (!view.spin) return; view.yaw += Math.min(50, t - (last || t)) * .0005; last = t; both(); requestAnimationFrame(turn); };
$('#spin').onclick = e => { view.spin = !view.spin; last = 0; e.currentTarget.ariaPressed = view.spin; requestAnimationFrame(turn); };

/* Python panels */
const num = i => +$(i).value;
const panels = {
  rank: { args: () => ({ activity: num('#wa'), stability: num('#ws'), cost: num('#wc'), only_made: $('#made').checked }), extra: () => ({ surfaces: S }), show: showRank, live: ['#wa', '#ws', '#wc', '#made'] },
  predict: { args: () => ({ a: $('#pa').value, b: $('#pb').value, share_a: num('#px'), touching: touch }), extra: () => ({ model: sur }), show: showPredict, live: ['#pa', '#pb', '#px'] },
  surface_mc: { args: () => ({ T: num('#mt'), log_p: num('#mp'), pd_in_bulk: num('#mx'), seed: Math.floor(Math.random() * 1e6) }), extra: () => ({}), show: showMC, live: [] } };
for (const box of $$('.go')) {
  const id = box.dataset.model, p = panels[id], area = el('textarea', { value: code[id], spellcheck: false, ariaLabel: 'Python code of this model' });
  p.btn = el('button', { className: 'run', textContent: 'Run in Python', onclick: () => go(id) }); p.st = el('p', { className: 'st', role: 'status', textContent: 'Shown now: a saved result. The first run loads Python, about 13 MB, once.' });
  const back = el('button', { textContent: 'Restore code', onclick: () => { area.value = code[id]; } });
  box.append(p.btn, p.st, el('details', {}, el('summary', { textContent: 'See and edit the Python' }), area, back)); p.area = area;
  let timer; for (const s of p.live) $(s).addEventListener('input', () => { if (!python.isReady()) return; clearTimeout(timer); timer = setTimeout(() => go(id), 120); });
}
async function go(id) {
  const p = panels[id]; if (p.busy) { p.again = true; return; } p.busy = true; p.btn.disabled = true; p.st.className = 'st'; p.st.textContent = python.isReady() ? 'Running…' : 'Loading Python in your browser…';
  const args = p.args();
  try { const r = await python.run(p.area.value, { ...p.extra(), ...args }); p.show(r.value, args); p.st.textContent = `Calculated on your device in ${r.ms < 1000 ? Math.round(r.ms) + ' ms' : (r.ms / 1000).toFixed(1) + ' s'}.`; }
  catch (e) { p.st.className = 'st bad'; p.st.textContent = e.message; }
  p.busy = false; p.btn.disabled = false; if (p.again) { p.again = false; go(id); }
}
const bind = (i, o, f) => { const u = () => $(o).textContent = f(num(i)); $(i).addEventListener('input', u); u(); };
for (const [i, o] of [['#wa', '#oa'], ['#ws', '#os'], ['#wc', '#oc'], ['#px', '#ox'], ['#mx', '#om']]) bind(i, o, v => Math.round(v * 100) + '%');
bind('#mt', '#ot', v => v + ' K'); bind('#mp', '#op', v => v === 0 ? '1 bar' : '10' + [...String(v)].map(c => ({ '-': '⁻', '.': '·' })[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('') + ' bar');

function showRank(r, w) {
  const T = (w.activity + w.stability + w.cost) || 1;
  $('#ranking').replaceChildren(...r.ranking.slice(0, 10).map((x, k) => { const u = el('u'); for (const [c, v] of [['a', x.a * w.activity], ['s', x.s * w.stability], ['c', x.c * w.cost]]) { const i = el('i', { className: c }); i.style.width = v / T * 100 + '%'; u.append(i); }
    return el('li', {}, el('button', { title: 'Show in 3D', onclick: () => { load(x.i); $('#compare').scrollIntoView({ behavior: 'smooth' }); } }, el('span', { textContent: k + 1 }), el('strong', { textContent: name(S[x.i]) }), u, el('b', { textContent: x.index.toFixed(2) }))); }));
}
let touch = ['Cu', 'Cu', 'Cu'];
for (const s of ['#pa', '#pb']) $(s).append(...ELS.map(e => el('option', { textContent: e, value: e }))); $('#pa').value = 'Cu'; $('#pb').value = 'Sb';
function sites(run) {
  const a = $('#pa').value, b = $('#pb').value; touch = touch.map(t => t === a || t === b ? t : a);
  const n = touch.map((t, i) => { const d = el('button', { textContent: t, ariaLabel: `Atom ${i + 1}: ${t}. Change`, onclick: () => { touch[i] = t === a ? b : a; sites(true); $('#touch').children[i].focus(); } }); d.style.background = COLOR[t]; if (t === 'Ir') d.style.color = '#fff'; return d; });
  if (touch.length < 4) n.push(el('button', { className: 'add', textContent: '+', ariaLabel: 'Add an atom', onclick: () => { touch.push(a); sites(true); } }));
  if (touch.length > 1) n.push(el('button', { className: 'add', textContent: '−', ariaLabel: 'Remove an atom', onclick: () => { touch.pop(); sites(true); } }));
  $('#touch').replaceChildren(...n); if (run && python.isReady()) go('predict');
}
for (const [s, o] of [['#pa', '#pb'], ['#pb', '#pa']]) $(s).addEventListener('input', () => { if ($(s).value === $(o).value) $(o).value = ELS.find(e => e !== $(s).value); sites(); }, true);
let curve; function showPredict(r, a) {
  const d = r.energy - TARGET, pos = v => Math.max(2, Math.min(98, (v + 1.2) / 1.6 * 100)) + '%', word = Math.abs(d) < .08 ? 'close to the target' : d < 0 ? 'H sticks too hard' : 'H sticks too weakly';
  $('#energy').replaceChildren(eV(r.energy), el('small', { textContent: `${word}, for H on ${a.touching.join(', ')}` }));
  const R = $('#ruler'); R.style.setProperty('--x', pos(r.energy)); R.style.setProperty('--t', pos(TARGET)); if (!R.firstChild) R.append(el('i'), el('span', { className: 'l', textContent: 'too hard' }), el('span', { className: 'm', textContent: 'target' }), el('span', { className: 'r', textContent: 'too weak' }));
  curve = [r.curve, a]; line();
  $('#trust').textContent = `Typical error ${sur.cv_mae} eV on metal pairs that the model did not see (${sur.baseline_mae} eV if you always guess the middle value). Tested against EquiformerV2 energies, not against DFT.` + (r.known_pair ? '' : ` ${a.a}–${a.b} is not in the training data, so trust this less.`);
}
function line() {
  const n = $('#curve'), w = n.clientWidth, h = n.clientHeight; if (!curve || !w) return; const [c, a] = curve, v = c.map(p => p[1]), lo = Math.min(...v, TARGET) - .08, hi = Math.max(...v, TARGET) + .08, px = x => 52 + x * (w - 70), py = y => 12 + (hi - y) / (hi - lo) * (h - 62);
  n.replaceChildren(svg('line', { x1: px(0), x2: px(1), y1: py(TARGET), y2: py(TARGET), stroke: 'var(--cu)', 'stroke-dasharray': '5 5' }), svg('text', { x: 44, y: py(TARGET) + 5, 'text-anchor': 'end' }, '−0.27'), svg('polyline', { points: c.map(p => px(p[0]) + ',' + py(p[1])).join(' '), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2.5 }), svg('text', { x: px(0), y: h - 26 }, 'pure ' + a.b), svg('text', { x: px(1), y: h - 26, 'text-anchor': 'end' }, 'pure ' + a.a), svg('text', { x: px(.5), y: h - 5, 'text-anchor': 'middle' }, 'Same site, other compositions of the crystal'));
  const i = c.reduce((m, p, k) => Math.abs(p[0] - a.share_a) < Math.abs(c[m][0] - a.share_a) ? k : m, 0); n.append(svg('circle', { cx: px(c[i][0]), cy: py(c[i][1]), r: 7, fill: 'var(--cu)' }));
}
let film, clock; function showMC(r) { film = r; play(); $('#pd').replaceChildren(Math.round(r.pd * 100) + '% Pd', el('small', { textContent: 'in the top layer at the end' })); $('#mcfacts').replaceChildren(...[['Pd atoms that carry CO', r.co_on_pd], ['Pd atoms with no Pd neighbour', r.alone]].flatMap(([t, v]) => [el('dt', { textContent: t }), el('dd', { textContent: (v > 0 && v < .01 ? 'below 1' : Math.round(v * 100)) + '%' })])); }
function frame(k) {
  const c = $('#lattice'), w = c.clientWidth, d = Math.min(devicePixelRatio || 1, 2); if (!w || !film) return; c.width = c.height = Math.round(w * d); const g = c.getContext('2d'), n = film.size, q = c.width / n, f = film.frames[Math.min(k, film.frames.length - 1)];
  for (let i = 0; i < n * n; i++) { const x = (i % n + .5) * q, y = (Math.floor(i / n) + .5) * q, pd = f[i] === '1'; g.fillStyle = pd ? '#5b6f8f' : '#e2b23c'; g.beginPath(); g.arc(x, y, q * .48, 0, 7); g.fill(); if (pd && (i * 7919 % 1000) / 1000 < film.co_on_pd) { g.fillStyle = '#d6362b'; g.beginPath(); g.arc(x, y, q * .24, 0, 7); g.fill(); } }
}
function play() { clearInterval(clock); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return frame(1e9); let k = 0; frame(0); clock = setInterval(() => { frame(++k); if (k >= film.frames.length) clearInterval(clock); }, 90); }
$('#replay').onclick = play;

/* work */
const doi = (t, d) => [t, 'https://doi.org/' + d];
$('#threads').replaceChildren(...[
  ['Machine-learned screening', '2025 to now', 'Fast neural networks look at many thousands of sites. DFT checks the best ones. This page uses the data of the 2025 paper.', [doi('Digital Discovery 2026 (MatCollect)', '10.1039/D6DD00735J'), doi('ACS Catalysis 2025', '10.1021/acscatal.5c04967'), ['Oxygen reduction paper, to be submitted: code and data', 'https://github.com/isocan/ML-accelerated-ORR'], ['Au–Pd model benchmark', '/posts/aupd-formation-energy-benchmark/']]],
  ['Iron and tin single-atom catalysts', '2020 to 2024', 'DFT for fuel-cell catalysts without platinum, side by side with spectroscopy.', [doi('Nature Materials 2020', '10.1038/s41563-020-0717-5'), doi('Nature Catalysis 2021', '10.1038/s41929-020-00545-2'), doi('Molecules 2024', '10.3390/molecules29020479')]],
  ['Molecules in liquids', '2021', 'How well simple solvent models give the energy of a molecule in water and in other solvents.', [doi('J. Chem. Theory Comput. 2021', '10.1021/acs.jctc.1c00611'), doi('Theor. Chem. Acc. 2021', '10.1007/s00214-021-02799-w')]],
  ['Alloys that change under gas', '2015 to 2019', 'DFT energies feed statistical models that show what a gold–palladium surface looks like at work.', [doi('J. Phys. Chem. C 2018', '10.1021/acs.jpcc.8b04116'), doi('J. Chem. Phys. 2018', '10.1063/1.5007247'), doi('J. Phys. Chem. C 2019', '10.1021/acs.jpcc.9b04796'), doi('J. Chem. Phys. 2015', '10.1063/1.4932685')]],
].map(([t, y, p, l]) => el('div', {}, el('h3', { textContent: t }), el('small', { textContent: y }), el('p', { textContent: p }), el('ul', {}, ...l.map(([n, h]) => el('li', {}, el('a', { href: h, textContent: n })))))));

sites(); draw(); showRank(saved.rank, { activity: .33, stability: .33, cost: .34 }); showPredict(saved.predict, { a: 'Cu', b: 'Sb', share_a: .75, touching: touch }); showMC(saved.surface_mc);
new ResizeObserver(() => { plot(); line(); }).observe($('#surface-lab')); let seen; new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = 1; play(); } }, { threshold: .4 }).observe($('#lattice'));
