---
title: "Numerical Integration: The Trapezoidal Rule"
order: 10
unit: 15
---

Syllabus: Module III, Unit 15. Prescribed reading: S.S. Sastry, section 6.4.1.

## 1. The general formula

We want

$$
I=\int_a^b y\,dx
$$

when y is known at equally spaced points $a=x_0<x_1<\dots<x_n=b$ with $x_n=x_0+nh$. The idea is to replace y by **Newton's forward formula** and to integrate this polynomial. With $x=x_0+ph$, dx = h dp and p goes from 0 to n:

$$
I=h\int_0^n\left[y_0+p\Delta y_0+\frac{p(p-1)}{2}\Delta^2y_0+\frac{p(p-1)(p-2)}{6}\Delta^3y_0+\cdots\right]dp
$$

Integrate term by term:

$$
\int_{x_0}^{x_n}y\,dx=nh\left[y_0+\frac n2\Delta y_0+\frac{n(2n-3)}{12}\Delta^2y_0+\frac{n(n-2)^2}{24}\Delta^3y_0+\cdots\right]
$$

This is the **general formula** (Newton-Cotes). With n = 1 it gives the trapezoidal rule, with n = 2 Simpson's 1/3 rule.

## 2. The trapezoidal rule

Put **n = 1**. Between two points only the first difference exists:

$$
\int_{x_0}^{x_1}y\,dx=h\left[y_0+\tfrac12\Delta y_0\right]=h\left[y_0+\tfrac12(y_1-y_0)\right]=\frac h2(y_0+y_1)
$$

This is the area of a **trapezium** with the parallel sides y₀ and y₁ and the width h. In the same way the next strips give $\frac h2(y_1+y_2)$, …, $\frac h2(y_{n-1}+y_n)$. Add them all:

$$
\int_{x_0}^{x_n}y\,dx=\frac h2\left[y_0+2(y_1+y_2+\cdots+y_{n-1})+y_n\right]
$$

**Geometrically**, the curve is replaced by straight lines between neighbouring points. The first and the last value count once, all others twice, because they belong to two strips.

[[sim:n3area m=trap]]

## 3. The error

Take one strip and use the Taylor series about x₀, with $y^{\prime}$ and $y^{\prime\prime}$ at x₀. The exact area is

$$
\int_{x_0}^{x_1}y\,dx=hy_0+\frac{h^2}2y_0^{\prime}+\frac{h^3}6y_0^{\prime\prime}+\cdots
$$

The area of the trapezium is

$$
\frac h2(y_0+y_1)=hy_0+\frac{h^2}2y_0^{\prime}+\frac{h^3}4y_0^{\prime\prime}+\cdots
$$

The difference is $-\frac{h^3}{12}y_0^{\prime\prime}$. For n strips with nh = b − a:

$$
E=-\frac{(b-a)h^2}{12}\,y^{\prime\prime}(\bar x)
$$

where $y^{\prime\prime}(\bar x)$ is the largest value of y″ if you want the largest possible error.

- The error is proportional to **h²**. Twice as many strips, a quarter of the error.
- If y″ > 0 (curve bends upwards), the rule gives **too much**. If y″ < 0, too little.
- For a straight line y″ = 0 and the rule is exact.

## 4. Worked example from the examination

*Calicut, November 2025: ∫₀¹ eˣ dx with 4 intervals.*

h = 0.25.

| x | 0 | 0.25 | 0.5 | 0.75 | 1 |
|---|---|---|---|---|---|
| eˣ | 1.0000 | 1.2840 | 1.6487 | 2.1170 | 2.7183 |

$$
I=\frac{0.25}2\left[1+2(1.2840+1.6487+2.1170)+2.7183\right]=\frac{0.25}2\times13.8177=1.7272
$$

Exact: e − 1 = 1.7183. The error is 0.0089, that is 0.5 %. The curve bends upwards, so the result is too large.

## 5. Example: work from readings

A spring is stretched and the force is read every 2 cm: F = 0, 1.9, 4.1, 6.0, 8.2, 9.9 N at x = 0, 2, 4, 6, 8, 10 cm.

$$
W=\int F\,dx=\frac{0.02}2\left[0+2(1.9+4.1+6.0+8.2)+9.9\right]=0.01\times50.3=0.503\ \text{J}
$$

The readings are enough. We do not need a formula for the force. That is why numerical integration is so useful in experimental physics.

```python
def trapezoid(y, h):
    return h / 2 * (y[0] + 2 * sum(y[1:-1]) + y[-1])

from math import exp
F = [0, 1.9, 4.1, 6.0, 8.2, 9.9]
print("Work =", trapezoid(F, 0.02), "J")

exact = exp(1) - 1
for n in (1, 2, 4, 8, 16):
    h = 1 / n
    I = trapezoid([exp(i * h) for i in range(n + 1)], h)
    print(f"n = {n:2d}   I = {I:.6f}   error = {I - exact:.6f}")
```
```output
Work = 0.503 J
n =  1   I = 1.859141   error = 0.140859
n =  2   I = 1.753931   error = 0.035649
n =  4   I = 1.727222   error = 0.008940
n =  8   I = 1.720519   error = 0.002237
n = 16   I = 1.718841   error = 0.000559
```

Each line has about a quarter of the error of the line before.

## 6. Summary

> **Summary:** $\int y\,dx\approx\frac h2[y_0+2(y_1+\cdots+y_{n-1})+y_n]$. It comes from the general formula with n = 1 and joins the points by straight lines. The error is $-\frac{(b-a)h^2}{12}y^{\prime\prime}$. It works for any number of strips.
