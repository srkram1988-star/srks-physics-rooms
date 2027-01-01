---
title: "A Wave in a Stretched String: the Wave Equation"
order: 2
unit: 15
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.1. This note explains the ideas in my own words.

## 1. The string

A string has the mass ρ per unit length and is under the tension F. We leave out gravity.

**Ideal string:** it is perfectly flexible, so the tension is everywhere the same and always along the string.

**Small displacement:** y is much smaller than the length, and the slope ∂y/∂x is small.

## 2. Derivation

**Step 1. One element.** Take the piece from x to x + dx. Its mass is dm = ρ dx. At the left end the tension pulls left and down at the angle θ. At the right end it pulls right and up at the angle φ.

**Step 2. Horizontal.** The element does not move sideways. The horizontal parts cancel.

**Step 3. Vertical.** Newton's second law:

$$
\rho\,dx\,\frac{\partial^2y}{\partial t^2}=F\sin\phi-F\sin\theta=F(\sin\phi-\sin\theta)
$$

**Step 4. Small angles.** The sine is nearly the tangent, and the tangent is the slope:

$$
\sin\theta\approx\tan\theta=\frac{\partial y(x,t)}{\partial x},\qquad
\sin\phi\approx\tan\phi=\frac{\partial y(x+dx,t)}{\partial x}
$$

**Step 5.** Put them in:

$$
\rho\,dx\frac{\partial^2y}{\partial t^2}=F\left[\frac{\partial y(x+dx,t)}{\partial x}-\frac{\partial y(x,t)}{\partial x}\right]
$$

**Step 6.** Divide by dx and let dx → 0. The bracket divided by dx is the derivative of the slope:

$$
\rho\frac{\partial^2y}{\partial t^2}=F\frac{\partial}{\partial x}\left(\frac{\partial y}{\partial x}\right)
\quad\Rightarrow\quad\frac{\partial^2y}{\partial x^2}=\frac{\rho}{F}\frac{\partial^2y}{\partial t^2}
$$

**Step 7.** This has the form of the **wave equation**

$$
\boxed{\ \frac{\partial^2y}{\partial x^2}=\frac1{v^2}\frac{\partial^2y}{\partial t^2}\ }\tag{13.1}
$$

with the speed

$$
v=\sqrt{\frac F\rho}
$$

[[sim:mwelement]]

Why *partial* derivatives? Because y depends on x and on t. ∂²y/∂t² is the acceleration of one fixed point x. ∂²y/∂x² is the curvature of the string at one fixed time.

## 3. Physical meaning

- **The force follows the curvature.** A straight piece feels no net force, even if it is tilted. Where the string bends down (a crest), the acceleration is downward.
- **The speed comes from the medium:** a tighter string is faster, a heavier string is slower. Amplitude and frequency do not matter.

> **SRK's tip:** Check the unit: N/(kg/m) = m²/s². In many books the tension is T and the mass per length is μ. Hamill uses F and ρ.

## Worked examples

### Example A: speed

F = 100 N and ρ = 0.01 kg/m. v = √(100/0.01) = **100 m/s**.

### Example B: Exercise 13.1, Calicut April 2026

A string of 6 m and 0.1 kg is under 50 N, fixed at both ends. ρ = 0.1/6 = 0.01667 kg/m. v = √(50/0.01667) = 54.8 m/s. The longest wave has λ = 2L = **12 m**. f = v/λ = **4.56 Hz**.

### Example C: a hanging rope

A heavy rope hangs from a ceiling. At the height y above the free end the tension carries the part below: F = ρgy. So v = √(gy). A pulse gets faster as it climbs. Time to the top: t = ∫dy/√(gy) = **2√(L/g)**. For 10 m it is 2.0 s.

> **Summary:** Newton's law for the element ρ dx gives ∂²y/∂x² = (1/v²) ∂²y/∂t² with v = √(F/ρ).
