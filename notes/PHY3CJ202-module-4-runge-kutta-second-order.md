---
title: "The Second Order Runge-Kutta Method"
order: 3
unit: 17
---

Syllabus: Module IV, Unit 17. Prescribed reading: S.S. Sastry, section 8.5.

## 1. The idea

Euler's method uses only the slope at the beginning. A better value is the **mean** of the slope at the beginning and the slope at the end of the step. But the slope at the end needs y there, which we do not know yet. So we first **estimate** it with Euler's method.

$$
\boxed{\begin{aligned}
k_1&=h\,f(x_n,y_n)\\
k_2&=h\,f(x_n+h,\;y_n+k_1)\\
y_{n+1}&=y_n+\tfrac12(k_1+k_2)
\end{aligned}}
$$

k₁ is the change of y with the slope at the beginning, k₂ the change with the slope at the estimated end.

[[sim:n4step m=rk2]]

## 2. Derivation

Look for a formula of the form

$$
y_1=y_0+W_1k_1+W_2k_2,\qquad k_1=hf(x_0,y_0),\quad k_2=hf(x_0+\alpha h,\;y_0+\beta k_1)
$$

with four constants $W_1,W_2,\alpha,\beta$. Choose them so that the formula agrees with the Taylor series as far as possible.

**Step 1. The exact solution.** With $y^{\prime}=f$ and the chain rule $y^{\prime\prime}=\dfrac{\partial f}{\partial x}+f\dfrac{\partial f}{\partial y}$:

$$
y_1=y_0+hf_0+\frac{h^2}2\left(\frac{\partial f}{\partial x}+f_0\frac{\partial f}{\partial y}\right)+O(h^3)
$$

**Step 2. Expand k₂** as a function of two variables:

$$
k_2=h\left[f_0+\alpha h\frac{\partial f}{\partial x}+\beta hf_0\frac{\partial f}{\partial y}+O(h^2)\right]
$$

**Step 3. Put it into the formula:**

$$
y_1=y_0+(W_1+W_2)hf_0+W_2h^2\left(\alpha\frac{\partial f}{\partial x}+\beta f_0\frac{\partial f}{\partial y}\right)+O(h^3)
$$

**Step 4. Compare the coefficients:**

$$
W_1+W_2=1,\qquad W_2\alpha=\tfrac12,\qquad W_2\beta=\tfrac12
$$

There are three equations for four unknowns, so there are many second order formulas. The usual choice is $W_2=\tfrac12$. Then $W_1=\tfrac12$ and $\alpha=\beta=1$, which is the formula in the box. (With $W_2=1$ you get the **midpoint** form, $y_1=y_0+hf(x_0+\frac h2,\,y_0+\frac{k_1}2)$.)

## 3. Why it is more accurate than Euler's method

The formula agrees with the Taylor series **up to the term with h²**.

| | Euler | Runge-Kutta, second order |
|---|---|---|
| slopes in one step | 1 | 2 |
| agrees with Taylor up to | h | h² |
| local error | ∝ h² | ∝ h³ |
| global error | ∝ h | ∝ h² |
| half the step | error/2 | error/4 |

It does not need the derivatives of f, and it starts by itself from one initial value.

If f depends only on x, then $y_1=y_0+\frac h2[f(x_0)+f(x_1)]$. That is the **trapezoidal rule**.

## 4. Worked example

dy/dx = −2y, y(0) = 1, h = 0.1. Find y(0.2).

**First step:**

- k₁ = 0.1 × (−2 × 1) = −0.2
- k₂ = 0.1 × (−2 × (1 − 0.2)) = −0.16
- y₁ = 1 + ½(−0.2 − 0.16) = 0.82

**Second step:**

- k₁ = 0.1 × (−2 × 0.82) = −0.164
- k₂ = 0.1 × (−2 × (0.82 − 0.164)) = −0.1312
- y₂ = 0.82 + ½(−0.164 − 0.1312) = **0.6724**

Exact: 0.6703. Euler gave 0.64. The error fell from 4.5 % to 0.3 %.

```python
from math import exp

def euler(f, x, y, h, n):
    for i in range(n):
        y, x = y + h * f(x, y), x + h
    return y

def rk2(f, x, y, h, n):
    for i in range(n):
        k1 = h * f(x, y)
        k2 = h * f(x + h, y + k1)
        y = y + (k1 + k2) / 2
        x = x + h
    return y

f = lambda x, y: -2 * y
print("steps     Euler error    RK2 error")
for n in (5, 10, 20, 40, 80):
    print(f"{n:5d}   {euler(f, 0, 1, 1/n, n) - exp(-2):12.6f} {rk2(f, 0, 1, 1/n, n) - exp(-2):12.6f}")
```
```output
steps     Euler error    RK2 error
    5      -0.057575     0.010058
   10      -0.027961     0.002113
   20      -0.013759     0.000487
   40      -0.006823     0.000117
   80      -0.003397     0.000029
```

In each line the first error is about half, the second about a quarter of the one above.

## 5. Write your own code

[[sim:pylab t=403]]

## 6. Summary

> **Summary:** $k_1=hf(x_n,y_n)$, $k_2=hf(x_n+h,y_n+k_1)$, $y_{n+1}=y_n+\frac12(k_1+k_2)$. The constants follow from a comparison with the Taylor series up to h². The global error is ∝ h², against h for Euler's method.
