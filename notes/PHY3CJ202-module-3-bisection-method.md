---
title: "Root Finding: The Bisection Method"
order: 12
unit: 16
---

Syllabus: Module III, Unit 16. Prescribed reading: S.S. Sastry, section 2.2.

## 1. The problem

A **root** of the equation f(x) = 0 is a value x for which f is zero. Quadratic equations have a formula. Equations such as x³ − x − 1 = 0 or cos x = x are solved numerically.

## 2. The principle

**If f is continuous between a and b, and f(a) and f(b) have opposite signs, there is at least one root between a and b.** A continuous curve cannot go from below the axis to above it without crossing it.

So we need two starting values with

$$
f(a)\,f(b)<0
$$

The first approximation to the root is the middle of the interval:

$$
x=\frac{a+b}2
$$

There are three cases:

- f(x) = 0: x is the root.
- f(a) f(x) < 0: the root lies between a and x. Replace b by x.
- f(a) f(x) > 0: the root lies between x and b. Replace a by x.

Repeat this until the interval is short enough.

[[sim:n3bisect]]

## 3. How many steps?

Every step halves the interval. After n steps its length is $(b-a)/2^n$. If the error must be below ε:

$$
\frac{b-a}{2^n}\le\varepsilon\quad\Rightarrow\quad n\ge\frac{\ln\left[(b-a)/\varepsilon\right]}{\ln2}
$$

For b − a = 1 and ε = 0.001 we get n ≥ 9.97, so **10 steps**. Every three or four steps give one more correct decimal (10 ≈ 2^3.3).

**This number is known before you start**, and it does not depend on f.

## 4. Worked example

Find the real root of f(x) = x³ − x − 1 = 0.

f(1) = −1 and f(2) = 5. The signs differ, so a root lies between 1 and 2.

| n | a | b | x | f(x) | new interval |
|---|---|---|---|---|---|
| 1 | 1 | 2 | 1.5 | 0.875 | 1, 1.5 |
| 2 | 1 | 1.5 | 1.25 | −0.2969 | 1.25, 1.5 |
| 3 | 1.25 | 1.5 | 1.375 | 0.2246 | 1.25, 1.375 |
| 4 | 1.25 | 1.375 | 1.3125 | −0.0515 | 1.3125, 1.375 |
| 5 | 1.3125 | 1.375 | 1.34375 | 0.0826 | 1.3125, 1.34375 |

The root is 1.3247. After 5 steps we have 1.34, and the error is below 0.031.

## 5. Example from physics: a floating ball

A ball of radius R and density s × (density of water) floats with the depth d under water. By Archimedes' principle the weight of the displaced water equals the weight of the ball:

$$
\frac{\pi d^2(3R-d)}3=s\cdot\frac43\pi R^3
$$

With x = d/R this becomes **x³ − 3x² + 4s = 0**, with 0 < x < 2. For s = 0.6 the panel finds x = 1.134. A wooden ball sinks a little more than halfway. For s = 0.5 the root is exactly 1.

## 6. Good and bad sides

| Good | Bad |
|---|---|
| always converges if the signs differ | slow |
| the largest possible error is known | needs two starting values with opposite signs |
| only the sign of f is needed, no derivative | cannot find a root where the curve only touches the axis, such as (x − 1)² = 0 |

**A trap:** f(x) = 1/x changes its sign between −1 and 1, but there is no root. It is not continuous at 0.

```python
def bisection(f, a, b, eps=1e-6):
    if f(a) * f(b) > 0:
        raise ValueError("f(a) and f(b) must have opposite signs")
    steps = 0
    while (b - a) / 2 > eps:
        x = (a + b) / 2
        if f(a) * f(x) <= 0:
            b = x
        else:
            a = x
        steps += 1
    return (a + b) / 2, steps

print(bisection(lambda x: x**3 - x - 1, 1, 2))
print(bisection(lambda x: x**3 - 3*x**2 + 4*0.6, 0, 2))
```
```output
(1.3247175216674805, 19)
(1.1341371536254883, 20)
```

## 7. Summary

> **Summary:** If f(a) f(b) < 0 and f is continuous, a root lies between a and b. Halve the interval and keep the half with the change of sign. After n steps the interval is (b − a)/2ⁿ long. The method is slow but sure.
