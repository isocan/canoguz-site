# Alloy surface lab

| File | Role |
|---|---|
| `layouts/lab/list.html` | the page (theme menu and footer around it) |
| `static/lab/lab.css`, `lab.js`, `atoms.js` | look, behaviour, 3D drawing |
| `static/lab/data/surfaces.json` | 361 surfaces: energies, prices, index, site |
| `static/lab/data/structures.json` | atoms near each H site |
| `static/lab/data/surrogate.json` | the small tree model, with its test error |
| `static/lab/data/saved.json` | results shown before Python starts |
| `static/lab/models/*.py` | three models, each with one `run(...)` function |
| `static/lab/pyodide/` | Pyodide 314.0.7 (MPL-2.0) |
| `layouts/shortcodes/pyrun.html`, `static/lab/pyrun.js` | Python block for posts |

After a change to `lab.css` or `lab.js`, raise `?v=1` in `list.html`, so that browsers load the new file.
If you change default values in a model, update `saved.json` too.

Data: ACS Catal. 2025, doi 10.1021/acscatal.5c04967. The hydrogen predictor is 160 small trees trained on
5,691 EquiformerV2 energies (mean error 0.172 eV on metal pairs left out, 0.244 eV for always guessing the
middle value). The Au-Pd simulation uses round teaching values, not the fitted ones of the 2018 paper.
