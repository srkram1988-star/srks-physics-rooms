---
title: "The Constants A and θ₀ of the Orbit"
order: 11
unit: 6
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.7. This note explains the ideas in my own words.

## 1. What is left to do

The orbit u = GMm²/l² + A cos(θ − θ₀) has two constants of integration. We now find what they mean.

## 2. The constant A from the energy

**Step 1.** At a turning point E = V_eff. Write it with u_tp = 1/r_tp:

$$
\frac{l^2}{2m}u_{tp}^2-GMm\,u_{tp}-E=0
$$

**Step 2.** Solve the quadratic equation:

$$
u_\pm=\frac{m}{l^2}\left[GMm\pm\sqrt{(GMm)^2+\frac{2l^2E}{m}}\right]\tag{10.18}
$$

**Step 3.** From the orbit itself: u is largest when the cosine is +1 and smallest when it is −1:

$$
u_+=\frac{GMm^2}{l^2}+A,\qquad u_-=\frac{GMm^2}{l^2}-A
$$

**Step 4.** Compare u₊ in both lines. The term GMm²/l² is common and drops out:

$$
A=\frac{m}{l^2}\sqrt{(GMm)^2+\frac{2l^2E}{m}}=\left[\frac{(GMm)^2m^2}{l^4}+\frac{2mE}{l^2}\right]^{1/2}\tag{10.19}
$$

So A is fixed by the energy and the angular momentum.

## 3. The eccentricity appears

In the orbit equation A comes only in the combination Al²/GMm². Call it e:

$$
e=\frac{Al^2}{GMm^2}=\sqrt{1+\frac{2El^2}{m(GMm)^2}}
$$

and the orbit is r = p/(1 + e cos(θ − θ₀)) with p = l²/GMm².

## 4. The constant θ₀: the direction of the ellipse

r is smallest when cos(θ − θ₀) = 1, that is at θ = θ₀. If M is the Sun, this point is the **perihelion**. The point with the largest r is the **aphelion**. (For the Earth: perigee and apogee. In general: periapsis and apoapsis.)

- If θ is measured from the perihelion, θ₀ = 0 and the equation is simplest.
- If θ is measured from a fixed line in space (the First Point in Aries), θ₀ tells how the ellipse lies in its plane.

[[sim:conic]]

For a pure 1/r² force θ₀ does not change: the ellipse stays where it is. A small extra force (other planets, or relativity near the Sun) makes θ₀ move slowly. This is the **precession of the perihelion**, famous for Mercury.

> **SRK's tip:** Learn the chain: E and l → A → e → shape. Two constants of the motion fix the shape and the size. θ₀ fixes only the direction.

## 5. A vector that points to the perihelion (Problem 10.18)

The Laplace vector **A** = **p** × **l** − GMm² r̂ is a third constant of the motion. It lies in the plane, points from the Sun to the perihelion, and has the length GMm²e.

## Worked examples

### Example A: numbers

m = 1 kg, GMm = 4 N m², l = 2 kg m²/s, E = −1.5 J. A = ¼√(16 + 8 × (−1.5)) = ¼ × 2 = 0.5 m⁻¹. GMm²/l² = 1 m⁻¹. So u₊ = 1.5, u₋ = 0.5: r = **0.667 m and 2 m**. e = 0.5/1 = **0.5**.

### Example B: the circle

For a circle A = 0. Then Eq. 10.19 gives E = −m(GMm)²/2l². It is V_min of the effective potential energy. ✓

> **Summary:** A = (m/l²)√((GMm)² + 2l²E/m) comes from the turning points. θ₀ is the direction of the perihelion. e = Al²/GMm².
