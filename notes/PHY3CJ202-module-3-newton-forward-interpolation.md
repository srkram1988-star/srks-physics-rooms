---
title: "Newton’s Forward Difference Formula for Interpolation"
order: 4
unit: 11
---

Syllabus: Module III, Unit 11. Prescribed reading: S.S. Sastry, section 3.6.

## 1. What we want

Given are n + 1 values $y_0,y_1,\dots,y_n$ at equally spaced points $x_i=x_0+ih$. We look for the polynomial $y_n(x)$ of degree n that agrees with y at all these points.

## 2. Derivation

Write the polynomial in a form in which the points can be put in one after another:

$$
\begin{aligned}
y_n(x)=a_0&+a_1(x-x_0)+a_2(x-x_0)(x-x_1)+a_3(x-x_0)(x-x_1)(x-x_2)+\cdots\\
&+a_n(x-x_0)(x-x_1)\cdots(x-x_{n-1})
\end{aligned}
$$

Now ask that $y_n(x_i)=y_i$.

**At x = x₀** all terms but the first vanish:

$$
a_0=y_0
$$

**At x = x₁**, with $x_1-x_0=h$:

$$
y_1=a_0+a_1h\quad\Rightarrow\quad a_1=\frac{y_1-y_0}{h}=\frac{\Delta y_0}{h}
$$

**At x = x₂**, with $x_2-x_0=2h$ and $x_2-x_1=h$:

$$
y_2=y_0+2\,\Delta y_0+a_2(2h)(h)\quad\Rightarrow\quad a_2=\frac{y_2-2y_1+y_0}{2h^2}=\frac{\Delta^2y_0}{2!\,h^2}
$$

**At x = x₃** in the same way $a_3=\Delta^3y_0/(3!\,h^3)$, and in general

$$
a_k=\frac{\Delta^ky_0}{k!\,h^k}
$$

Now measure x in steps of h from the beginning of the table:

$$
p=\frac{x-x_0}{h}\quad\Rightarrow\quad x-x_0=ph,\quad x-x_1=(p-1)h,\quad x-x_2=(p-2)h,\ \dots
$$

All powers of h cancel, and we get **Newton's forward difference interpolation formula**:

$$
y_n(x)=y_0+p\,\Delta y_0+\frac{p(p-1)}{2!}\Delta^2y_0+\frac{p(p-1)(p-2)}{3!}\Delta^3y_0+\cdots+\frac{p(p-1)\cdots(p-n+1)}{n!}\Delta^ny_0
$$

### The meaning of the terms

| Term | Meaning |
|---|---|
| y₀ | the value at the beginning of the table |
| p Δy₀ | goes along the **straight line** through the first two points |
| p(p−1)/2! Δ²y₀ | corrects for the **curvature** (third point) |
| next terms | finer corrections from the fourth, fifth, … point |

Every new term leaves the values at the earlier points unchanged, because its factor p(p−1)… is zero there.

[[sim:n3newton]]

> **SRK's tip:** The forward formula is good **near the beginning** of the table. There p is small and the terms decrease quickly. Near the end use Newton's backward formula.

## 3. Worked example: vapour pressure of water

| θ (°C) | P (kPa) | Δ | Δ² | Δ³ | Δ⁴ |
|---|---|---|---|---|---|
| 20 | **2.339** | **1.908** | **1.229** | **0.602** | **0.193** |
| 30 | 4.247 | 3.137 | 1.831 | 0.795 | |
| 40 | 7.384 | 4.968 | 2.626 | | |
| 50 | 12.352 | 7.594 | | | |
| 60 | 19.946 | | | | |

Find P at 25 °C. Here p = (25 − 20)/10 = 0.5.

$$
\begin{aligned}
P&=2.339+0.5(1.908)+\frac{0.5(-0.5)}{2}(1.229)+\frac{0.5(-0.5)(-1.5)}{6}(0.602)+\frac{0.5(-0.5)(-1.5)(-2.5)}{24}(0.193)\\
&=2.339+0.954-0.1536+0.0376-0.0075=3.169\ \text{kPa}
\end{aligned}
$$

Steam tables give 3.169 kPa. The straight line alone would give 3.293 kPa, which is 4 % too much.

## 4. Worked example from the examination

*Calicut, November 2025: (x, y) = (1, 1), (2, 4), (3, 9). Find y at x = 2.5.*

Differences: Δy₀ = 3, Δy₁ = 5, Δ²y₀ = 2. Here h = 1 and p = (2.5 − 1)/1 = 1.5.

$$
y=1+1.5\times3+\frac{1.5\times0.5}{2}\times2=1+4.5+0.75=6.25
$$

The data belong to y = x², and 2.5² = 6.25. With three points a polynomial of degree 2 is found exactly.

## 5. The error

If the true function is f, the error of the formula with differences up to order n is

$$
f(x)-y_n(x)=\frac{p(p-1)(p-2)\cdots(p-n)}{(n+1)!}\,h^{n+1}f^{(n+1)}(\xi)
$$

where ξ is some point in the interval. In practice the first difference that you leave out gives a good estimate:

$$
\text{error}\approx\frac{p(p-1)\cdots(p-n)}{(n+1)!}\,\Delta^{n+1}y_0
$$

**Do not extrapolate far.** In the panel move p below 0 or beyond the last point. The product p(p−1)… grows quickly, and so does the error.

## 6. Summary

> **Summary:** With $p=(x-x_0)/h$, $y=y_0+p\Delta y_0+\frac{p(p-1)}{2!}\Delta^2y_0+\cdots$. Make the difference table, find p, and add the terms until they no longer matter. The formula is for equally spaced x and works best near the beginning of the table.
