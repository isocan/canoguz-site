---
title: "Run a volcano plot model in this page"
date: 2026-12-28
draft: true
description: "Two small Python programs that run in your browser."
---

The code below runs on your own device. Change a number and press Run.

## How strongly should a surface hold hydrogen?

A simple picture: a surface that holds H too tightly cannot let it go, and one that holds it too weakly cannot catch it. The free energy of adsorbed H is close to the adsorption energy plus 0.24 eV, the correction of Nørskov and co-workers (2005).

{{< pyrun >}}
from math import exp

KT = 0.0257            # eV at 298 K
def activity(E_H, correction=0.24):
    """Relative rate at zero overpotential, 0.5 is the most this model allows."""
    x = exp(-abs(E_H + correction) / KT)
    return x / (1 + x)

for E in (-0.60, -0.40, -0.24, -0.10, 0.10):
    print(f"E_H = {E:+.2f} eV   relative rate = {activity(E):.2e}")
{{< /pyrun >}}

## With numpy and a figure

This block also downloads numpy and matplotlib the first time you run it.

{{< pyrun >}}
import numpy as np
import matplotlib.pyplot as plt

E = np.linspace(-0.8, 0.4, 400)
x = np.exp(-np.abs(E + 0.24) / 0.0257)
plt.figure(figsize=(6, 3.5))
plt.plot(E, np.log10(x / (1 + x)))
plt.xlabel("H adsorption energy (eV)")
plt.ylabel("log10 relative rate")
{{< /pyrun >}}

The full tool with 361 alloy surfaces is in the [surface lab](/lab/).
