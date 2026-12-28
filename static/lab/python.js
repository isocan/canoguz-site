// One shared Python for the page. python.run(code, args) calls run(**args); python.run(code) runs a plain script.
const base = new URL('.', import.meta.url);
let worker, next = 0, booted = false; const wait = new Map(); const listeners = new Set();
const tell = s => listeners.forEach(f => f(s));
function start() {
  if (worker) return worker;
  tell('loading');
  worker = new Worker(new URL('worker.mjs', base), { type: 'module' });
  worker.onmessage = ({ data }) => {
    if (data.type === 'ready') { booted = true; tell('ready'); return; }
    const p = wait.get(data.id); if (!p) return; wait.delete(data.id);
    data.error ? p.no(new Error(data.error)) : p.yes({ value: data.result, ms: data.ms });
  };
  worker.onerror = e => { stop(e.message || 'Python could not start in this browser.'); };
  return worker;
}
export function stop(why = 'Stopped.') { worker?.terminate(); worker = undefined; booted = false; for (const p of wait.values()) p.no(new Error(why)); wait.clear(); tell('off'); }
export const run = (code, args) => new Promise((yes, no) => { const id = ++next; wait.set(id, { yes, no }); start().postMessage({ id, code, args }); });
export const isReady = () => booted;
export const onState = f => listeners.add(f);
