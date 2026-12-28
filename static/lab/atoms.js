// Draws a surface slab on a canvas. Small on purpose: no 3D library.
export const COLOR = { H: '#ffffff', Ti: '#aeb6c1', Mn: '#a07cc8', Fe: '#e07a43', Co: '#ec8ea3', Ni: '#5cc46a', Cu: '#d58a4a', Nb: '#66bcc4', Mo: '#4aa9a9', Ru: '#3d9a92', Sn: '#8ba3a8', Sb: '#a86bc0', Ta: '#5aa6ee', Ir: '#3f74a8', Pt: '#d3d6e2' };
const SIZE = { H: .42, Ti: 1.36, Mn: 1.27, Fe: 1.26, Co: 1.25, Ni: 1.24, Cu: 1.28, Nb: 1.43, Mo: 1.36, Ru: 1.34, Sn: 1.45, Sb: 1.45, Ta: 1.43, Ir: 1.36, Pt: 1.39 };
const ball = {};
function sprite(e) {
  if (ball[e]) return ball[e];
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const n = parseInt(COLOR[e].slice(1), 16), rgb = [n >> 16, n >> 8 & 255, n & 255], mix = (t, k) => `rgb(${rgb.map(v => Math.round(v + (t - v) * k))})`;
  const r = g.createRadialGradient(46, 40, 4, 64, 64, 63);
  r.addColorStop(0, mix(255, .8)); r.addColorStop(.28, mix(255, .22)); r.addColorStop(.68, COLOR[e]); r.addColorStop(1, mix(8, .62));
  g.fillStyle = r; g.beginPath(); g.arc(64, 64, 63, 0, 7); g.fill(); return ball[e] = c;
}
export const view = { yaw: .55, pitch: 1.02, spin: false };       // shared, so both slabs turn together
export class Slab {
  constructor(canvas) { this.c = canvas; this.g = canvas.getContext('2d'); new ResizeObserver(() => this.draw()).observe(canvas); }
  set(s) {
    const [ax, ay, bx, by] = s.c, n = s.s.length - 1, at = [];
    const h = [s.p[3 * n], s.p[3 * n + 1], s.p[3 * n + 2]].map(v => v / 100);
    for (let i = 0; i < n; i++) for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) {
      const x = s.p[3 * i] / 100 + u * ax + v * bx - h[0], y = s.p[3 * i + 1] / 100 + u * ay + v * by - h[1], z = s.p[3 * i + 2] / 100 - h[2];
      if (x * x + y * y < 60 && z > -7.2) at.push([x, y, z, s.s[i]]);
    }
    at.push([0, 0, 0, 'H']); this.at = at;
    this.near = at.filter(a => a[3] !== 'H' && Math.hypot(a[0], a[1], a[2]) < SIZE[a[3]] + .75);
    this.draw();
  }
  draw() {
    if (!this.at) return;
    const w = this.c.clientWidth, h = this.c.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!w) return;
    if (this.c.width !== Math.round(w * d) || this.c.height !== Math.round(h * d)) { this.c.width = Math.round(w * d); this.c.height = Math.round(h * d); }
    const g = this.g; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch), k = Math.min(w / 18.8, h / 18.4);
    const turn = ([x, y, z, e]) => { const X = x * cy - y * sy, Y = x * sy + y * cy, Z = z + 3.4; return { x: w / 2 + X * k, y: h / 2 - (Y * cp + Z * sp) * k, d: Y * -sp + Z * cp, e }; };
    const pts = this.at.map(turn).sort((a, b) => a.d - b.d), H = turn([0, 0, 0, 'H']);
    for (const p of pts) {
      if (p.e === 'H') continue;
      const r = SIZE[p.e] * k, depth = Math.max(0, Math.min(1, (p.d + 9) / 16));
      g.drawImage(sprite(p.e), p.x - r, p.y - r, 2 * r, 2 * r);
      if (depth < .95) { g.globalAlpha = (1 - depth) * .55; g.fillStyle = '#0d1626'; g.beginPath(); g.arc(p.x, p.y, r + .5, 0, 7); g.fill(); g.globalAlpha = 1; }
    }
    g.lineCap = 'round'; for (const a of this.near) { const p = turn(a); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = Math.max(1.5, .13 * k); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(H.x, H.y); g.stroke(); }
    const r = SIZE.H * 1.25 * k; g.shadowColor = '#7fd4ff'; g.shadowBlur = 16; g.drawImage(sprite('H'), H.x - r, H.y - r, 2 * r, 2 * r); g.shadowBlur = 0;
    g.font = '600 14px Inter, system-ui, sans-serif'; g.lineWidth = 4; g.strokeStyle = '#0d1626'; g.fillStyle = '#fff'; g.strokeText('H', H.x + r + 5, H.y - r); g.fillText('H', H.x + r + 5, H.y - r);
  }
}
