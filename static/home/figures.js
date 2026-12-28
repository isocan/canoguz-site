// The runner, shared by the homepage picture and the page backgrounds.
const TAU = Math.PI * 2;
export const mix = (a, b, k) => { const n = [a, b].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))); return `rgb(${n[0].map((v, i) => Math.round(v + (n[1][i] - v) * k))})`; };
export const limb = (g, pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); };
const joint = (p, a, l) => [p[0] + Math.sin(a) * l, p[1] + Math.cos(a) * l]; // angle 0 points down, positive points forward
// x, y: where the feet are. ph: phase of the stride. k: size. dir: 1 right, -1 left. C: { skin, shirt, far }
export function runner(g, x, y, ph, k, dir, C) {
  g.save(); const bob = Math.abs(Math.sin(ph)) * 3.2; g.translate(x, y - (34 + bob) * k); g.scale(k * dir, k);
  const hip = [0, 0], neck = [6, -23];
  const leg = (q, col) => { const th = .15 + Math.sin(q) * .82, bend = .25 + Math.max(0, Math.cos(q)) * 1.45, kn = joint(hip, th, 16.5), an = joint(kn, th - bend, 16.5); limb(g, [hip, kn, an, [an[0] + 5.5 * Math.cos(th - bend), an[1] - 5.5 * Math.sin(th - bend)]], 5.4, col); };
  const arm = (q, col) => { const a = Math.sin(q) * .85 - .1, e = joint([5, -21], a, 10.5); limb(g, [[5, -21], e, joint(e, a + 1.55, 9.5)], 4.2, col); };
  const far = C.far; leg(ph + Math.PI, far); arm(ph, far);
  limb(g, [hip, [5, -20]], 9.5, C.shirt); leg(ph, C.skin); limb(g, [[0, -1], joint([0, -1], .15 + Math.sin(ph) * .82, 7)], 8, C.shirt); arm(ph + Math.PI, C.skin);
  g.fillStyle = C.skin; g.beginPath(); g.arc(neck[0] + 3, neck[1] - 8, 6.6, 0, TAU); g.fill(); g.restore();
}
