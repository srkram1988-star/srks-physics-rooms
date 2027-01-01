---
title: "Travelling Waves"
order: 8
unit: 18
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.4. This note explains the ideas in my own words.

## 1. The form f(x − vt)

A pulse runs along a long string with the speed v and keeps its shape. In the time t it moves by vt. So the displacement at x at the time t is what was at x − vt at the time 0:

$$
y(x,t)=y(x-vt,0)=f(x-vt)\,
$$

- f(x − vt) moves to the **right** (+x).
- g(x + vt) moves to the **left** (−x).

v is called the **phase speed**.

[[sim:mwtravel]]

> **SRK's tip:** To see the direction, ride on a crest: the bracket must stay constant. If x − vt is constant, x must grow with t. So it moves to the right.

## 2. Proof that any f(x − vt) satisfies the wave equation

**Step 1.** Let u = x − vt. Then ∂u/∂x = 1 and ∂u/∂t = −v.

**Step 2.** Time derivatives by the chain rule:

$$
\frac{\partial y}{\partial t}=\frac{df}{du}\frac{\partial u}{\partial t}=-v\frac{df}{du},\qquad
\frac{\partial^2y}{\partial t^2}=-v\frac{d^2f}{du^2}(-v)=v^2\frac{d^2f}{du^2}
$$

**Step 3.** Space derivatives:

$$
\frac{\partial^2y}{\partial x^2}=\frac{d^2f}{du^2}
$$

**Step 4.** Compare:

$$
\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}
$$

The wave equation is satisfied for *any* function f. ∎ The same proof works for g(x + vt). The general solution is **y = f(x − vt) + g(x + vt)** (d'Alembert).

## 3. The sinusoidal wave

$$
y=A\sin k(x-vt)=A\sin(kx-\omega t)
$$

since kv = ω. k makes the argument a pure number. It is the wave number 2π/λ: if x grows by λ, the argument grows by 2π.

**Show that y = A sin(kx − ωt) is a travelling wave (Calicut April 2026).** (1) Write it as A sin k(x − (ω/k)t). It is a function of x − vt with v = ω/k, so it moves to the right. (2) Check: ∂²y/∂x² = −k²y and ∂²y/∂t² = −ω²y, so ∂²y/∂x² = (k²/ω²) ∂²y/∂t². This is the wave equation with v = ω/k.

## 4. The complex form

Exponentials are easier to differentiate than sines. With Euler's relation

$$
Ae^{i(kx-\omega t)}=A\left[\cos(kx-\omega t)+i\sin(kx-\omega t)\right]
$$

we write

$$
y(x,t)=\mathrm{Re}\left[Ae^{i(kx-\omega t)}\right]
$$

and take the real part at the end. It is used all the time for electromagnetic waves.

**A complex k means damping (Problem 13.8).** With k = k₁ + iκ: e^(i(kx − ωt)) = e^(−κx) e^(i(k₁x − ωt)). The amplitude falls along the path.

## Worked examples

### Example A: write the wave

A wave moves to the left with A = 5 mm, f = 50 Hz, v = 20 m/s. ω = 100π = 314 rad/s, k = ω/v = 15.7 m⁻¹. **y = 0.005 sin(15.7x + 314t)** in metres.

### Example B: is it a wave?

y = 1/(1 + (x − 3t)²). It is a function of x − 3t, so it is a pulse that moves to the **right at 3 m/s**. y = e^(−x²) cos 3t is not a function of x − vt or x + vt: **no**.

### Example C: particle speed

y = A sin(kx − ωt). ∂y/∂t = −ωA cos(kx − ωt) = −v ∂y/∂x. At a crest the particle is at rest. Where the wave crosses zero it is fastest: **ωA**.

> **Summary:** f(x − vt) moves right, g(x + vt) moves left, and both satisfy the wave equation for any shape. Sinusoidal wave: y = A sin(kx − ωt), v = ω/k.
