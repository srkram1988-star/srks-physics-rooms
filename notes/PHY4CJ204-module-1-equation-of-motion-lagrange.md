---
title: "The Equation of Motion from the Lagrangian"
order: 6
unit: 3
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.4. This note explains the ideas in my own words.

## 1. The Lagrangian of a planet

**Kinetic energy (Exercise 10.5).** With **v** = ṙ r̂ + rθ̇ θ̂:

$$
T=\tfrac12m\,\mathbf v\cdot\mathbf v=\tfrac12m\dot r^2+\tfrac12mr^2\dot\theta^2
$$

The cross terms are zero, because r̂ · θ̂ = 0.

**Potential energy:** V = −GMm/r. So

$$
L=T-V=\tfrac12m\dot r^2+\tfrac12mr^2\dot\theta^2+\frac{GMm}{r}
$$

## 2. Lagrange's equation for r

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot r}-\frac{\partial L}{\partial r}=0
$$

**Step 1.** ∂L/∂ṙ = mṙ.

**Step 2.** ∂L/∂r = mrθ̇² − GMm/r².

**Step 3.** Put them in:

$$
\frac{d}{dt}(m\dot r)-mr\dot\theta^2+\frac{GMm}{r^2}=0\tag{10.6}
$$

## 3. Lagrange's equation for θ

**Step 1.** ∂L/∂θ̇ = mr²θ̇.

**Step 2.** ∂L/∂θ = 0, since θ is not in L.

**Step 3.**

$$
\frac{d}{dt}\left[mr^2\dot\theta\right]=0,\qquad\text{or}\qquad\frac{dl}{dt}=0\tag{10.7}
$$

So θ̇ = l/mr². With this, Eq. 10.6 becomes

$$
\ddot r-\frac{l^2}{m^2r^3}=-\frac{GM}{r^2}\tag{10.8}
$$

the same as Eq. 10.5.

> **SRK's tip:** Count the work. Newton's way needs the acceleration in polar coordinates, which is long. Lagrange's way needs only the *velocity*. That is why Hamill prefers it.

## 4. A trap

You may **not** put θ̇ = l/mr² into the *Lagrangian* and then differentiate by r. That gives the wrong sign for the l² term, because ∂L/∂r must be taken with θ̇ held fixed. First find the equations of motion, and only then put in θ̇ = l/mr².

## Worked examples

### Example A: Exercise 10.7, a spring to a fixed point

F = −kr r̂, so V = ½kr² and L = ½mṙ² + ½mr²θ̇² − ½kr².

$$
m\ddot r-mr\dot\theta^2+kr=0,\qquad\frac{d}{dt}(mr^2\dot\theta)=0
$$

The force is central and θ is ignorable, so **l is conserved**.

### Example B: a mass on a table with a string through a hole (Problem 10.34)

Mass m moves on a smooth table at the distance r from a hole. An equal mass hangs below. If r grows by dr, the hanging mass rises by dr: V = mgr.

L = ½mṙ² + ½mr²θ̇² + ½mṙ² − mgr. For r: **2mr̈ − mrθ̇² + mg = 0**. For θ: mr²θ̇ = l. A circle of radius a needs aθ̇² = g, so v = √(ga).

> **Summary:** L = ½mṙ² + ½mr²θ̇² + GMm/r. The r equation gives Eq. 10.6. θ is ignorable, and its equation gives l = mr²θ̇ = constant. Together they give the radial equation.
