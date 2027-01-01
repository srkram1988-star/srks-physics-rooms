---
title: "Direct Solution of the Wave Equation"
order: 3
unit: 16
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.2. This note explains the ideas in my own words.

## 1. The method: separation of variables

The wave equation is a partial differential equation with the variables x and t. Try a product of two functions, each of *one* variable only:

$$
y(x,t)=X(x)\,T(t)
$$

## 2. Derivation

**Step 1.** Put it into ∂²y/∂t² = v² ∂²y/∂x². T does not depend on x, and X does not depend on t:

$$
X\frac{d^2T}{dt^2}=v^2\,T\frac{d^2X}{dx^2}
$$

**Step 2.** Divide by XT:

$$
\frac1T\frac{d^2T}{dt^2}=\frac{v^2}{X}\frac{d^2X}{dx^2}
$$

**Step 3.** The left side depends on t only. The right side depends on x only. x and t can be changed independently. So both sides must be equal to the same constant. Call it −ω².

**Step 4.** Now we have two *ordinary* differential equations:

$$
\frac{d^2X}{dx^2}+\frac{\omega^2}{v^2}X=0,\qquad\frac{d^2T}{dt^2}+\omega^2T=0
$$

**Step 5.** Both are the equation of simple harmonic motion. With k = ω/v:

$$
X(x)=A\cos kx+B\sin kx,\qquad T(t)=C\cos\omega t+D\sin\omega t
$$

**Step 6.** The solution is the product:

$$
\boxed{\ y(x,t)=(A\cos kx+B\sin kx)(C\cos\omega t+D\sin\omega t)\ }\tag{13.2}
$$

It is a sum of four pieces: cos kx cos ωt, cos kx sin ωt, sin kx cos ωt, sin kx sin ωt. Each satisfies the wave equation. The constants A, B, C, D come from the boundary conditions and from the start.

**Why a negative constant?** With +ω² the solutions would be e^(±kx) and e^(±ωt). They do not oscillate, and e^(ωt) grows without limit. They cannot be zero at both ends of a string.

> **SRK's tip:** The key sentence for the exam: "A function of t alone can be equal to a function of x alone for all x and t only if both are constant."

## 3. The wave equation is linear

If y₁ and y₂ are solutions, so is y₁ + y₂. This is the **principle of superposition**. It allows us to add any number of solutions with different k. It also lets two pulses pass through each other and come out unchanged.

[[sim:pulses]]

## 4. The phase constant (Exercise 13.3)

A sin kx + B cos kx can be written as one cosine:

$$
A\sin kx+B\cos kx=C\cos(kx+\alpha)
$$

**Proof.** C cos(kx + α) = C cos α cos kx − C sin α sin kx. Compare: C cos α = B and −C sin α = A. Square and add, then divide:

$$
C=\sqrt{A^2+B^2},\qquad\alpha=\tan^{-1}\!\left(-\frac AB\right)
$$

α is called the **phase constant**.

## Worked examples

### Example A: check a solution

y = 3 sin 2x cos 10t. ∂²y/∂x² = −4y and ∂²y/∂t² = −100y. So ∂²y/∂t² = 25 ∂²y/∂x²: it is a solution with **v = 5** (SI units).

### Example B: not a solution

y = x² − vt. ∂²y/∂x² = 2, but ∂²y/∂t² = 0. It is **not** a solution. But y = (x − vt)² is one.

### Example C: one cosine

3 sin kx + 4 cos kx: C = 5, and α = arctan(−3/4) = **−36.9°**.

> **Summary:** y = X(x)T(t) splits the wave equation into two harmonic equations with the common constant −ω². Result: y = (A cos kx + B sin kx)(C cos ωt + D sin ωt), with ω = kv.
