---
title: "Curve Fitting: The Method of Least Squares"
order: 6
unit: 13
---

Syllabus: Module III, Unit 13. Prescribed reading: S.S. Sastry, sections 4.1 and 4.2.1.

## 1. Fitting is not interpolation

Readings have errors. A polynomial that runs exactly through all points also follows the errors. If theory says that the law is a straight line, we look for the line that passes **as near as possible** to all points, not through each of them.

| Interpolation | Curve fitting |
|---|---|
| passes through every point | passes near the points |
| for exact values from tables | for readings with errors |
| gives values in between | gives the constants of a law |

## 2. The principle of least squares

Let the curve be Y = f(x) and the readings $(x_i,y_i)$, i = 1, 2, …, m. At each $x_i$ the **residual** (error) is

$$
e_i=y_i-f(x_i)
$$

The **principle of least squares**: the best curve is the one for which the **sum of the squares of the residuals** is a minimum,

$$
S=e_1^2+e_2^2+\cdots+e_m^2=\sum_{i=1}^m\left[y_i-f(x_i)\right]^2=\text{minimum}
$$

Why squares? The plain sum is no use, because positive and negative errors cancel. Squares are never negative, large errors count more, and S can be differentiated easily.

## 3. Fitting a straight line

Let $Y=a_0+a_1x$. Then

$$
S=\sum_{i=1}^m\left[y_i-(a_0+a_1x_i)\right]^2
$$

S depends on the two unknowns $a_0$ and $a_1$. For a minimum both partial derivatives must be zero:

$$
\begin{aligned}
\frac{\partial S}{\partial a_0}&=-2\sum\left[y_i-(a_0+a_1x_i)\right]=0\\
\frac{\partial S}{\partial a_1}&=-2\sum x_i\left[y_i-(a_0+a_1x_i)\right]=0
\end{aligned}
$$

Divide by −2 and sort the terms. Note that $\sum a_0=m\,a_0$. We get the **normal equations**:

$$
\begin{aligned}
m\,a_0+a_1\sum x_i&=\sum y_i\\
a_0\sum x_i+a_1\sum x_i^2&=\sum x_iy_i
\end{aligned}
$$

Two linear equations for two unknowns. The solution is

$$
a_1=\frac{m\sum x_iy_i-\sum x_i\sum y_i}{m\sum x_i^2-\left(\sum x_i\right)^2},\qquad a_0=\frac{\sum y_i-a_1\sum x_i}{m}=\bar y-a_1\bar x
$$

The second result says that the best line always passes through the **mean point** $(\bar x,\bar y)$. The second derivatives $2m$ and $2\sum x_i^2$ are positive, so S is really a minimum.

> **SRK's tip:** You need only four sums: Σx, Σy, Σx², Σxy. Make a table with the columns x, y, x², xy.

[[sim:n3fit]]

**What to notice**

- Each red square has the residual as its side. S is the total red area.
- Drag one reading far away. The best line follows it, because large errors count with their square. One wrong reading can spoil a fit.

## 4. Worked example from the examination

*Calicut, November 2025: fit y = ax + b to (1, 2), (2, 3), (3, 5).*

| x | y | x² | xy |
|---|---|---|---|
| 1 | 2 | 1 | 2 |
| 2 | 3 | 4 | 6 |
| 3 | 5 | 9 | 15 |
| **Σ 6** | **10** | **14** | **23** |

$$
a=\frac{3\times23-6\times10}{3\times14-6^2}=\frac{9}{6}=1.5,\qquad b=\frac{10-1.5\times6}{3}=\frac13
$$

The line is y = 1.5x + 0.333.

## 5. How good is the fit?

The **coefficient of determination** compares S with the scatter of the y values about their mean:

$$
R^2=1-\frac{S}{\sum(y_i-\bar y)^2}
$$

R² = 1 means that all points lie on the line, R² near 0 that the line explains nothing. In the example S = 1/6 and the sum below is 14/3, so R² = 0.964.

A large R² alone does not prove a law. Also **plot the residuals**: they should lie above and below zero without a pattern.

## 6. Summary

> **Summary:** The best line makes $S=\sum[y_i-(a_0+a_1x_i)]^2$ a minimum. Setting ∂S/∂a₀ and ∂S/∂a₁ to zero gives the two normal equations, and from these slope and intercept. The line passes through the mean point.
