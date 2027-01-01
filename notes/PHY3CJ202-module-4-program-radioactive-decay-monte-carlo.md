---
title: "Program: Radioactive Decay by the Monte Carlo Method"
order: 13
unit: 22
---

Syllabus: Module IV, Unit 22. The program is in Python 3.

## 1. Decay is a random process

Nobody can say when a certain nucleus will decay. We know only the **probability** that it decays in a short time Δt:

$$
p=\lambda\,\Delta t\qquad(\lambda\,\Delta t\ll1)
$$

It does not depend on the age of the nucleus or on the other nuclei. This is exactly what a random number can imitate.

## 2. The method

For every nucleus that is still there, in every time step:

- take a random number r between 0 and 1,
- if **r < p** the nucleus decays, otherwise it stays.

Why does this work? r is spread evenly from 0 to 1, so the chance that r is smaller than p is exactly p.

[[sim:n4mcdecay]]

**What to notice**

- With 1600 nuclei the curve is smooth, with 25 it jumps. The fluctuations of N are about √N, so the relative fluctuation is 1/√N.
- Each new sample is different, but all follow the exponential law **on the average**.
- With a large p the sample falls faster than the exact curve. One step keeps the share 1 − p, the exact law e^(−p). For p = 0.1 these are 0.900 and 0.905, for p = 0.4 they are 0.60 and 0.67.

## 3. Compare with Euler's method

| | Euler's method (Unit 18) | Monte Carlo |
|---|---|---|
| describes | the average, N as a continuous number | single nuclei, N is a whole number |
| result | the same in every run | a little different in every run |
| fluctuations | none | as in a real counter |

## 4. The program

```python
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(4)

N0, lam, dt, steps = 1000, 0.1, 0.5, 100      # lam per second, dt in seconds
p = lam * dt

N = [N0]
for i in range(steps):
    r = rng.random(N[-1])                     # one number for every nucleus left
    decayed = np.sum(r < p)
    N.append(N[-1] - decayed)

t = np.arange(steps + 1) * dt
plt.plot(t, N, ".", label="Monte Carlo")
plt.plot(t, N0 * np.exp(-lam * t), label="N₀ exp(−λt)")
plt.xlabel("t (s)")
plt.ylabel("Nuclei left")
plt.legend()
plt.show()

half = t[np.argmax(np.array(N) <= N0 / 2)]
print("half-life from the sample:", half, "s")
print(f"theory: ln 2/λ = {np.log(2) / lam:.2f} s")
```
```output
[[fig:py-out-m4-13-1.png]]
half-life from the sample: 7.0 s
theory: ln 2/λ = 6.93 s
```

With loops, as in an examination:

```python
import random
N, p = 500, 0.1
for step in range(1, 11):
    for nucleus in range(N):        # N is fixed here at the start of the loop
        if random.random() < p:
            N = N - 1
    print(step, N)
```
```output
1 443
2 399
3 358
4 324
5 288
6 268
7 239
8 211
9 191
10 171
```

## 5. The half-life of a real isotope

For iodine-131, T½ = 8.02 days, so λ = 0.0864 per day. With Δt = 0.5 day p = 0.0432. Run the first program with these numbers, and you see the decay of 1000 iodine nuclei. Repeat it ten times and take the mean: the result comes nearer to 8.02 days.

## 6. Write your own code

[[sim:pylab t=413]]

## 7. Summary

> **Summary:** In each step every remaining nucleus decays with the probability p = λΔt: compare a random number with p. The average follows N₀e^(−λt), and a single run fluctuates by about √N. λΔt must be much smaller than 1.
