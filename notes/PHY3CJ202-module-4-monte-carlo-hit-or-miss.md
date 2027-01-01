---
title: "Monte Carlo Method: Hit or Miss Integration"
order: 10
unit: 21
---

Syllabus: Module IV, Unit 21. Prescribed reading: Stickler and Schachinger, *Basic Concepts in Computational Physics*, sections 14.1 and 14.2.

## 1. What is a Monte Carlo method?

A **Monte Carlo method** solves a problem with **random numbers**. Many random trials are made, and the result is an average. The name comes from the casino of Monte Carlo.

There are two kinds of use:

- **Processes that are random in nature:** radioactive decay, diffusion, the path of neutrons.
- **Problems that are not random at all:** areas, integrals, the value of π. Chance is only the tool.

### Random numbers in a computer

A computer follows rules, so its numbers are not really random. A formula makes the next number from the last one. Such **pseudo-random numbers** pass the tests for randomness, and the same **seed** gives the same numbers again. In NumPy, `rng = np.random.default_rng()` makes a generator, and `rng.random(N)` gives N numbers spread evenly from 0 to 1. For numbers between a and b:

$$
x=a+(b-a)\,r,\qquad 0\le r<1
$$

## 2. Hit or miss

We want $I=\int_a^bf(x)\,dx$ for a function with 0 ≤ f(x) ≤ H.

1. Draw a box around the curve, from a to b and from 0 to H. Its area is A = H(b − a).
2. Throw N random points into the box: $x=a+(b-a)r_1$, $y=Hr_2$.
3. A point with y < f(x) lies under the curve. It is a **hit**. Count the hits $N_h$.
4. The points are spread evenly, so the share of hits is the share of the area:

$$
\frac{N_h}N\approx\frac I{H(b-a)}\quad\Rightarrow\quad\boxed{I\approx H(b-a)\,\frac{N_h}N}
$$

[[sim:n4mc m=hit]]

## 3. The error

Every point is a hit with the probability p = I/A. The number of hits follows the binomial distribution, with the mean Np and the standard deviation $\sqrt{Np(1-p)}$. So the standard error of the result is

$$
\sigma_I=A\,\sqrt{\frac{p(1-p)}N}\propto\frac1{\sqrt N}
$$

- For one more decimal digit you need **100 times** as many points.
- The error is a **probable** error. Two thirds of all runs lie within ±σ. Your run may be worse.
- Compare: the trapezoidal rule has an error ∝ 1/N². For a simple integral in one dimension it is far better. But the Monte Carlo error is ∝ 1/√N in **any number of dimensions**. For integrals over many variables, Monte Carlo wins.

**Example.** ∫₀¹ x² dx with the box 0 ≤ y ≤ 1. Here p = 1/3, and with N = 1000 the error is $\sqrt{\frac13\cdot\frac23/1000}=0.015$.

## 4. The program

```python
import numpy as np
rng = np.random.default_rng(8)        # remove the 8 for new numbers in every run

def hit_or_miss(f, a, b, H, N):
    x = a + (b - a) * rng.random(N)
    y = H * rng.random(N)
    hits = np.sum(y < f(x))
    return H * (b - a) * hits / N

for N in (100, 10_000, 1_000_000):
    I = hit_or_miss(lambda x: x**2, 0, 1, 1, N)
    print(f"N = {N:8d}   I = {I:.5f}   error = {I - 1/3:+.5f}   expected about {np.sqrt(2/9/N):.5f}")
```
```output
N =      100   I = 0.29000   error = -0.04333   expected about 0.04714
N =    10000   I = 0.33770   error = +0.00437   expected about 0.00471
N =  1000000   I = 0.33382   error = +0.00049   expected about 0.00047
```

With a loop and `if`, as in an examination:

```python
import random
random.seed(3)
N, hits = 10000, 0
for i in range(N):
    x = random.random()
    y = random.random()
    if y < x**2:
        hits = hits + 1
print("I =", hits / N)
```
```output
I = 0.3302
```

## 5. Write your own code

[[sim:pylab t=410]]

## 6. Summary

> **Summary:** Put the curve into a box, throw N random points, count the hits: $I\approx H(b-a)N_h/N$. The error is proportional to 1/√N.
