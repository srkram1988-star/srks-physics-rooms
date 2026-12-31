---
title: "Cylindrical Coordinates"
date: 2026-12-13
order: 22
unit: 4
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.4.2 (Eqs. 1.74 – 1.82). This note explains the ideas in my own words.

## 1. When to use cylindrical coordinates

Some problems have an **axis** rather than a centre: a wheel or turntable spinning on its axle, a stone whirled in a circle, water swirling round a plughole, a ball rolling down a helical slide, a solid rod spinning about its length. For these, the natural questions are "how far from the axis?", "how far round?" and "how high up?". Cylindrical coordinates (s, φ, z) are built from exactly these three questions.

## 2. The three coordinates

- **s** is the distance of P from the **z axis**. Range: 0 to ∞.
- **φ** is the angle round from the x axis, exactly as in spherical coordinates. Range: 0 to 2π.
- **z** is the height, exactly as in Cartesian coordinates. Range: −∞ to ∞.

$$
x=s\cos\varphi,\qquad y=s\sin\varphi,\qquad z=z
$$

and the other way round:

$$
s=\sqrt{x^2+y^2},\qquad \varphi=\tan^{-1}\!\left(\frac yx\right),\qquad z=z
$$

These are just plane polar coordinates (s, φ) in the xy plane with the height z added.

> **SRK's tip:** Do not mix up s and r. s is the distance from the **axis**; r is the distance from the **origin**. They are related by r² = s² + z², and they are equal only in the xy plane.

### Geometrical meaning

- **s = constant** is a **cylinder** around the z axis.
- **φ = constant** is a **half-plane** hanging from the z axis.
- **z = constant** is a horizontal **plane**.

P is where one cylinder, one half-plane and one plane meet.

## 3. The unit vectors ŝ, φ̂, ẑ

- **ŝ** points straight out from the z axis, horizontally (s increases).
- **φ̂** points round the horizontal circle through P (φ increases).
- **ẑ** points straight up, as always.

$$
\begin{aligned}
\hat{\mathbf s}&=\cos\varphi\,\xh+\sin\varphi\,\yh\\
\hat{\boldsymbol\varphi}&=-\sin\varphi\,\xh+\cos\varphi\,\yh\\
\zh&=\zh
\end{aligned}
$$

They are mutually perpendicular and right-handed: ŝ × φ̂ = ẑ.

The same warning as in spherical coordinates applies, but in a milder form. ẑ never changes. ŝ and φ̂ depend on φ, so they turn as you go round the axis:

$$
\frac{\partial\hat{\mathbf s}}{\partial\varphi}=\hat{\boldsymbol\varphi},\qquad \frac{\partial\hat{\boldsymbol\varphi}}{\partial\varphi}=-\hat{\mathbf s}
$$

So again, do not add ŝ or φ̂ components of vectors at different points, and do not take ŝ or φ̂ outside an integral.

Try it below. Move P with s, φ and z, and watch ŝ and φ̂ turn while ẑ stays fixed. Choose "Volume element dτ" to see the small box at P, and "Particle on a helix" to follow a particle moving round and up at the same time. Drag the picture to turn it.

[[sim:cylcoord]]

## 4. Mechanics example: velocity and acceleration in circular motion

The position of a particle is **r** = s ŝ + z ẑ (no φ̂ term: φ is already built into the direction of ŝ). As the particle moves, ŝ turns, and dŝ/dt = (dφ/dt) φ̂. Differentiating:

$$
\mathbf v=\frac{ds}{dt}\,\hat{\mathbf s}+s\,\frac{d\varphi}{dt}\,\hat{\boldsymbol\varphi}+\frac{dz}{dt}\,\zh
$$

Differentiating once more, and using dφ̂/dt = −(dφ/dt) ŝ:

$$
\mathbf a=\left[\frac{d^2s}{dt^2}-s\left(\frac{d\varphi}{dt}\right)^2\right]\hat{\mathbf s}+\left[s\,\frac{d^2\varphi}{dt^2}+2\,\frac{ds}{dt}\,\frac{d\varphi}{dt}\right]\hat{\boldsymbol\varphi}+\frac{d^2z}{dt^2}\,\zh
$$

- The term −s(dφ/dt)² ŝ is the **centripetal acceleration**, pointing towards the axis.
- The term 2(ds/dt)(dφ/dt) φ̂ is the **Coriolis** term. It appears when the particle moves outwards while going round, like a bead sliding along a spinning rod.

These terms come entirely from the unit vectors turning. In the panel's helix (s = R, φ = ωt, z = ut), the velocity is **v** = Rω φ̂ + u ẑ and the acceleration is **a** = −Rω² ŝ: the particle speeds neither up nor down, but it is always being pulled towards the axis.

## 5. Line, volume and surface elements

Change one coordinate at a time:

- Change s by ds: P moves **ds** along ŝ.
- Change φ by dφ: P moves along a circle of radius s, a distance **s dφ** along φ̂.
- Change z by dz: P moves **dz** along ẑ.

$$
d\mathbf l=ds\,\hat{\mathbf s}+s\,d\varphi\,\hat{\boldsymbol\varphi}+dz\,\zh,\qquad d\tau=s\,ds\,d\varphi\,dz
$$

In the panel, make s larger with "Volume element dτ" chosen: the φ edge (s dφ) grows, because the same angle sweeps a longer arc farther from the axis. That is the extra factor s in dτ.

Two common surface elements:

$$
\begin{aligned}
&\text{Curved side of a cylinder (}s=R\text{ fixed):} && d\mathbf a=R\,d\varphi\,dz\,\hat{\mathbf s}\\
&\text{A flat end (}z\text{ fixed):} && d\mathbf a=s\,ds\,d\varphi\,\zh
\end{aligned}
$$

## 6. Vector derivatives in cylindrical coordinates

$$
\nabla T=\frac{\partial T}{\partial s}\,\hat{\mathbf s}+\frac1s\frac{\partial T}{\partial\varphi}\,\hat{\boldsymbol\varphi}+\frac{\partial T}{\partial z}\,\zh
$$

$$
\nabla\cdot\mathbf v=\frac1s\frac{\partial}{\partial s}\left(s\,v_s\right)+\frac1s\frac{\partial v_\varphi}{\partial\varphi}+\frac{\partial v_z}{\partial z}
$$

The curl is easiest to remember as a determinant:

$$
\def\arraystretch{1.6}\nabla\times\mathbf v=\frac1s\begin{vmatrix}\hat{\mathbf s} & s\,\hat{\boldsymbol\varphi} & \zh\\ \dfrac{\partial}{\partial s} & \dfrac{\partial}{\partial\varphi} & \dfrac{\partial}{\partial z}\\ v_s & s\,v_\varphi & v_z\end{vmatrix}
$$

The factors 1, s and 1 are the ones in dl = ds ŝ + s dφ φ̂ + dz ẑ. They multiply the unit vectors in the first row and the components of **v** in the third row, and their product s stands below the 1 in front. Expanding the determinant along the first row gives the full equation:

$$
\nabla\times\mathbf v=\left[\frac1s\frac{\partial v_z}{\partial\varphi}-\frac{\partial v_\varphi}{\partial z}\right]\hat{\mathbf s}+\left[\frac{\partial v_s}{\partial z}-\frac{\partial v_z}{\partial s}\right]\hat{\boldsymbol\varphi}+\frac1s\left[\frac{\partial}{\partial s}\left(s\,v_\varphi\right)-\frac{\partial v_s}{\partial\varphi}\right]\zh
$$

$$
\nabla^2T=\frac1s\frac{\partial}{\partial s}\left(s\frac{\partial T}{\partial s}\right)+\frac{1}{s^2}\frac{\partial^2T}{\partial\varphi^2}+\frac{\partial^2T}{\partial z^2}
$$

## 7. Worked examples

### Example A: moment of inertia of a solid cylinder

A uniform cylinder (density ρ, radius R, length L, mass M = ρπR²L) spins about its axis. Every piece at distance s from the axis contributes s² dm:

$$
I=\rho\int_0^L\!\!\int_0^{2\pi}\!\!\int_0^R s^2\,s\,ds\,d\varphi\,dz=\rho\cdot\frac{R^4}{4}\cdot2\pi\cdot L=\frac12MR^2
$$

This is the familiar ½MR² for a disc or solid cylinder.

### Example B: a turntable and a bathtub vortex

Both flows go round in circles, so only v_φ is non-zero, and only the ẑ part of the curl survives:

$$
\nabla\times\mathbf v=\frac1s\frac{\partial}{\partial s}\left(s\,v_\varphi\right)\zh
$$

- **Turntable:** v_φ = ωs, so ∇ × **v** = (1/s) ∂(ωs²)/∂s ẑ = **2ω ẑ**. Every part of the turntable spins.
- **Bathtub vortex:** v_φ = k/s, so s v_φ = k is a constant and ∇ × **v** = **0** (away from the axis). The water goes round, but a small matchstick floating on it does not spin.

In cylindrical coordinates this difference, which we discussed in the Curl note, is a one-line calculation. In both cases ∇ · **v** = (1/s) ∂v_φ/∂φ = 0: no water is created or lost.

### Example C: work done by a whirlpool force

A boat is pushed by **F** = (k/s) φ̂ (in Cartesian form, k(−y x̂ + x ŷ)/(x² + y²)). Take it once round a circle of radius R: dl = R dφ φ̂, so

$$
\oint\mathbf F\cdot d\mathbf l=\int_0^{2\pi}\frac kR\,R\,d\varphi=2\pi k
$$

The same 2πk on every circle, of every size, round the axis. This matches Example B: the curl is zero everywhere except on the axis itself, so every loop round the axis "sees" the same amount of spin.

> **SRK's tip:** Use cylindrical coordinates when the problem has an axis: rotation, circular motion, wheels, rods, pipes, whirlpools. Use spherical coordinates when it has a centre.

> **Summary:** x = s cosφ, y = s sinφ, z = z. dl = ds ŝ + s dφ φ̂ + dz ẑ and dτ = s ds dφ dz. ŝ and φ̂ turn as φ changes (∂ŝ/∂φ = φ̂, ∂φ̂/∂φ = −ŝ), and this turning gives the centripetal and Coriolis terms in the acceleration.
