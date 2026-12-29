---
title: "The Undamped Harmonic Oscillator"
date: 2026-12-29
order: 4
unit: 10
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.2.2. This note explains the ideas in my own words.

## 1. Solving the equation

For the mass on a spring, x″ + ω₀²x = 0. With x = e^(pt) the auxiliary equation is p² + ω₀² = 0, so p = ±iω₀. The real part is zero: the motion neither dies nor grows. The general solution can be written in several ways:

$$
x=C_1\cos\omega_0t+C_2\sin\omega_0t=A\sin(\omega_0t+\beta)=A\cos(\omega_0t+\varphi)
$$

They all say the same. Each has two constants. With cos(θ − 90°) = sin θ, φ = β − 90°.

**A** is the **amplitude**, the largest distance from the centre. **β** (or φ) is the **phase constant**. It tells at which point of the swing the clock was started.

## 2. The start fixes the constants

Let x = x₀ and v = v₀ at t = 0. Then C₁ = x₀, and from v = −ω₀C₁ sin ω₀t + ω₀C₂ cos ω₀t we get C₂ = v₀/ω₀:

$$
x=x_0\cos\omega_0t+\frac{v_0}{\omega_0}\sin\omega_0t,\qquad A=\sqrt{x_0^2+\frac{v_0^2}{\omega_0^2}},\qquad \tan\beta=\frac{\omega_0x_0}{v_0}
$$

Two simple cases:

- **Pulled and released:** v₀ = 0. Then x = x₀ cos ω₀t.
- **Struck at the centre:** x₀ = 0. Then x = (v₀/ω₀) sin ω₀t.

[[sim:hmsho]]

> **SRK's tip:** The *system* (k and m) fixes the period. The *start* (x₀ and v₀) fixes the amplitude and the phase. If a question changes only the start, the period stays the same.

## 3. Position, velocity and acceleration

$$
x=A\cos\omega_0t,\qquad v=-A\omega_0\sin\omega_0t,\qquad a=-A\omega_0^2\cos\omega_0t=-\omega_0^2x
$$

- At the **centre** the speed is largest, Aω₀, and the acceleration is zero.
- At the **ends** the speed is zero and the acceleration is largest, Aω₀².
- v is a quarter of a period ahead of x. The acceleration is half a period ahead, that is, exactly opposite to x.

**Physical significance.** Students often think that where the body stands still nothing acts on it. It is the other way. At the end of the swing the force is at its largest. That is why the body turns round.

## 4. A picture: the shadow of a circular motion

Let a point move on a circle of radius A with the steady angular velocity ω₀. Its shadow on a diameter moves as x = A cos ω₀t. So SHM is the shadow of uniform circular motion. This is why we call ω₀ an *angular* frequency, although nothing turns.

## 5. Worked examples

### Example A (after Exercise 11.2)

m = 5 kg, k = 100 N/m, x₀ = 3.0 cm, v₀ = −5.8 cm/s. ω₀ = √20 = 4.47 rad/s, and v₀/ω₀ = −1.3 cm. So

$$
x=(3.0\cos4.47t-1.3\sin4.47t)\ \text{cm},\qquad A=\sqrt{3.0^2+1.3^2}=3.3\ \text{cm}
$$

### Example B: a bullet in a block (IIT-JAM 2016)

A 0.02 kg bullet at 200 m/s sticks in a 0.38 kg block on a spring with k = 640 N/m. Momentum: v₀ = 0.02 × 200/0.40 = 10 m/s. ω₀ = √(640/0.40) = 40 rad/s. The block was at the centre, so x = (10/40) sin 40t = **0.25 sin 40t** metres.

### Example C: largest acceleration

m = 0.2 kg, k = 100 N/m, A = 0.1 m. ω₀ = 22.4 rad/s, P = **0.281 s**, largest speed 2.24 m/s, largest acceleration ω₀²A = 500 × 0.1 = **50 m/s²**, five times g.

## 6. Summary

> **Summary:** x″ + ω₀²x = 0 has the solution x = x₀ cos ω₀t + (v₀/ω₀) sin ω₀t = A sin(ω₀t + β), with A² = x₀² + (v₀/ω₀)². The speed is largest at the centre, the acceleration at the ends. The system fixes ω₀; the start fixes A and β.
