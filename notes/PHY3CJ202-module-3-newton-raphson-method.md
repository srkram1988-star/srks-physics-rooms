---
title: "Root Finding: The Newton-Raphson Method"
order: 13
unit: 16
---

Syllabus: Module III, Unit 16. Prescribed reading: S.S. Sastry, section 2.5.

## 1. Derivation

Let x₀ be an approximate root of f(x) = 0 and $x_1=x_0+h$ the exact root, so that f(x₁) = 0. Expand f(x₀ + h) in a Taylor series:

$$
f(x_0)+hf^{\prime}(x_0)+\frac{h^2}{2!}f^{\prime\prime}(x_0)+\cdots=0
$$

If h is small, leave out h² and higher powers:

$$
f(x_0)+hf^{\prime}(x_0)=0\quad\Rightarrow\quad h=-\frac{f(x_0)}{f^{\prime}(x_0)}
$$

A better approximation than x₀ is therefore $x_1=x_0-f(x_0)/f^{\prime}(x_0)$. Repeat this:

$$
\boxed{x_{n+1}=x_n-\frac{f(x_n)}{f^{\prime}(x_n)}}
$$

## 2. Geometrical meaning

$f^{\prime}(x_n)$ is the slope of the tangent at $x_n$. The tangent cuts the x axis at the point where

$$
f^{\prime}(x_n)=\frac{f(x_n)}{x_n-x_{n+1}}
$$

which is the same formula. **The curve is replaced by its tangent**, and the place where the tangent meets the axis is the next guess.

[[sim:n3newtonr]]

## 3. How fast is it?

Let ξ be the exact root and $\varepsilon_n=x_n-\xi$ the error. The Taylor series about ξ gives

$$
\varepsilon_{n+1}\approx\frac{f^{\prime\prime}(\xi)}{2f^{\prime}(\xi)}\,\varepsilon_n^2
$$

The new error is proportional to the **square** of the old one. This is **quadratic convergence**: near the root the number of correct decimals doubles in every step. In bisection it grows only by 0.3.

## 4. Worked example: the square root of 7

*Model paper: find √7 by the Newton-Raphson method, start at 1, 4 iterations.*

Let f(x) = x² − 7 and f′(x) = 2x. Then

$$
x_{n+1}=x_n-\frac{x_n^2-7}{2x_n}=\frac12\left(x_n+\frac7{x_n}\right)
$$

| n | xₙ | xₙ₊₁ |
|---|---|---|
| 0 | 1 | 4 |
| 1 | 4 | 2.875 |
| 2 | 2.875 | 2.654891 |
| 3 | 2.654891 | 2.645767 |

The exact value is 2.645751. Four steps from a poor guess give 5 correct figures.

## 5. Worked example: x³ − 2x − 5 = 0

*Christ College, November 2025.* f(2) = −1 and f(3) = 16, so a root lies near 2. Take x₀ = 2. f′(x) = 3x² − 2.

$$
\begin{aligned}
x_1&=2-\frac{-1}{10}=2.1\\
x_2&=2.1-\frac{0.061}{11.23}=2.094568\\
x_3&=2.094568-\frac{0.000186}{11.1616}=2.094551
\end{aligned}
$$

The root is **2.0946** to four decimals.

## 6. When it fails

- **f′(xₙ) = 0 or very small:** the tangent is horizontal and the next guess is very far away or does not exist.
- **A bad start:** for x³ − 2x + 2 = 0 with x₀ = 0 the guesses jump 0, 1, 0, 1, … for ever. Try it in the panel.
- **Another root:** the method may run to a root that you did not want.
- **f′ is hard to find:** then bisection or a numerical derivative is easier.

> **SRK's tip:** First find an interval by the change of sign, or from a sketch. Then start Newton-Raphson there.

### Bisection and Newton-Raphson

| | Bisection | Newton-Raphson |
|---|---|---|
| starting values | two, with opposite signs | one, near the root |
| derivative | not needed | needed |
| convergence | always, linear (error halves) | quadratic, but not certain |
| steps for √7 to 10⁻⁶ | 20 | 5 |

```python
def newton(f, df, x, eps=1e-6, most=50):
    for n in range(1, most + 1):
        if df(x) == 0:
            raise ZeroDivisionError("horizontal tangent: take another start")
        new = x - f(x) / df(x)
        print(n, new)
        if abs(new - x) < eps:
            return new
        x = new
    raise RuntimeError("no convergence")

print("root:", round(newton(lambda x: x**3 - 2*x - 5, lambda x: 3*x**2 - 2, 2), 6))
```
```output
1 2.1
2 2.094568121104185
3 2.094551481698199
4 2.0945514815423265
root: 2.094551
```

## 7. Write your own code

[[sim:pylab t=313]]

## 8. Summary

> **Summary:** $x_{n+1}=x_n-f(x_n)/f^{\prime}(x_n)$: follow the tangent to the axis. The error is squared in every step. The method needs f′ and a good start, and fails where f′ = 0.
