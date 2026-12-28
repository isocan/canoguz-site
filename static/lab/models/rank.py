"""Activity-Stability-Cost Index (ASCI), as in Oguz et al., ACS Catal. 2025, 15, 19461.

Each score runs from 0 to 1. The index is their weighted sum.
Change the weights, or change the code and run it again.
"""
from math import log


def run(surfaces, activity=0.33, stability=0.33, cost=0.34, best_energy=-0.27, only_made=False):
    total = (activity + stability + cost) or 1
    g = [s["g"] for s in surfaces]                      # surface energy, J/m2
    c = [log(s["cost"]) for s in surfaces]              # metal price, $/kg
    out = []
    for i, s in enumerate(surfaces):
        if only_made and not s["seen"]:
            continue
        a = max(0.0, 1 - abs(s["E"] - best_energy) / 0.15)
        b = 1 - (s["g"] - min(g)) / (max(g) - min(g))
        d = 1 - (c[i] - min(c)) / (max(c) - min(c))
        index = (activity * a + stability * b + cost * d) / total
        out.append({"i": i, "index": index, "a": a, "s": b, "c": d})
    out.sort(key=lambda r: -r["index"])
    return {"ranking": out[:12], "count": len(out)}
