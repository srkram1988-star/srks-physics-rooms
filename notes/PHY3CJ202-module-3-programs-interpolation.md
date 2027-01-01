---
title: "Programs: Interpolation Using Experimental Data"
order: 5
unit: 12
---

Syllabus: Module III, Unit 12. All programs are in Python 3. Change the numbers and run them again.

## 1. The algorithm

1. Input the lists x and y and the value X.
2. Calculate h = x₁ − x₀ and p = (X − x₀)/h.
3. Make the forward differences. Keep the first number of every column.
4. Start with `result = y₀` and `term = 1`.
5. For k = 1, 2, …, n: `term = term × (p − k + 1)/k`, `result = result + term × Δᵏy₀`.
6. Print the result.

Step 5 uses a small trick. Each factor is made from the one before, so no factorial is needed:

$$
\frac{p(p-1)\cdots(p-k+1)}{k!}=\frac{p(p-1)\cdots(p-k+2)}{(k-1)!}\times\frac{p-k+1}{k}
$$

## 2. Vapour pressure of water

```python
def newton_forward(x, y, X):
    h = x[1] - x[0]
    p = (X - x[0]) / h
    d = list(y)
    result, term = y[0], 1.0
    for k in range(1, len(y)):
        d = [d[i + 1] - d[i] for i in range(len(d) - 1)]   # next column
        term = term * (p - k + 1) / k
        result = result + term * d[0]
        print(f"order {k}: difference {d[0]:8.4f}   result {result:.4f}")
    return result

theta = [20, 30, 40, 50, 60]                     # °C
P = [2.339, 4.247, 7.384, 12.352, 19.946]        # kPa
print("P at 25 °C =", round(newton_forward(theta, P, 25), 3), "kPa")
```
```output
order 1: difference   1.9080   result 3.2930
order 2: difference   1.2290   result 3.1394
order 3: difference   0.6020   result 3.1770
order 4: difference   0.1930   result 3.1695
P at 25 °C = 3.169 kPa
```

## 3. Gas pressure

*Christ College, November 2025: pressures of a gas at volumes 1, 2, 3, 4, 5 litres; estimate the pressure at 1.5 litres.*

```python
def newton_forward(x, y, X):
    h = x[1] - x[0]
    if any(abs((x[i+1] - x[i]) - h) > 1e-9 for i in range(len(x) - 1)):
        raise ValueError("The x values are not equally spaced")
    p, d, result, term = (X - x[0]) / h, list(y), y[0], 1.0
    for k in range(1, len(y)):
        d = [d[i+1] - d[i] for i in range(len(d) - 1)]
        term *= (p - k + 1) / k
        result += term * d[0]
    return result

V = [1, 2, 3, 4, 5]                  # litre
P = [10, 5.2, 3.6, 2.9, 2.4]         # atm
print(f"P(1.5) = {newton_forward(V, P, 1.5):.2f} atm")
```
```output
P(1.5) = 6.99 atm
```

Boyle's law would give 10/1.5 = 6.67 atm. The polynomial gives about 7.0 atm. A curve like 1/V is hard for a polynomial where it is steep. More readings between 1 and 2 litres would help more than a better formula.

## 4. Plot of the data and the curve

```python
import numpy as np
import matplotlib.pyplot as plt

def newton_forward(x, y, X):
    p, d, result, term = (X - x[0]) / (x[1] - x[0]), list(y), y[0], 1.0
    for k in range(1, len(y)):
        d = [d[i+1] - d[i] for i in range(len(d) - 1)]
        term = term * (p - k + 1) / k
        result = result + term * d[0]
    return result

t = [0, 1, 2, 3, 4]                  # s
height = [100, 95, 80, 55, 20]       # m
T = np.linspace(0, 4, 100)
plt.plot(T, newton_forward(t, height, T), label="Newton's formula")
plt.plot(t, height, "o", label="readings")
plt.plot(1.7, newton_forward(t, height, 1.7), "rs", label="t = 1.7 s")
plt.xlabel("t (s)")
plt.ylabel("Height (m)")
plt.legend()
plt.grid(True)
plt.show()
print("Height at 1.7 s:", round(newton_forward(t, height, 1.7), 2), "m")
```
```output
[[fig:py-out-m3-5-3.png]]
Height at 1.7 s: 85.55 m
```

The function works for a whole NumPy array T, because only arithmetic is used.

## 5. Write your own code

[[sim:pylab t=305]]

## 6. Summary

> **Summary:** One loop makes the next column of differences, the next factor and the next partial sum. Check that the x values are equally spaced. Test the program with data from a known polynomial: for y = x² the result must be exact.
