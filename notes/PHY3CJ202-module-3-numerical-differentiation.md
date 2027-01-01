---
title: "Numerical Differentiation"
order: 9
unit: 15
---

Syllabus: Module III, Unit 15. Prescribed reading: the part of S.S. Sastry, chapter 6, listed in the syllabus.

## 1. The problem

We know a function only at separate points, for example the position of a car every second. We want its derivative. The definition

$$
f^{\prime}(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}
$$

cannot be used as it stands, because a computer cannot go to the limit. We take a **finite h**. That is why the method is called finite difference differentiation.

## 2. First derivative

Start from the Taylor series

$$
\begin{aligned}
f(x+h)&=f(x)+hf^{\prime}(x)+\frac{h^2}{2!}f^{\prime\prime}(x)+\frac{h^3}{3!}f^{\prime\prime\prime}(x)+\cdots\qquad(1)\\
f(x-h)&=f(x)-hf^{\prime}(x)+\frac{h^2}{2!}f^{\prime\prime}(x)-\frac{h^3}{3!}f^{\prime\prime\prime}(x)+\cdots\qquad(2)
\end{aligned}
$$

### Forward difference

Solve (1) for f′:

$$
f^{\prime}(x)=\frac{f(x+h)-f(x)}{h}-\frac h2f^{\prime\prime}(x)-\cdots
$$

The error is proportional to **h**: the formula is of first order, O(h).

### Backward difference

From (2):

$$
f^{\prime}(x)=\frac{f(x)-f(x-h)}{h}+\frac h2f^{\prime\prime}(x)-\cdots
$$

Also first order.

### Central difference

Subtract (2) from (1). The terms with f and f″ cancel:

$$
f(x+h)-f(x-h)=2hf^{\prime}(x)+\frac{h^3}{3}f^{\prime\prime\prime}(x)+\cdots
$$

$$
f^{\prime}(x)=\frac{f(x+h)-f(x-h)}{2h}-\frac{h^2}{6}f^{\prime\prime\prime}(x)-\cdots
$$

The error is proportional to **h²**. The formula is of second order and much better, at the same cost.

## 3. Second derivative

Add (1) and (2). Now f′ and f‴ cancel:

$$
f^{\prime\prime}(x)=\frac{f(x+h)-2f(x)+f(x-h)}{h^2}-\frac{h^2}{12}f^{(4)}(x)-\cdots
$$

The error is O(h²).

> **SRK's tip:** Subtract the two Taylor series for the first derivative, add them for the second.

## 4. How small should h be?

[[sim:n3diff]]

Make h smaller and smaller. At first the error falls, then it **rises** again:

- For large h the **truncation error** rules. It falls like h (forward) or h² (central).
- For very small h the **rounding error** rules. f(x + h) and f(x) agree in almost all of their 16 digits, and their difference keeps only a few. The error is about 10⁻¹⁶/h.

The best step is about 10⁻⁸ for the forward formula and about 10⁻⁵ for the central formula. So “as small as possible” is wrong.

With **experimental data** this is even more important. If each reading has the error ε, the error of the derivative is up to 2ε/h. Differentiation makes errors larger. Integration smooths them.

## 5. Derivatives from a difference table

Newton's formula with $x=x_0+ph$ is a polynomial in p, and $\dfrac{dy}{dx}=\dfrac1h\dfrac{dy}{dp}$. Differentiate it term by term:

$$
\frac{dy}{dx}=\frac1h\left[\Delta y_0+\frac{2p-1}{2}\Delta^2y_0+\frac{3p^2-6p+2}{6}\Delta^3y_0+\cdots\right]
$$

At the first point of the table p = 0:

$$
\left[\frac{dy}{dx}\right]_{x_0}=\frac1h\left[\Delta y_0-\frac12\Delta^2y_0+\frac13\Delta^3y_0-\frac14\Delta^4y_0+\cdots\right]
$$

$$
\left[\frac{d^2y}{dx^2}\right]_{x_0}=\frac1{h^2}\left[\Delta^2y_0-\Delta^3y_0+\frac{11}{12}\Delta^4y_0-\cdots\right]
$$

## 6. Worked example: a car

| t (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| x (m) | 0 | 1.5 | 6.0 | 13.5 | 24.0 |

**Velocity at t = 2 s**

- forward: (13.5 − 6.0)/1 = 7.5 m/s
- backward: (6.0 − 1.5)/1 = 4.5 m/s
- central: (13.5 − 1.5)/2 = **6.0 m/s**

**Acceleration at t = 2 s:** (13.5 − 2 × 6.0 + 1.5)/1² = **3.0 m/s²**

The data are x = 1.5t², so the exact values are 6.0 m/s and 3.0 m/s². Central formulas are exact for a quadratic function.

**From the table at t = 0:** Δx₀ = 1.5, Δ²x₀ = 3.0, higher differences 0. So v = 1.5 − 1.5 = 0. The car starts from rest.

```python
import numpy as np
t = np.array([0, 1, 2, 3, 4.0])
x = np.array([0, 1.5, 6.0, 13.5, 24.0])
h = t[1] - t[0]

v = np.zeros(len(x))
v[1:-1] = (x[2:] - x[:-2]) / (2 * h)       # central inside
v[0]  = (x[1] - x[0]) / h                  # forward at the first point
v[-1] = (x[-1] - x[-2]) / h                # backward at the last point
a = (x[2:] - 2 * x[1:-1] + x[:-2]) / h**2
print("v =", v, "m/s")
print("a =", a, "m/s² at t =", t[1:-1])
```
```output
v = [ 1.5  3.   6.   9.  10.5] m/s
a = [3. 3. 3.] m/s² at t = [1. 2. 3.]
```

The first and the last velocity are only of first order. Compare them with 0 and 12 m/s.

## 7. Write your own code

[[sim:pylab t=309]]

## 8. Summary

> **Summary:** Forward and backward differences have errors of order h, the central difference $\frac{f(x+h)-f(x-h)}{2h}$ of order h². The second derivative is $\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$. Too large an h gives truncation error, too small an h rounding error.
