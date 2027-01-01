---
title: "Program: The Value of π by the Monte Carlo Method"
order: 12
unit: 22
---

Syllabus: Module IV, Unit 22. The programs are in Python 3.

## 1. The idea

A circle of radius r fits exactly into a square of side 2r. The ratio of the areas is

$$
\frac{\text{area of the circle}}{\text{area of the square}}=\frac{\pi r^2}{(2r)^2}=\frac\pi4
$$

Throw N points at random into the square. If $N_c$ of them fall into the circle:

$$
\frac{N_c}N\approx\frac\pi4\quad\Rightarrow\quad\boxed{\pi\approx4\,\frac{N_c}N}
$$

A point (x, y) lies in the circle if **x² + y² ≤ r²**. This is hit-or-miss integration.

[[sim:n4pi]]

## 2. The algorithm

1. Input N. Set the counter to 0.
2. Repeat N times: take two random numbers x and y between 0 and 1. If x² + y² ≤ 1, increase the counter by 1.
3. π ≈ 4 × counter/N.
4. Print the result.

With numbers from 0 to 1 only the first **quarter** of the circle is used. The quarter circle has the area π/4 and the square the area 1. The ratio is the same.

> **SRK's tip:** This question stands in the model paper of the syllabus and in the November 2025 paper. Give the idea with the ratio of areas, a figure of circle and square, and the program. Learn the short program below.

## 3. The program

```python
import random
N = 10000
inside = 0
for i in range(N):
    x = random.random()
    y = random.random()
    if x**2 + y**2 <= 1:
        inside = inside + 1
print("pi =", 4 * inside / N)
```
```output
pi = 3.1496
```

Run it several times. The result changes a little each time.

## 4. How the estimate improves

With p = π/4 the standard error is

$$
\sigma_\pi=4\sqrt{\frac{p(1-p)}N}=\frac{1.64}{\sqrt N}
$$

| N | expected error |
|---|---|
| 100 | 0.16 |
| 10 000 | 0.016 |
| 1 000 000 | 0.0016 |

```python
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(7)

N = 20000
x, y = rng.random(N), rng.random(N)
inside = x**2 + y**2 <= 1
n = np.arange(1, N + 1)
estimate = 4 * np.cumsum(inside) / n

fig, (a, b) = plt.subplots(1, 2, figsize=(9.5, 4))
s = 2500
a.plot(x[:s][inside[:s]], y[:s][inside[:s]], ".", ms=3)
a.plot(x[:s][~inside[:s]], y[:s][~inside[:s]], ".", ms=3)
a.set_aspect("equal"); a.set_title("first 2500 points")
b.semilogx(n, estimate)
b.axhline(np.pi, color="k", ls="--")
b.set_ylim(2.6, 3.7); b.set_xlabel("N"); b.set_ylabel("estimate of π")
plt.show()
print(f"N = {N}: {estimate[-1]:.4f}   error {estimate[-1] - np.pi:+.4f}   expected about {1.64 / N**0.5:.4f}")
```
```output
[[fig:py-out-m4-12-2.png]]
N = 20000: 3.1204   error -0.0212   expected about 0.0116
```

Monte Carlo is a slow way to find π. But the same idea gives the volume of a body of any shape, where no formula exists.

## 5. Write your own code

[[sim:pylab t=412]]

## 6. Summary

> **Summary:** Circle in a square: the share of random points with x² + y² ≤ 1 is π/4, so π ≈ 4N_c/N. The error is 1.64/√N.
