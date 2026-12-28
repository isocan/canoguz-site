// Turns every <div class="pyrun"> in a blog post into an editable Python block with a Run button.
import * as python from './python.js';
const make = (t, p = {}, ...k) => { const n = Object.assign(document.createElement(t), p); n.append(...k); return n; };
document.head.append(make('style', { textContent: `
.pyrun{margin:1.5em 0;border:1px solid #8a94a655;border-radius:10px;overflow:hidden}
.pyrun textarea{display:block;width:100%;box-sizing:border-box;border:0;resize:vertical;padding:14px 16px;font:14px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;background:#0d1626;color:#eef1f6;white-space:pre;overflow:auto;tab-size:4}
.pyrun .pybar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;padding:8px 12px;font-size:14px}
.pyrun button{font:600 15px/1 inherit;min-height:44px;padding:0 18px;border-radius:8px;border:1px solid #b34d17;background:#b34d17;color:#fff;cursor:pointer}
.pyrun button+button{background:none;color:inherit;border-color:#8a94a6}.pyrun button:disabled{opacity:.6;cursor:default}
.pyrun :focus-visible{outline:3px solid #f0935a;outline-offset:-3px}
.pyrun pre.pyout{margin:0;padding:12px 16px;border-top:1px solid #8a94a655;background:none;color:inherit;font:14px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
.pyrun img{display:block;max-width:100%;margin:0;background:#fff}@media(max-width:600px){.pyrun textarea{font-size:16px}}` }));
for (const box of document.querySelectorAll('.pyrun')) {
  const first = box.querySelector('code').textContent.trim() + '\n';
  const area = make('textarea', { value: first, spellcheck: false, ariaLabel: 'Python code', rows: Math.min(24, first.split('\n').length) });
  const run = make('button', { type: 'button', textContent: 'Run' }), stop = make('button', { type: 'button', textContent: 'Stop', hidden: true }), reset = make('button', { type: 'button', textContent: 'Reset' }), note = make('span', { role: 'status', textContent: 'Runs on your device. The first run loads Python.' });
  const out = make('pre', { className: 'pyout', hidden: true }), pics = make('div');
  box.replaceChildren(area, make('div', { className: 'pybar' }, run, stop, reset, note), out, pics);
  reset.onclick = () => { area.value = first; };
  stop.onclick = () => python.stop();
  run.onclick = async () => {
    run.disabled = true; stop.hidden = false; note.textContent = python.isReady() ? 'Running…' : 'Loading Python…';
    try {
      const { value: r, ms } = await python.run(area.value);
      out.textContent = r.text; out.hidden = !r.text; pics.replaceChildren(...r.pics.map(p => make('img', { src: 'data:image/png;base64,' + p, alt: 'Figure drawn by the code above' })));
      note.textContent = r.ok ? `Done in ${(ms / 1000).toFixed(2)} s.` : 'Python stopped with an error.';
    } catch (e) { note.textContent = 'Not finished.'; out.hidden = false; out.textContent = e.message; }
    run.disabled = false; stop.hidden = true;
  };
}
