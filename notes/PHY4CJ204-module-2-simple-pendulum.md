---
title: "The Simple Pendulum"
date: 2026-12-30
order: 3
unit: 9
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.1. This note explains the ideas in my own words.

## 1. The model

A simple pendulum is a particle of mass m (the bob) on an inextensible, massless string of length l. Let θ be the angle from the vertical.

## 2. Derivation with the Lagrangian (as in the book)

Put the origin at the point where the string is attached. The bob is at x = l sin θ, y = −l cos θ. The velocities are ẋ = lθ̇ cos θ and ẏ = lθ̇ sin θ.

$$
T=\tfrac12m(\dot x^2+\dot y^2)=\tfrac12ml^2\dot\theta^2\left(\cos^2\theta+\sin^2\theta\right)=\tfrac12ml^2\dot\theta^2
$$

$$
V=mgy=-mgl\cos\theta
$$

$$
L=T-V=\tfrac12ml^2\dot\theta^2+mgl\cos\theta
$$

Lagrange's equation d/dt(∂L/∂θ̇) − ∂L/∂θ = 0 gives

$$
\frac{d}{dt}\left(ml^2\dot\theta\right)+mgl\sin\theta=0
$$

$$
ml^2\ddot\theta+mgl\sin\theta=0\tag{11.2}
$$

Restrict the motion to small angles, θ < 20°. Then sin θ ≈ θ, with θ in radians. Divide by ml²:

$$
\ddot\theta+\frac gl\,\theta=0\tag{11.3}
$$

This has exactly the same form as Eq. 11.1 for the spring. The second derivative is proportional to the displacement and has the opposite sign. So the solution is

$$
\theta(t)=A\cos(\omega t+\beta),\qquad\omega=\sqrt{\frac gl}\tag{11.5}
$$

**Check:** θ̈ = −ω²θ. Eq. 11.3 becomes (−ω² + g/l)θ = 0, which is true for ω² = g/l.

## 3. The same result from Newton's law

Two forces act on the bob: the tension along the string and the weight mg. The tension is at right angles to the path, so it cannot change the speed. The part of the weight along the path is mg sin θ, directed back to the lowest point. The distance along the arc is s = lθ, so ms̈ = −mg sin θ becomes

$$
m\,l\,\ddot\theta=-mg\sin\theta\quad\Rightarrow\quad\ddot\theta=-\frac gl\sin\theta
$$

This is Eq. 11.2 again. For small angles we get SHM with

$$
\omega_0=\sqrt{\frac gl},\qquad P=2\pi\sqrt{\frac lg}
$$

So **for small angles the simple pendulum performs simple harmonic motion.** (Asked in Calicut, April 2026.)

[[sim:hmpend]]

> **SRK's tip:** In the exam write the words “for small angles, sin θ ≈ θ”. Without this line the proof is not complete, because it is the only step that turns the pendulum into a simple harmonic oscillator. If the question says “using the Lagrangian”, begin with T and V. If not, both ways are right.

## 4. How small is small?

| θ₀ | sin θ₀/θ₀ | the formula for P is too small by |
|---|---|---|
| 5° | 0.9987 | 0.05 % |
| 10° | 0.995 | 0.19 % |
| 20° | 0.980 | 0.76 % |
| 45° | 0.900 | 3.8 % |
| 90° | 0.637 | 15 % |

Below about 20° the error is less than 1 %. For a large swing the pull mg sin θ is weaker than mgθ, so the real period is **longer**. A first correction is P ≈ P₀(1 + θ₀²/16).

## 5. Physical significance

**The mass is not in the formula.** A heavier bob is pulled more strongly, but is also harder to move. This is the same reason why all bodies fall with the same acceleration. For the spring, the force does not grow with the mass, so there the mass does matter.

**The pendulum needs gravity, the spring does not.** On the Moon a pendulum swings about 2.5 times more slowly. A mass on a spring keeps its period. In a satellite a pendulum does not swing at all, but a spring still works. Astronauts are “weighed” on a chair with a spring.

**A pendulum measures g.** From l and P we get g = 4π²l/P². Changes of g with height can be found in this way.

**In a lift** replace g by the effective value: g + a if the lift accelerates upwards, g − a if it accelerates downwards. In free fall there is no swing.

## 6. Worked examples

### Example A: the seconds pendulum

A pendulum with P = 2 s has l = gP²/4π² = 9.8 × 4/39.5 = **0.993 m**, nearly one metre.

### Example B: on a mountain (CSIR-NET June 2022)

At a height h, g is smaller by the factor R²/(R + h)². So P grows by the factor (R + h)/R. For h = 6 km and R = 6000 km, ΔP/P = 6/6000 = **10⁻³**. A clock would lose 86 s in a day.

### Example C: a lift (JEST 2013)

A lift accelerates downwards with g/4. The effective value is 3g/4, so the period becomes P/√(3/4) = **2P/√3** = 1.15 P.

## 7. Summary

> **Summary:** For small angles sin θ ≈ θ, and the pendulum performs SHM with ω₀ = √(g/l), P = 2π√(l/g). The mass and the (small) amplitude do not matter. For larger angles the real period is longer. The spring needs no gravity; the pendulum does.
