---
title: "A Bug on a Record; Everyday Rotating Frames"
order: 4
unit: 23
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.3 (Worked Example 15.1) and Problems 15.4 and 15.1. This note explains the ideas in my own words.

## 1. Worked Example 15.1: the problem

A record turns with **Ω**₀ = Ω₀**k̂**. A bug crawls along a groove of radius r with the constant speed v_b relative to the record. Find (a) its velocity and (b) its acceleration relative to the room, by elementary means. (c) Find the acceleration again with the operator equation.

[[sim:mabug]]

## 2. Solution

**(a) Velocity.** Use cylindrical unit vectors ρ̂, φ̂, k̂. In the rotating frame **v_r** = v_b φ̂. Then

$$
\mathbf v_i=\mathbf v_r+\boldsymbol\Omega_0\times\mathbf r=v_b\hat{\boldsymbol\phi}+\Omega_0r(\hat{\mathbf k}\times\hat{\boldsymbol\rho})=(v_b+\Omega_0r)\hat{\boldsymbol\phi}
$$

Write v_b = Ω_b r. Then **v_i** = (Ω_b + Ω₀) r φ̂.

**(b) Acceleration, elementary.** The bug goes in a circle with constant speed:

$$
\mathbf a_i=-\frac{v_i^2}r\hat{\boldsymbol\rho}=-r(\Omega_b+\Omega_0)^2\hat{\boldsymbol\rho}
$$

**(c) With Eq. 15.4,** applied to the same vector **v_i** on both sides:

$$
\mathbf a_i=\left[\frac d{dt}(\Omega_b+\Omega_0)r\hat{\boldsymbol\phi}\right]_{\text{rot}}+\boldsymbol\Omega_0\times(\Omega_b+\Omega_0)r\hat{\boldsymbol\phi}
$$

In the rotating frame φ̂ changes only because the bug moves: dφ̂/dt = −Ω_b ρ̂. And k̂ × φ̂ = −ρ̂. So

$$
\mathbf a_i=-r(\Omega_b+\Omega_0)\Omega_b\hat{\boldsymbol\rho}-r(\Omega_b+\Omega_0)\Omega_0\hat{\boldsymbol\rho}=-r(\Omega_b+\Omega_0)^2\hat{\boldsymbol\rho}\ \checkmark
$$

## 3. Read the three parts

Multiply out:

$$
r(\Omega_b+\Omega_0)^2=r\Omega_b^2+2r\Omega_b\Omega_0+r\Omega_0^2
$$

- rΩ_b² = v_b²/r: the acceleration of the bug relative to the record.
- 2Ω₀v_b: the **Coriolis** term.
- Ω₀²r: the **centrifugal** term, now on the other side, so centripetal.

If the bug runs *against* the turning with v_b = −Ω₀r, it is at rest in the room, and the sum is zero. ✓

> **SRK's tip:** Groove motion needs friction. Seen from the room, the friction must give m r(Ω_b + Ω₀)². If this is more than μmg the bug slides off. So it is safer for the bug to run against the rotation.

## 4. A child on a turning platform (Problem 15.4)

Take the Earth as inertial, and let the platform turn anticlockwise (Ω up).

- **The child runs outward with v.** Centrifugal force mΩ²r outward. Coriolis force 2mΩv, to the **right** of the path.
- **The child runs with the rotation.** Centrifugal force mΩ²r outward, Coriolis force 2mΩv **outward** too.
- **The child runs against the rotation.** The Coriolis force points **inward**.

## Worked examples

### Example A: numbers

Record: 33⅓ turns per minute, Ω₀ = 3.49 rad/s, r = 0.10 m, v_b = 0.02 m/s. v_i = 0.02 + 0.349 = **0.369 m/s**. a_i = 0.369²/0.10 = **1.36 m/s²**. Parts: 0.004 + 0.140 + 1.218 = 1.362. ✓

### Example B: a turning space station

To feel g at r = 50 m: Ω²r = g, Ω = √(9.8/50) = **0.44 rad/s**, 4.2 turns per minute. Run with the rotation at 5 m/s, and you weigh more: (Ωr + 5)²/r = **14.7 m/s²**.

### Example C: a turning bucket

Water in a bucket that turns with Ω is at rest in the rotating frame. Its surface is perpendicular to the sum of gravity and the centrifugal force: slope Ω²r/g. So z = Ω²r²/2g, a **paraboloid**.

> **Summary:** The bug has v_i = (Ω_b + Ω₀)r and a_i = −r(Ω_b + Ω₀)² ρ̂. Multiplied out, the three parts are its own circular motion, the Coriolis term and the centrifugal term.
