---
title: "The Simple Pendulum"
date: 2026-12-29
order: 2
unit: 9
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.1. This note explains the ideas in my own words.

## 1. The model

A simple pendulum is a small heavy bob of mass m on a light string of length l. The bob moves on an arc. Let θ be the angle from the vertical.

Two forces act: the tension along the string and the weight mg. The tension is at right angles to the path, so it does no work and cannot change the speed. The part of the weight along the path is mg sin θ, and it is directed back to the lowest point.

## 2. The equation

The distance along the arc is lθ, so Newton's law along the path is

$$
m\,l\,\frac{d^2\theta}{dt^2}=-mg\sin\theta\qquad\Rightarrow\qquad\frac{d^2\theta}{dt^2}+\frac gl\sin\theta=0
$$

This is **not** SHM yet, because the force goes as sin θ and not as θ. For a small angle (in radians) sin θ ≈ θ. Then

$$
\frac{d^2\theta}{dt^2}+\frac gl\,\theta=0,\qquad \omega_0=\sqrt{\frac gl},\qquad P=2\pi\sqrt{\frac lg}
$$

This has the same form as the equation of the spring, with g/l in the place of k/m. So **for small angles the simple pendulum performs simple harmonic motion.** (Asked in Calicut, April 2026.)

[[sim:hmpend]]

> **SRK's tip:** In the exam write the words “for small angles, sin θ ≈ θ”. Without this line the proof is not complete, because it is the only step that turns the pendulum into a simple harmonic oscillator.

## 3. How small is small?

| θ₀ | sin θ₀/θ₀ | the formula for P is too small by |
|---|---|---|
| 5° | 0.9987 | 0.05 % |
| 10° | 0.995 | 0.19 % |
| 20° | 0.980 | 0.76 % |
| 45° | 0.900 | 3.8 % |
| 90° | 0.637 | 15 % |

Below about 20° the error is less than 1 %. For a large swing the pull mg sin θ is weaker than mgθ, so the real period is **longer**. A first correction is P ≈ P₀(1 + θ₀²/16).

## 4. Physical significance

**The mass is not in the formula.** A heavier bob is pulled more strongly, but is also harder to move. This is the same reason why all bodies fall with the same acceleration. For the spring, the force does not grow with the mass, so there the mass does matter.

**The pendulum needs gravity, the spring does not.** On the Moon a pendulum swings about 2.5 times more slowly. A mass on a spring keeps its period. In a satellite a pendulum does not swing at all, but a spring still works. Astronauts are “weighed” on a chair with a spring.

**A pendulum measures g.** From l and P we get g = 4π²l/P². Changes of g with height can be found in this way.

**In a lift** replace g by the effective value: g + a if the lift accelerates upwards, g − a if it accelerates downwards. In free fall there is no swing.

## 5. Worked examples

### Example A: the seconds pendulum

A pendulum with P = 2 s has l = gP²/4π² = 9.8 × 4/39.5 = **0.993 m**, nearly one metre.

### Example B: on a mountain (CSIR-NET June 2022)

At a height h, g is smaller by the factor R²/(R + h)². So P grows by the factor (R + h)/R. For h = 6 km and R = 6000 km, ΔP/P = 6/6000 = **10⁻³**. A clock would lose 86 s in a day.

### Example C: a lift (JEST 2013)

A lift accelerates downwards with g/4. The effective value is 3g/4, so the period becomes T/√(3/4) = **2T/√3** = 1.15 T.

## 6. Summary

> **Summary:** For small angles sin θ ≈ θ, and the pendulum performs SHM with ω₀ = √(g/l), P = 2π√(l/g). The mass and the (small) amplitude do not matter. For larger angles the real period is longer. The spring needs no gravity; the pendulum does.
