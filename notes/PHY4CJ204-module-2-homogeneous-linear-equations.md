---
title: "Homogeneous Linear Differential Equations"
date: 2026-12-30
order: 4
unit: 10
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.2.1. This note explains the ideas in my own words.

Before we solve the oscillator, we learn one method that solves **all** equations of this unit and the next.

## 1. What the words mean

A linear differential equation of order n with constant coefficients has the form

$$
a_n\frac{d^nx}{dt^n}+\cdots+a_2\frac{d^2x}{dt^2}+a_1\frac{dx}{dt}+a_0x=f(t)
$$

- **Order:** the highest derivative in it.
- **Linear:** x and its derivatives appear only to the first power. There is no x² and no sin x. The variable t may have any power: dx/dt = 3t² is linear, dx/dt = 3x² is not.
- **Homogeneous:** f(t) = 0. If f(t) is not zero, the equation is **inhomogeneous**.

The oscillator needs only the second order: aẍ + bẋ + cx = 0.

## 2. The trial solution

We need a function that stays the same, apart from a factor, when we differentiate it. Only the exponential does this. So try x = e^(pt). Then dx/dt = pe^(pt) and d²x/dt² = p²e^(pt). Put these in and divide by e^(pt), which is never zero:

$$
a\,p^2+b\,p+c=0
$$

This is the **auxiliary equation**. A differential equation has become a quadratic equation:

$$
p_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
$$

## 3. Rule 1 and Rule 2 of the book

**Rule 1.** If x₁(t) and x₂(t) are solutions of a linear homogeneous equation, then x₁ + x₂ is also a solution.

**Rule 2.** If x(t) is a solution, then Cx(t) is also a solution, for any constant C.

**Proof (Exercise 11.4).** The derivative of a sum is the sum of the derivatives. So

$$
\begin{aligned}
&a(\ddot x_1+\ddot x_2)+b(\dot x_1+\dot x_2)+c(x_1+x_2)\\
&=(a\ddot x_1+b\dot x_1+cx_1)+(a\ddot x_2+b\dot x_2+cx_2)\\
&=0+0=0
\end{aligned}
$$

For Rule 2, a constant can be taken out of every derivative: aCẍ + bCẋ + cCx = C(aẍ + bẋ + cx) = 0. ∎

Together they give the general solution of the second-order equation:

$$
\displaystyle x=C_1e^{p_1t}+C_2e^{p_2t}
$$

It has exactly **two** free constants. The values of p come from the *system* (masses, spring constants). The values of C come from the *start* (position and velocity). An equation of third order has three values of p and three constants.

## 4. Derivation for the oscillator: mẍ + kx = 0

Put x = e^(pt), so ẍ = p²e^(pt):

$$
\displaystyle mp^2e^{pt}+ke^{pt}=0
$$

Divide by e^(pt). This leaves the auxiliary equation mp² + k = 0, so

$$
p=\pm\sqrt{-\frac km}=\pm i\sqrt{\frac km}=\pm i\omega
$$

The two solutions are e^(+iωt) and e^(−iωt). By Rules 1 and 2 the general solution is

$$
x=C_1e^{+i\omega t}+C_2e^{-i\omega t}\tag{11.8}
$$

Now use Euler's formula, e^(±iθ) = cos θ ± i sin θ:

$$
\begin{aligned}
x&=C_1(\cos\omega t+i\sin\omega t)+C_2(\cos\omega t-i\sin\omega t)\\
&=(C_1+C_2)\cos\omega t+i(C_1-C_2)\sin\omega t
\end{aligned}
$$

**Do not throw away the second term because of the i.** C₁ and C₂ may be complex numbers. For a real motion C₂ is the complex conjugate of C₁. Then C₁ + C₂ is real, and i(C₁ − C₂) is real too.

## 5. Three cases

| b² − 4ac | roots | general solution |
|---|---|---|
| positive | two real roots p₁, p₂ | C₁e^(p₁t) + C₂e^(p₂t) |
| zero | one double root p | (C₁ + C₂t)e^(pt) |
| negative | complex pair s ± iω | e^(st)(C₁ cos ωt + C₂ sin ωt) |

**The complex pair.** Use Euler's formula

$$
e^{\pm i\omega t}=\cos\omega t\pm i\sin\omega t
$$

The panel shows why two complex solutions give a real motion. e^(iωt) is an arrow that turns to the left, e^(−iωt) one that turns to the right. When they are added, the imaginary parts cancel. The point moves to and fro on the real axis.

[[sim:hmarrows]]

> **SRK's tip:** Read the roots like a doctor reads a report. The **real part** of p tells whether the motion dies (negative) or grows (positive). The **imaginary part** is the angular frequency. No imaginary part means no oscillation.

## 6. Why the double root needs te^(pt)

If p₁ = p₂ = p, then C₁e^(pt) + C₂e^(pt) = (C₁ + C₂)e^(pt) has really only *one* constant. We need a second solution. The book gives

$$
x=C_1e^{pt}+C_2\,t\,e^{pt}\tag{11.9}
$$

**Check by substitution.** For x = te^(pt):

$$
\dot x=(1+pt)e^{pt},\qquad\ddot x=(2p+p^2t)e^{pt}
$$

Put this into aẍ + bẋ + cx and collect the terms with t and without t:

$$
e^{pt}\left[(ap^2+bp+c)\,t+(2ap+b)\right]
$$

The first bracket is zero, because p is a root. The second is zero, because a double root is p = −b/2a. So te^(pt) is a solution. ∎

## 7. Worked examples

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

## 8. Summary

> **Summary:** Put x = e^(pt) in ax″ + bx′ + cx = 0. The auxiliary equation ap² + bp + c = 0 gives p. Two real roots give two exponentials, a double root gives (C₁ + C₂t)e^(pt), and a complex pair gives an oscillation times e^(st). Two constants are fixed by x(0) and v(0).
