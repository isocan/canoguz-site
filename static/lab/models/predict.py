"""How strongly does hydrogen stick? A small tree model.

It learned from the 5,691 EquiformerV2 energies of the paper's open data
that lie between -1.5 and 1.5 eV. It sees only which atoms touch H and the
alloy composition. It imitates a larger model. It is not DFT.
"""


def features(model, a, b, share_a, touching):
    e = model["elements"]
    counts = [touching.count(x) for x in e]
    bulk = [0.0] * len(e)
    bulk[e.index(a)] += share_a
    bulk[e.index(b)] += 1 - share_a
    return counts + [len(touching)] + bulk


def energy(model, x):
    total = model["base"]
    for feature, limit, left, right, value in model["trees"]:
        n = 0
        while feature[n] >= 0:
            n = left[n] if x[feature[n]] <= limit[n] else right[n]
        total += value[n]
    return total


def run(model, a="Cu", b="Sb", share_a=0.75, touching=("Cu", "Cu", "Cu")):
    here = energy(model, features(model, a, b, share_a, list(touching)))
    curve = [[k / 20, energy(model, features(model, a, b, k / 20, list(touching)))] for k in range(1, 20)]
    return {"energy": here, "curve": curve, "known_pair": "-".join(sorted((a, b))) in model["pairs"]}
