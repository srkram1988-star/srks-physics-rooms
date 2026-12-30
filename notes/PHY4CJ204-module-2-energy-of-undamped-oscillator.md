---
title: "Energy of an Undamped Oscillator"
date: 2026-12-30
order: 6
unit: 10
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.2.2. This note explains the ideas in my own words.

## 1. Derivation of the total energy

To stretch a spring by x against the force kx needs the work

$$
V=\int_0^xkx'\,dx'=\tfrac12kx^2
$$

The total energy is E = T + V. (T is the kinetic energy, as in the book. The period is P.) The motion is

$$
x=A\sin(\omega t+\beta),\qquad\dot x=A\omega\cos(\omega t+\beta)
$$

Put both in:

$$
\begin{aligned}
E&=\tfrac12m\dot x^2+\tfrac12kx^2\\
&=\tfrac12mA^2\omega^2\cos^2(\omega t+\beta)+\tfrac12kA^2\sin^2(\omega t+\beta)
\end{aligned}
$$

But ω² = k/m, so mω² = k. Both terms have the same factor ½kA²:

$$
E=\tfrac12kA^2\left[\cos^2(\omega t+\beta)+\sin^2(\omega t+\beta)\right]
$$

$$
E=\tfrac12kA^2=\tfrac12m\omega^2A^2
$$

**The total energy does not change with time, and it is proportional to the square of the amplitude.** It goes to and fro between the spring and the moving mass.

[[sim:hmenergy]]

**Physical significance.** Double the pull and you store four times the energy. This is also why a loud sound or a high sea wave carries so much more energy than a weak one.

## 2. Speed at any position

From ½mv² = ½kA² − ½kx²:

$$
v=\pm\,\omega_0\sqrt{A^2-x^2}
$$

This is a shortcut: we get the speed without knowing the time. The body can never go beyond x = ±A, because there T would be negative. These points are the **turning points**. In the panel they are the points where the energy line meets the curve V(x).

## 3. Derivation of the averages (Problem 11.2)

The average of V over one period P is

$$
\langle V\rangle=\frac1P\int_0^P\tfrac12kA^2\sin^2(\omega t+\beta)\,dt
$$

Use sin²φ = ½(1 − cos 2φ). The cosine of the double angle has the average zero over a full period. So the average of sin² is ½, and the same is true for cos²:

$$
\langle V\rangle=\tfrac14kA^2,\qquad\langle T\rangle=\tfrac14m\omega^2A^2=\tfrac14kA^2
$$

$$
\langle T\rangle=\langle V\rangle=\tfrac12E
$$

T and V are never negative, and each reaches its top twice in a period. **The energies oscillate with twice the frequency of x.**

> **SRK's tip:** T = V does **not** happen at half the amplitude. At x = A/2, V is only a quarter of E and T is three quarters. T = V at x = A/√2 = 0.707 A.

## 4. Energy gives the equation of motion

E = ½m(dx/dt)² + ½kx² is constant. Differentiate with respect to t:

$$
\frac{dE}{dt}=\frac{dx}{dt}\left(m\frac{d^2x}{dt^2}+kx\right)=0
$$

The bracket must be zero, and that is Newton's law. For a complicated body this is often the quickest way: write E as ½M(dq/dt)² + ½Kq², and read off ω₀ = √(K/M).

## 5. Worked examples

### Example A

m = 0.5 kg, k = 8 N/m, A = 10 cm. E = ½ × 8 × 0.01 = **40 mJ**. At x = 6 cm: V = 14.4 mJ, T = 25.6 mJ, and v = √(2 × 0.0256/0.5) = **0.32 m/s**. Check: ω₀√(A² − x²) = 4 × 8 cm/s = 32 cm/s.

### Example B: small oscillations in V = ax² + b/x² (CSIR-NET June 2011)

V′ = 2ax − 2b/x³ = 0 gives x₀⁴ = b/a. V″ = 2a + 6b/x₀⁴ = 8a. For unit mass ω = **√(8a)**. Notice that b has dropped out.

### Example C: a double well (CSIR-NET December 2014)

V = −½ax² + ¼bx⁴. The minima are at x₀² = a/b. V″ = −a + 3bx₀² = 2a. So ω = **√(2a/m)**.

## 6. Summary

> **Summary:** E = T + V = ½kA² is constant. The speed at x is ω₀√(A² − x²). On average half of E is kinetic and half potential, and each oscillates with 2ω₀. T = V at x = A/√2. dE/dt = 0 gives back the equation of motion.
