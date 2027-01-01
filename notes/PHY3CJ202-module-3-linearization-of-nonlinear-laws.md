---
title: "Linearization of Nonlinear Laws"
order: 7
unit: 13
---

Syllabus: Module III, Unit 13. Prescribed reading: S.S. Sastry, section 4.2.3.

## 1. The idea

Many laws of physics are not straight lines. Often a **change of variables** turns them into one. Then the formulas for the straight line can be used again.

## 2. The common laws

### Power law y = a x^b

Take logarithms on both sides:

$$
\ln y=\ln a+b\ln x\quad\Rightarrow\quad Y=a_0+a_1X,\qquad Y=\ln y,\ X=\ln x,\ a_0=\ln a,\ a_1=b
$$

Plot **ln y against ln x**. The slope is the exponent b.

### Exponential law y = a e^(bx)

$$
\ln y=\ln a+bx\quad\Rightarrow\quad Y=\ln y,\ X=x,\ a_0=\ln a,\ a_1=b
$$

Plot **ln y against x**. The slope is b.

### Other forms

| Law | Multiply or invert | Y | X | Slope | Intercept |
|---|---|---|---|---|---|
| y = a x^b | ln | ln y | ln x | b | ln a |
| y = a e^(bx) | ln | ln y | x | b | ln a |
| y = a b^x | ln | ln y | x | ln b | ln a |
| y = a + b/x | | y | 1/x | b | a |
| x y^a = b | ln | ln y | ln x | −1/a | (ln b)/a |
| y = x/(a + bx) | 1/y = a/x + b | 1/y | 1/x | a | b |

> **SRK's tip:** At the end go back from the logarithm: **a = e^(a₀)**, not a₀. This step is often forgotten.

[[sim:n3linear]]

**What to notice**

- Only the right choice of axes makes the points straight. That is how we **find out** which law holds.
- The pendulum gives the slope 0.5 on log-log axes: T ∝ √L. The intercept gives g.

## 3. Worked example: discharge of a capacitor

The voltage follows $V=V_0e^{-t/RC}$, so $\ln V=\ln V_0-t/(RC)$.

| t (s) | V (volt) | ln V | t² | t ln V |
|---|---|---|---|---|
| 0 | 9.00 | 2.1972 | 0 | 0 |
| 10 | 6.62 | 1.8901 | 100 | 18.901 |
| 20 | 4.95 | 1.5994 | 400 | 31.988 |
| 30 | 3.58 | 1.2754 | 900 | 38.261 |
| 40 | 2.71 | 0.9969 | 1600 | 39.878 |
| **Σ 100** | | **7.9590** | **3000** | **129.027** |

With m = 5:

$$
a_1=\frac{5(129.027)-100(7.9590)}{5(3000)-100^2}=\frac{-150.77}{5000}=-0.03015\ \text{s}^{-1}
$$

$$
a_0=\frac{7.9590+0.03015\times100}{5}=2.1949
$$

So $RC=1/0.03015=33.2$ s and $V_0=e^{2.1949}=8.98$ V.

## 4. A warning

The logarithm also changes the errors. If all V have the same error ΔV, then ln V has the error ΔV/V, which is **larger for small V**. The line gives all points the same weight, so the small, uncertain readings at the end count too much. Leave out readings that are near the noise, or give each point the weight V².

For the same reason a straight-line fit to ln y is not exactly the same as a least squares fit to y itself.

## 5. Summary

> **Summary:** Logarithms make power laws (ln y against ln x) and exponential laws (ln y against x) straight. Fit the line, read off slope and intercept, and go back with a = e^(a₀).
