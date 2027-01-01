---
title: "Monte Carlo Method: The Mean-Value Method"
order: 11
unit: 21
---

Syllabus: Module IV, Unit 21. Prescribed reading: Stickler and Schachinger, section 14.2.

## 1. The idea

The mean value of a function on the interval from a to b is

$$
\langle f\rangle=\frac1{b-a}\int_a^bf(x)\,dx\quad\Rightarrow\quad\int_a^bf(x)\,dx=(b-a)\,\langle f\rangle
$$

The integral is the area of a **rectangle** with the width b − a and the mean height ⟨f⟩. We estimate the mean from N random points $x_i$, spread evenly between a and b:

$$
\boxed{I\approx\frac{b-a}N\sum_{i=1}^Nf(x_i)},\qquad x_i=a+(b-a)r_i
$$

It is like finding the average height of a class from a random sample.

[[sim:n4mc m=mean]]

## 2. The error

The f(xᵢ) scatter about their mean with the variance

$$
\sigma_f^2=\langle f^2\rangle-\langle f\rangle^2
$$

The mean of N independent values has the standard deviation $\sigma_f/\sqrt N$. So

$$
\sigma_I=(b-a)\,\sqrt{\frac{\langle f^2\rangle-\langle f\rangle^2}N}
$$

The program can calculate this error **from the same random points**, without knowing the exact value.

- Again the error is ∝ 1/√N.
- The flatter the function, the smaller σ_f. For a constant function one point is enough.

## 3. Mean value and hit or miss compared

| | Hit or miss | Mean value |
|---|---|---|
| random numbers for one point | 2 (x and y) | 1 (only x) |
| needs the largest value H of f | yes | no |
| functions with negative values | need a shift | no problem |
| what is used | only yes or no | the full value f(x) |
| error for ∫₀¹x²dx, N = 1000 | 0.0149 | 0.0094 |

For x² from 0 to 1: ⟨f²⟩ = 1/5 and ⟨f⟩² = 1/9, so σ_f = √(4/45) = 0.298 and σ_I = 0.298/√1000 = 0.0094.

For the same N the mean-value method is **never worse** than hit or miss. To reach the same error here, hit or miss needs (0.0149/0.0094)² = 2.5 times as many points.

## 4. The program

```python
import numpy as np
rng = np.random.default_rng(2)

def mean_value(f, a, b, N):
    y = f(a + (b - a) * rng.random(N))
    I = (b - a) * y.mean()
    error = (b - a) * y.std() / np.sqrt(N)
    return I, error

for N in (100, 10_000, 1_000_000):
    I, e = mean_value(lambda x: np.exp(-x**2), 0, 2, N)
    print(f"N = {N:8d}   I = {I:.5f} ± {e:.5f}")
print("Simpson's rule gives 0.88208")
```
```output
N =      100   I = 0.91988 ± 0.06894
N =    10000   I = 0.88550 ± 0.00694
N =  1000000   I = 0.88172 ± 0.00069
Simpson's rule gives 0.88208
```

∫₀² e^(−x²)dx has no simple antiderivative. All three lines agree with Simpson's value within about two standard errors.

## 5. An example from physics: work

A force F(x) = 20x + 50x³ (newton, x in metres) acts from x = 0 to 0.4 m. The work is $W=\int F\,dx$. Exactly: 10(0.16) + 12.5(0.0256) = 1.92 J.

```python
import numpy as np
rng = np.random.default_rng(5)
x = 0.4 * rng.random(20000)
F = 20 * x + 50 * x**3
print(f"mean force {F.mean():.3f} N,  W = {0.4 * F.mean():.3f} ± {0.4 * F.std() / 20000**0.5:.3f} J")
```
```output
mean force 4.796 N,  W = 1.918 ± 0.009 J
```

## 6. Write your own code

[[sim:pylab t=411]]

## 7. Summary

> **Summary:** $I\approx\frac{b-a}N\sum f(x_i)$ with random $x_i$. The integral is width times mean height. The error $(b-a)\sigma_f/\sqrt N$ can be found from the same points. For the same N it is never larger than the error of hit or miss.
