---
title: "Solving the Radial Equation of Motion"
order: 9
unit: 5
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.6. This note explains the ideas in my own words.

## 1. The problem

We want r as a function of t from

$$
\frac{d^2r}{dt^2}=\frac{l^2}{m^2r^3}-\frac{GM}{r^2}
$$

It is a second-order equation. The energy equation has already done the first integration for us.

## 2. Derivation with the energy integral

**Step 1.** Solve Eq. 10.9 for dr/dt:

$$
\frac{dr}{dt}=\left[\frac2m\left(E-\frac{l^2}{2mr^2}+\frac{GMm}{r}\right)\right]^{1/2}\tag{10.13}
$$

**Step 2.** Separate the variables: all r to one side, dt to the other.

**Step 3.** Integrate from the start (r₀ at t = 0):

$$
t=\int_{r_0}^{r}\frac{dr}{\sqrt{\dfrac2m\left(E-\dfrac{l^2}{2mr^2}+\dfrac{GMm}{r}\right)}}
$$

This gives t = t(r, r₀, E, l). Turn it round, and you have r = r(t, r₀, E, l).

**Step 4.** With r(t) known, Eq. 10.4 gives the angle: θ = θ₀ + ∫(l/mr²)dt.

[[sim:mcradial]]

## 3. The constants

A second-order equation in r and one in θ need four constants: r₀, θ₀, E and l. They are called **arbitrary constants**, since the equation is satisfied for any values of them. For one particular planet they are not arbitrary at all: position and velocity at the start fix all four.

> **SRK's tip:** Use the plus sign of the root while r grows and the minus sign while r falls. At a turning point the sign changes. The integral stays finite there.

## 4. In practice

The integral can be done, but it gives t as a function of r, and turning it round is very tedious. Two ways out:

- If you want only the *shape* of the orbit, find r(θ) instead. That is the next note.
- If you need the position at a given time, use a computer. For ellipses there is a famous short cut, **Kepler's equation**. With an auxiliary angle 𝓔 (the eccentric anomaly), r = a(1 − e cos 𝓔) and

$$
\mathcal E-e\sin\mathcal E=nt,\qquad n=\frac{2\pi}\tau
$$

It cannot be solved with a formula, but a few repetitions of 𝓔 = nt + e sin 𝓔 are enough when e is small.

## Worked examples

### Example A: radial fall from rest

A body with l = 0 is let go at the distance R from a mass M. E = −GMm/R. Eq. 10.13 becomes ṙ = −√(2GM(1/r − 1/R)). With r = R cos²φ:

$$
t=\sqrt{\frac{R^3}{2GM}}\int_0^{\pi/2}2\cos^2\varphi\,d\varphi=\frac{\pi}{2}\sqrt{\frac{R^3}{2GM}}
$$

**If the Earth were stopped** it would fall into the Sun in this time. Since τ = 2π√(R³/GM), t = τ/(4√2) = 365.25/5.657 = **64.6 days**.

### Example B: Exercise 10.10, the parabola

E = 0. Multiply top and bottom of the integral by r: t = ∫ r dr/√(2GMr − l²/m²). With s = 2GMr − l²/m² the integral from the nearest point (s = 0) gives

$$
t=\frac{1}{6(GM)^2}\left(s^{3/2}+\frac{3l^2}{m^2}s^{1/2}\right)
$$

### Example C: Kepler's equation

e = 0.2, a quarter of the period after the nearest point: nt = 1.5708. 𝓔₁ = 1.5708 + 0.2 sin 1.5708 = 1.7708, 𝓔₂ = 1.7668, 𝓔₃ = 1.7670. So r = a(1 − 0.2 cos 1.767) = **1.039a**. After a quarter of the time the planet is already beyond a.

> **Summary:** The energy equation gives ṙ. Separate and integrate to get t(r), then invert to r(t). The constants are E, l, r₀ and θ₀.
