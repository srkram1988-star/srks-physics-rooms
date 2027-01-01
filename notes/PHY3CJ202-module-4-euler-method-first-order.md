---
title: "First Order Differential Equations: Euler’s Method"
order: 2
unit: 17
---

Syllabus: Module IV, Unit 17. Prescribed reading: S.S. Sastry, section 8.4.

## 1. The problem

Many laws give the **rate of change** of a quantity:

$$
\frac{dy}{dx}=f(x,y),\qquad y(x_0)=y_0
$$

This is an **initial value problem**. We know where we start and how steep the way is at each place. We look for y at the points $x_n=x_0+nh$.

Examples: radioactive decay dN/dt = −λN, cooling dT/dt = −k(T − Tₐ), a falling body with air resistance dv/dt = g − kv.

## 2. Derivation

Integrate the equation over one step:

$$
y_1=y_0+\int_{x_0}^{x_1}f(x,y)\,dx
$$

The integral cannot be done, because y is not known in the interval. Euler's idea: within the small step take f as **constant**, with its value at the beginning:

$$
\int_{x_0}^{x_1}f(x,y)\,dx\approx h\,f(x_0,y_0)\quad\Rightarrow\quad y_1=y_0+h\,f(x_0,y_0)
$$

Go on from the new point in the same way:

$$
\boxed{y_{n+1}=y_n+h\,f(x_n,y_n)}
$$

**In words:** new value = old value + step × slope at the old point.

**Geometrically** we walk along the tangent for a length h in x, look at the new slope, and walk on. The curve is replaced by a chain of short straight lines.

[[sim:n4step m=euler]]

## 3. The error

The Taylor series of the exact solution is

$$
y(x_n+h)=y_n+hy_n^{\prime}+\frac{h^2}2y^{\prime\prime}+\cdots
$$

Euler's method keeps the first two terms.

- **Local error** (in one step): $\frac{h^2}2y^{\prime\prime}$, proportional to **h²**.
- **Global error** (at the end): there are (b − a)/h steps, so the errors add up to something proportional to **h**.

Euler's method is a **first order** method. Half the step gives half the error, and twice the work.

### Limitations

1. It is not accurate: the slope at the beginning is used for the whole step.
2. A good result needs a very small step, so many steps, much time, and rounding errors that add up.
3. With a large step it can become **unstable**. For dy/dx = −2y each step multiplies y by (1 − 2h). If h > 1 this factor is below −1, and the result swings with growing size, although the true solution dies away.

> **SRK's tip:** “Two limitations of Euler's method” was asked in November 2025. Points 1 and 2, or 1 and 3, with the formula for the error, are the answer.

## 4. Worked examples from the examination

*Calicut, November 2025: dy/dx = −2y, y(0) = 1, h = 0.1. Find y at x = 0.2.*

$$
\begin{aligned}
y_1&=1+0.1\times(-2\times1)=0.8\\
y_2&=0.8+0.1\times(-2\times0.8)=0.64
\end{aligned}
$$

Exact: $e^{-0.4}=0.6703$. The error is −4.5 %.

*Model paper: dy/dx = 3x² + 1, y(1) = 2. Find y(2) with h = 0.25.*

| n | xₙ | yₙ | f = 3xₙ² + 1 | yₙ₊₁ = yₙ + 0.25 f |
|---|---|---|---|---|
| 0 | 1.00 | 2 | 4 | 3 |
| 1 | 1.25 | 3 | 5.6875 | 4.421875 |
| 2 | 1.50 | 4.421875 | 7.75 | 6.359375 |
| 3 | 1.75 | 6.359375 | 10.1875 | 8.906250 |

y(2) ≈ 8.906. The exact solution is y = x³ + x, so y(2) = 10. The slope increases all the time, and the method always uses the smaller, older slope. That is why the result is too small.

```python
def euler(f, x, y, h, n):
    for i in range(n):
        y = y + h * f(x, y)
        x = x + h
        print(f"x = {x:.2f}   y = {y:.6f}")
    return y

euler(lambda x, y: -2 * y, 0, 1, 0.1, 2)
print()
euler(lambda x, y: 3 * x**2 + 1, 1, 2, 0.25, 4)
```
```output
x = 0.10   y = 0.800000
x = 0.20   y = 0.640000

x = 1.25   y = 3.000000
x = 1.50   y = 4.421875
x = 1.75   y = 6.359375
x = 2.00   y = 8.906250
8.90625
```

In the program y must be changed **before** x, because f needs the old x.

## 5. Summary

> **Summary:** $y_{n+1}=y_n+hf(x_n,y_n)$. The slope at the beginning of the step is used for the whole step. The local error is ∝ h², the global error ∝ h. The method is simple, but needs small steps.
