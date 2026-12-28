// Runs Python away from the page, so the page never freezes. Pyodide is served from this same site.
import { loadPyodide } from './pyodide/pyodide.mjs';
const HERE = new URL('./pyodide/', import.meta.url).href;
const CDN = 'https://cdn.jsdelivr.net/pyodide/v314.0.7/full/';        // only for extra packages such as numpy
let ready;
const boot = () => ready ??= loadPyodide({ indexURL: HERE, packageBaseUrl: CDN }).then(py => { postMessage({ type: 'ready' }); return py; });
const SETUP = `
import sys, json, io, base64, traceback, contextlib, types
def _call(code, args):
    m = types.ModuleType("model"); exec(compile(code, "model.py", "exec"), m.__dict__)
    return json.dumps(m.run(**json.loads(args)))
def _script(code):
    out, pics, ok = io.StringIO(), [], True
    if "matplotlib" in code:
        import matplotlib; matplotlib.use("AGG")
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try: exec(compile(code, "post.py", "exec"), {"__name__": "__main__"})
        except BaseException: ok = False; print(traceback.format_exc().split('File "post.py"', 1)[-1] if 'File "post.py"' in traceback.format_exc() else traceback.format_exc())
    if "matplotlib.pyplot" in sys.modules:
        plt = sys.modules["matplotlib.pyplot"]
        for n in plt.get_fignums():
            b = io.BytesIO(); plt.figure(n).savefig(b, format="png", dpi=140, bbox_inches="tight"); pics.append(base64.b64encode(b.getvalue()).decode())
        plt.close("all")
    return json.dumps(dict(ok=ok, text=out.getvalue(), pics=pics))
`;
let set = false;
onmessage = async ({ data: { id, code, args } }) => {
  try {
    const py = await boot();
    if (!set) { py.runPython(SETUP); set = true; }
    await py.loadPackagesFromImports(code);
    const f = py.globals.get(args === undefined ? '_script' : '_call');
    const t = performance.now();
    const r = args === undefined ? f(code) : f(code, JSON.stringify(args));
    f.destroy();
    postMessage({ id, result: JSON.parse(r), ms: performance.now() - t });
  } catch (e) { postMessage({ id, error: String(e.message || e).split('\n').filter(l => l && !/_pyodide|pyodide\//.test(l)).slice(-4).join('\n') }); }
};
