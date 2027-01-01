---
title: "Numerical Integration: Simpson’s 1/3 Rule"
order: 11
unit: 15
---

Syllabus: Module III, Unit 15. Prescribed reading: S.S. Sastry, section 6.4.2.

## 1. Derivation from the general formula

In the last note we found

$$
\int_{x_0}^{x_n}y\,dx=nh\left[y_0+\frac n2\Delta y_0+\frac{n(2n-3)}{12}\Delta^2y_0+\cdots\right]
$$

Put **n = 2**. Three points have differences only up to the second order:

$$
\int_{x_0}^{x_2}y\,dx=2h\left[y_0+\Delta y_0+\frac16\Delta^2y_0\right]
$$

With $\Delta y_0=y_1-y_0$ and $\Delta^2y_0=y_2-2y_1+y_0$:

$$
\int_{x_0}^{x_2}y\,dx=2h\left[y_0+(y_1-y_0)+\frac16(y_2-2y_1+y_0)\right]=2h\cdot\frac{y_0+4y_1+y_2}{6}
$$

$$
\boxed{\int_{x_0}^{x_2}y\,dx=\frac h3\left(y_0+4y_1+y_2\right)}
$$

The factor 1/3 gives the rule its name. The next pairs of strips give $\frac h3(y_2+4y_3+y_4)$, and so on. Add them:

$$
\int_{x_0}^{x_n}y\,dx=\frac h3\left[y_0+4(y_1+y_3+\cdots+y_{n-1})+2(y_2+y_4+\cdots+y_{n-2})+y_n\right]
$$

> **SRK's tip:** First + last + 4 × (odd ones) + 2 × (even ones), times h/3.

## 2. Geometry, and why n must be even

Simpson's rule replaces the curve by **parabolas**. A parabola needs three points, so it covers **two strips**. Therefore the number of strips n must be **even** (the number of points odd). With an odd n one strip is left over and cannot be covered by a parabola.

If you have an odd number of strips, use the trapezoidal rule for one of them and Simpson's rule for the rest.

[[sim:n3area m=simp]]

**What to notice**

- For eˣ with only 4 strips the parabolas cannot be told from the curve.
- For x⁴ from 0 to 4 with unit step (CSIR-NET June 2026) the trapezoidal rule gives 226.0 and Simpson's rule 205.3. The exact value is 204.8.

## 3. The error

$$
E=-\frac{(b-a)h^4}{180}\,y^{(4)}(\bar x)
$$

- The error is proportional to **h⁴**. Twice as many strips, 1/16 of the error.
- The fourth derivative of any polynomial of degree 3 is zero. So Simpson's rule is **exact for polynomials up to the third degree**, although it uses only parabolas.

### Trapezoidal and Simpson's rule compared

| | Trapezoidal | Simpson's 1/3 |
|---|---|---|
| curve between the points | straight line | parabola |
| comes from | n = 1 | n = 2 |
| number of strips | any | even |
| error | ∝ h² y″ | ∝ h⁴ y⁗ |
| exact for | degree 1 | degree 3 |
| ∫₀¹ eˣ dx, 4 strips | 1.72722 (0.5 %) | 1.71832 (0.002 %) |
| best for | rough data, odd n | smooth curves |

## 4. Worked example: mean temperature

*Christ College, minor paper, November 2025: the temperature was read every 5 minutes as 25, 40, 60, 75 and 90 °C. Find the average over 20 minutes.*

The mean value of T(t) is $\bar T=\frac1{20}\int_0^{20}T\,dt$. With h = 5 min and n = 4:

$$
\int_0^{20}T\,dt=\frac53\left[25+4(40+75)+2(60)+90\right]=\frac53\times695=1158.3\ \text{°C min}
$$

$$
\bar T=\frac{1158.3}{20}=57.9\ \text{°C}
$$

## 5. Programs

**Readings in a list**

```python
def simpson(y, h):
    n = len(y) - 1                     # number of strips
    if n % 2:
        raise ValueError("The number of strips must be even")
    return h / 3 * (y[0] + 4 * sum(y[1:-1:2]) + 2 * sum(y[2:-1:2]) + y[-1])

T = [25, 40, 60, 75, 90]
area = simpson(T, 5)
print("Integral:", round(area, 2), "°C min")
print("Mean temperature:", round(area / 20, 2), "°C")
```
```output
Integral: 1158.33 °C min
Mean temperature: 57.92 °C
```

**A known function**

```python
import numpy as np

def simpson(f, a, b, n):
    x, h = np.linspace(a, b, n + 1, retstep=True)
    y = f(x)
    return h / 3 * (y[0] + 4 * y[1:-1:2].sum() + 2 * y[2:-1:2].sum() + y[-1])

def trapezoid(f, a, b, n):
    x, h = np.linspace(a, b, n + 1, retstep=True)
    y = f(x)
    return h * (y.sum() - (y[0] + y[-1]) / 2)

exact = np.e - 1
print(" n   trapezoidal error   Simpson error")
for n in (2, 4, 8, 16):
    print(f"{n:2d}   {trapezoid(np.exp, 0, 1, n) - exact:15.2e}   {simpson(np.exp, 0, 1, n) - exact:13.2e}")
```
```output
 n   trapezoidal error   Simpson error
 2          3.56e-02        5.79e-04
 4          8.94e-03        3.70e-05
 8          2.24e-03        2.33e-06
16          5.59e-04        1.46e-07
```

`y[1:-1:2]` picks y₁, y₃, y₅, … and `y[2:-1:2]` picks y₂, y₄, …

## 6. Write your own code

[[sim:pylab t=311]]

## 7. Summary

> **Summary:** $\int y\,dx\approx\frac h3[y_0+4(\text{odd})+2(\text{even})+y_n]$, with an even number of strips. It comes from the general formula with n = 2, uses parabolas, has an error ∝ h⁴ and is exact up to the third degree.
