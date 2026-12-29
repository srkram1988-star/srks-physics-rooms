---
title: "Energy of an Undamped Oscillator"
date: 2026-12-29
order: 5
unit: 10
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.2.2. This note explains the ideas in my own words.

## 1. Two kinds of energy

To stretch a spring by x against the force kx needs the work ½kx². This work is stored as potential energy:

$$
V=\tfrac12kx^2,\qquad K=\tfrac12mv^2
$$

Put in x = A cos ω₀t and v = −Aω₀ sin ω₀t, and use mω₀² = k:

$$
E=\tfrac12kA^2\sin^2\omega_0t+\tfrac12kA^2\cos^2\omega_0t=\tfrac12kA^2=\tfrac12m\omega_0^2A^2
$$

**The total energy does not change.** It goes to and fro between the spring and the moving mass.

[[sim:hmenergy]]

**Physical significance.** The energy grows with the **square** of the amplitude. Double the pull and you store four times the energy. This is also why a loud sound or a high sea wave carries so much more energy than a weak one.

## 2. Speed at any position

From ½mv² = ½kA² − ½kx²:

$$
v=\pm\,\omega_0\sqrt{A^2-x^2}
$$

This is a shortcut: we get the speed without knowing the time. The body can never go beyond x = ±A, because there K would be negative. These points are the **turning points**. In the panel they are the points where the energy line meets the curve V(x).

## 3. Averages

Over a full period sin² and cos² both have the average ½. So

$$
\langle K\rangle=\langle V\rangle=\tfrac12E=\tfrac14kA^2
$$

K and V are never negative, and each reaches its top twice in a period. **The energies oscillate with twice the frequency of x.**

> **SRK's tip:** K = V does **not** happen at half the amplitude. At x = A/2, V is only a quarter of E and K is three quarters. K = V at x = A/√2 = 0.707 A.

## 4. Energy gives the equation of motion

E = ½m(dx/dt)² + ½kx² is constant. Differentiate with respect to t:

$$
\frac{dE}{dt}=\frac{dx}{dt}\left(m\frac{d^2x}{dt^2}+kx\right)=0
$$

The bracket must be zero, and that is Newton's law. For a complicated body this is often the quickest way: write E as ½M(dq/dt)² + ½Kq², and read off ω₀ = √(K/M).

## 5. Worked examples

### Example A

m = 0.5 kg, k = 8 N/m, A = 10 cm. E = ½ × 8 × 0.01 = **40 mJ**. At x = 6 cm: V = 14.4 mJ, K = 25.6 mJ, and v = √(2 × 0.0256/0.5) = **0.32 m/s**. Check: ω₀√(A² − x²) = 4 × 8 cm/s = 32 cm/s.

### Example B: small oscillations in V = ax² + b/x² (CSIR-NET June 2011)

V′ = 2ax − 2b/x³ = 0 gives x₀⁴ = b/a. V″ = 2a + 6b/x₀⁴ = 8a. For unit mass ω = **√(8a)**. Notice that b has dropped out.

### Example C: a double well (CSIR-NET December 2014)

V = −½ax² + ¼bx⁴. The minima are at x₀² = a/b. V″ = −a + 3bx₀² = 2a. So ω = **√(2a/m)**.

## 6. Summary

> **Summary:** E = K + V = ½kA² is constant. The speed at x is ω₀√(A² − x²). On average half of E is kinetic and half potential, and each oscillates with 2ω₀. K = V at x = A/√2. dE/dt = 0 gives back the equation of motion.
