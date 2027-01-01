---
title: "Programs: Curve Fitting Using Experimental Data"
order: 8
unit: 14
---

Syllabus: Module III, Unit 14. All programs are in Python 3.

## 1. Straight line with four sums

```python
def fit_line(x, y):
    """Least squares line y = a0 + a1 x. Returns a0, a1."""
    m = len(x)
    sx, sy = sum(x), sum(y)
    sxx = sum(u * u for u in x)
    sxy = sum(u * v for u, v in zip(x, y))
    a1 = (m * sxy - sx * sy) / (m * sxx - sx ** 2)
    a0 = (sy - a1 * sx) / m
    return a0, a1

print(fit_line([1, 2, 3], [2, 3, 5]))      # November 2025: 1/3 and 3/2
```
```output
(0.3333333333333333, 1.5)
```

## 2. Current and voltage

*Christ College, November 2025: currents at 2, 4, 6, 8, 10 volts. Fit a straight line and estimate the current at 7 V.*

```python
import numpy as np
import matplotlib.pyplot as plt

V = np.array([2, 4, 6, 8, 10])
I = np.array([1.0, 2.1, 3.0, 4.1, 5.2])
m = len(V)
a1 = (m * (V * I).sum() - V.sum() * I.sum()) / (m * (V**2).sum() - V.sum()**2)
a0 = I.mean() - a1 * V.mean()
print(f"I = {a0:.3f} + {a1:.3f} V")
print(f"Current at 7 V: {a0 + a1 * 7:.2f} A")
print(f"Resistance 1/slope = {1 / a1:.2f} ohm")

plt.plot(V, I, "o", label="readings")
plt.plot(V, a0 + a1 * V, label="best line")
plt.xlabel("V (volt)")
plt.ylabel("I (ampere)")
plt.legend()
plt.show()
```
```output
I = -0.040 + 0.520 V
Current at 7 V: 3.60 A
Resistance 1/slope = 1.92 ohm
[[fig:py-out-m3-8-2.png]]
```

Compare with the NumPy function `np.polyfit(V, I, 1)`, which gives slope and intercept in this order.

## 3. Exponential law: time constant of an RC circuit

```python
import numpy as np
import matplotlib.pyplot as plt

t = np.array([0, 10, 20, 30, 40, 50, 60])                     # s
V = np.array([9.00, 6.62, 4.95, 3.58, 2.71, 1.95, 1.47])      # volt

a1, a0 = np.polyfit(t, np.log(V), 1)       # straight line for ln V
V0, RC = np.exp(a0), -1 / a1
print(f"V0 = {V0:.2f} V,  RC = {RC:.1f} s")

fine = np.linspace(0, 60, 100)
fig, (a, b) = plt.subplots(1, 2, figsize=(9, 3.6))
a.plot(t, V, "o"); a.plot(fine, V0 * np.exp(-fine / RC))
a.set_xlabel("t (s)"); a.set_ylabel("V (volt)")
b.plot(t, np.log(V), "o"); b.plot(fine, a0 + a1 * fine)
b.set_xlabel("t (s)"); b.set_ylabel("ln V")
plt.tight_layout()
plt.show()
```
```output
V0 = 8.99 V,  RC = 33.0 s
[[fig:py-out-m3-8-3.png]]
```

In Python `np.log` is the **natural** logarithm. The logarithm to the base 10 is `np.log10`.

## 4. Power law: the pendulum

```python
import numpy as np
L = np.array([0.2, 0.4, 0.6, 0.8, 1.0, 1.2])          # m
T = np.array([0.90, 1.27, 1.55, 1.80, 2.01, 2.20])    # s

b, a0 = np.polyfit(np.log(L), np.log(T), 1)
a = np.exp(a0)
print(f"T = {a:.3f} L^{b:.3f}")
print(f"From a = 2π/√g:  g = {(2 * np.pi / a)**2:.2f} m/s²")

residual = T - a * L**b
print("residuals (s):", residual.round(3))
S = (residual**2).sum()
print("R² =", round(1 - S / ((T - T.mean())**2).sum(), 5))
```
```output
T = 2.008 L^0.499
From a = 2π/√g:  g = 9.79 m/s²
residuals (s): [ 0.001 -0.001 -0.006  0.004  0.002  0.   ]
R² = 0.99995
```

## 5. Write your own code

[[sim:pylab t=308]]

## 6. Summary

> **Summary:** A fit needs four sums and two formulas. For a nonlinear law fit a straight line to the logarithms, go back with `np.exp`, plot the curve together with the readings, and look at the residuals.
