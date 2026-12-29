---
title: "Homogeneous Linear Differential Equations"
date: 2026-12-29
order: 3
unit: 10
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.2.1. This note explains the ideas in my own words.

Before we solve the oscillator, we learn one method that solves **all** equations of this unit and the next.

## 1. What the words mean

$$
a\frac{d^2x}{dt^2}+b\frac{dx}{dt}+c\,x=0
$$

- **Second order:** the highest derivative is the second.
- **Linear:** x and its derivatives appear only to the first power. There is no x² and no sin x.
- **Homogeneous:** every term contains x or a derivative of x. The right side is zero. There is no outside force.
- **Constant coefficients:** a, b, c do not change with time.

## 2. The trial solution

We need a function that stays the same, apart from a factor, when we differentiate it. Only the exponential does this. So try x = e^(pt). Then dx/dt = pe^(pt) and d²x/dt² = p²e^(pt). Put these in and divide by e^(pt), which is never zero:

$$
a\,p^2+b\,p+c=0
$$

This is the **auxiliary equation**. A differential equation has become a quadratic equation:

$$
p_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
$$

## 3. Two rules

**Rule 1 (superposition).** If x₁ and x₂ are solutions, then C₁x₁ + C₂x₂ is also a solution, for any constants C₁, C₂. This works *because* the equation is linear and homogeneous.

**Rule 2.** An equation of second order has a general solution with exactly **two** free constants, multiplying two independent solutions.

The physics agrees with Rule 2. To know a motion you must be told two things: where the body starts and how fast.

## 4. Three cases

| b² − 4ac | roots | general solution |
|---|---|---|
| positive | two real roots p₁, p₂ | C₁e^(p₁t) + C₂e^(p₂t) |
| zero | one double root p | (C₁ + C₂t)e^(pt) |
| negative | complex pair s ± iω | e^(st)(C₁ cos ωt + C₂ sin ωt) |

**The double root.** The method gives only one solution, e^(pt), but we need two. The second is te^(pt). Check: for x = te^(pt), dx/dt = (1 + pt)e^(pt) and d²x/dt² = (2p + p²t)e^(pt). The equation gives

$$
(ap^2+bp+c)\,t+(2ap+b)=0
$$

Both brackets are zero, the second because a double root is p = −b/2a.

**The complex pair.** Use Euler's formula

$$
e^{\pm i\omega t}=\cos\omega t\pm i\sin\omega t
$$

The panel shows why two complex solutions give a real motion. e^(iωt) is an arrow that turns to the left, e^(−iωt) one that turns to the right. When they are added, the imaginary parts cancel. The point moves to and fro on the real axis.

[[sim:hmarrows]]

> **SRK's tip:** Read the roots like a doctor reads a report. The **real part** of p tells whether the motion dies (negative) or grows (positive). The **imaginary part** is the angular frequency. No imaginary part means no oscillation.

## 5. Worked examples

### Example A (after Worked Example 11.1)

Solve x″ − 4x = 0 with x(0) = 0 and v(0) = 3.

p² − 4 = 0 gives p = ±2, so x = C₁e^(2t) + C₂e^(−2t). From x(0) = 0, C₂ = −C₁. From v(0) = 2C₁ − 2C₂ = 4C₁ = 3, C₁ = ¾.

$$
x=\tfrac34\left(e^{2t}-e^{-2t}\right)=\tfrac32\sinh 2t
$$

The plus sign is missing in front of 4x, so the force pushes *away* from the centre. The motion runs away. This is a ball on the top of a hill.

### Example B

x″ + 2x′ + 10x = 0. Then p = −1 ± √(1 − 10) = −1 ± 3i, so x = e^(−t)(C₁ cos 3t + C₂ sin 3t): an oscillation that dies.

### Example C

x″ + 6x′ + 9x = 0 with x(0) = 2, v(0) = 0. Double root p = −3. x = (2 + C₂t)e^(−3t), and v(0) = C₂ − 6 = 0. So x = **2(1 + 3t)e^(−3t)**.

## 6. Summary

> **Summary:** Put x = e^(pt) in ax″ + bx′ + cx = 0. The auxiliary equation ap² + bp + c = 0 gives p. Two real roots give two exponentials, a double root gives (C₁ + C₂t)e^(pt), and a complex pair gives an oscillation times e^(st). Two constants are fixed by x(0) and v(0).
