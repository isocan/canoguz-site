"""Monte Carlo of an Au-Pd(100) surface in vacuum or under CO.

The idea of Oguz et al., J. Phys. Chem. C 2018 (doi 10.1021/acs.jpcc.8b04116): Au likes the
surface in vacuum, and CO pulls Pd back up. The energies below are round
teaching values, NOT the fitted DFT parameters of the paper. Change them.
"""
from math import exp, log
import random

KB = 8.617e-5          # eV/K
PD_TO_SURFACE = 0.20   # eV, price of a Pd atom in a clean Au surface
PD_NEXT_TO_PD = 0.03   # eV for each Pd-Pd neighbour pair, so Pd spreads out
CO_ON_PD = -1.30       # eV, how strongly CO binds to Pd


def co_gain(T, log_p):
    """Free energy that a surface Pd atom wins from CO gas (eV), and its CO coverage."""
    entropy = (197.7 + 29.1 * log(T / 298.15)) / 96485          # eV/K at 1 bar
    mu = 3.5 * KB * T - T * entropy + KB * T * log(10) * log_p
    x = (mu - CO_ON_PD) / (KB * T)
    return (-KB * T * (x + log(1 + exp(-x))), 1 / (1 + exp(-x))) if x > 0 else (-KB * T * log(1 + exp(x)), exp(x) / (1 + exp(x)))


def run(T=450, pd_in_bulk=0.25, log_p=-3.0, size=40, sweeps=60, seed=1):
    rng = random.Random(seed)
    kT = KB * T
    gain, coverage = co_gain(T, log_p)
    field = PD_TO_SURFACE + gain - kT * log(pd_in_bulk / (1 - pd_in_bulk))
    s = [[1 if rng.random() < pd_in_bulk else 0 for _ in range(size)] for _ in range(size)]
    near = lambda i, j: s[i - 1][j] + s[(i + 1) % size][j] + s[i][j - 1] + s[i][(j + 1) % size]
    frames, trace = [], []
    for sweep in range(sweeps + 1):
        n = sum(map(sum, s))
        trace.append(n / size ** 2)
        if sweep % max(1, sweeps // 30) == 0 or sweep == sweeps:
            frames.append("".join(str(v) for row in s for v in row))
        for _ in range(size * size):
            i, j = rng.randrange(size), rng.randrange(size)
            dE = field + PD_NEXT_TO_PD * near(i, j)
            if s[i][j]:
                dE = -dE
            if dE <= 0 or rng.random() < exp(-dE / kT):
                s[i][j] ^= 1
    n = sum(map(sum, s))
    alone = sum(1 for i in range(size) for j in range(size) if s[i][j] and not near(i, j))
    return {"size": size, "frames": frames, "trace": trace, "pd": n / size ** 2,
            "alone": alone / n if n else 0.0, "co_on_pd": coverage}
