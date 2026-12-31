---
title: "Spherical Coordinates"
date: 2026-12-13
order: 21
unit: 4
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.4.1 (Eqs. 1.62 – 1.73, Example 1.13). This note explains the ideas in my own words.

## 1. Why another set of coordinates?

Cartesian coordinates (x, y, z) work well for boxes and straight lines. Many problems in mechanics are not like that. A planet moves under a force that points towards the Sun, and its strength depends only on the distance from the Sun. A spherical pendulum swings on the surface of a sphere. A solid ball spins about its axis. In all these problems the natural question is "how far from the centre, and in which direction?", not "how far along x, y and z?".

Spherical coordinates answer exactly that question. Choosing coordinates that match the symmetry of the problem often turns a hard integral or derivative into an easy one.

## 2. The three coordinates

A point P is labelled by (r, θ, φ):

- **r** is the distance of P from the origin. It is the magnitude of the position vector **r**. Range: 0 to ∞.
- **θ** is the **polar angle**, measured **down from the z axis** to the line OP. Range: 0 to π.
- **φ** is the **azimuthal angle**, measured round from the x axis to the shadow (projection) of OP on the xy plane. Range: 0 to 2π.

$$
x=r\sin\theta\cos\varphi,\qquad y=r\sin\theta\sin\varphi,\qquad z=r\cos\theta
$$

To see where these come from, drop a perpendicular from P to the xy plane. The shadow of OP on the plane has length r sinθ, and the height of P is r cosθ. The shadow then splits into x = (r sinθ) cosφ and y = (r sinθ) sinφ.

Going the other way (Griffiths Problem 1.37):

$$
r=\sqrt{x^2+y^2+z^2},\qquad \theta=\cos^{-1}\!\left(\frac{z}{\sqrt{x^2+y^2+z^2}}\right),\qquad \varphi=\tan^{-1}\!\left(\frac{y}{x}\right)
$$

(For φ, choose the quadrant from the signs of x and y.)

### Geometrical meaning

Each coordinate, held fixed, picks out a surface:

- **r = constant** is a **sphere** centred on the origin.
- **θ = constant** is a **cone** with its tip at the origin and the z axis as its axis (θ = π/2 is the xy plane itself).
- **φ = constant** is a **half-plane** hanging from the z axis, like a page of an open book.

P is where one sphere, one cone and one half-plane meet. This is the system used on the Earth: φ is the longitude, and θ is the angle from the North Pole (the colatitude, 90° minus the latitude).

> **SRK's tip:** θ only runs from 0 to π, not 0 to 2π. Going round in φ already covers the "other side". If θ also ran to 2π, every point would be counted twice.

## 3. The unit vectors r̂, θ̂, φ̂

At P we set up three unit vectors, each pointing in the direction in which one coordinate increases while the other two are held fixed:

- **r̂** points straight out from the origin (r increases).
- **θ̂** points "south", down along the meridian (θ increases).
- **φ̂** points "east", round the parallel circle (φ increases).

They are mutually perpendicular, so any vector can be written as **A** = A_r r̂ + A_θ θ̂ + A_φ φ̂. A_r, A_θ and A_φ are the radial, polar and azimuthal components. In terms of the Cartesian unit vectors:

$$
\begin{aligned}
\hat{\mathbf r}&=\sin\theta\cos\varphi\,\xh+\sin\theta\sin\varphi\,\yh+\cos\theta\,\zh\\
\hat{\boldsymbol\theta}&=\cos\theta\cos\varphi\,\xh+\cos\theta\sin\varphi\,\yh-\sin\theta\,\zh\\
\hat{\boldsymbol\varphi}&=-\sin\varphi\,\xh+\cos\varphi\,\yh
\end{aligned}
$$

You can check that each has length 1, that r̂ · θ̂ = θ̂ · φ̂ = φ̂ · r̂ = 0, and that r̂ × θ̂ = φ̂ (a right-handed set, just like x̂ × ŷ = ẑ).

Try it below. Move P with the r, θ and φ sliders and watch the three unit vectors. Choose "Volume element dτ" to see the small curved box at P, and "Moving bob" to watch the unit vectors turn as P goes round. Drag the picture to look from any side.

[[sim:sphcoord]]

## 4. A warning: the unit vectors change from point to point

Griffiths calls this "a poisonous snake". x̂, ŷ, ẑ point the same way everywhere. r̂, θ̂, φ̂ do **not**: they belong to a particular point and turn as the point moves. "Straight out from the origin" is the +y direction at (0, 1, 0) but the −y direction at (0, −1, 0).

So:

- **Do not add** spherical components of vectors that sit at different points. If **A** = ŷ at (0, 1, 0) and **B** = −ŷ at (0, −1, 0), both are "r̂", but **A** + **B** = 0, not 2r̂, and **A** · **B** = −1, not +1.
- **Do not take r̂, θ̂, φ̂ outside an integral**, the way we took x̂, ŷ, ẑ out. They change across the region.
- **Be careful when differentiating**: the unit vectors themselves depend on θ and φ. For example ∂r̂/∂θ = θ̂ and ∂r̂/∂φ = sinθ φ̂.

When in doubt, go back to Cartesian coordinates, where this problem does not arise.

### Mechanics example: velocity of a moving particle

Because r̂ turns as the particle moves, the velocity is **not** just (dr/dt) r̂. Dividing the displacement dl (Section 5) by dt gives

$$
\mathbf v=\frac{dr}{dt}\,\hat{\mathbf r}+r\,\frac{d\theta}{dt}\,\hat{\boldsymbol\theta}+r\sin\theta\,\frac{d\varphi}{dt}\,\hat{\boldsymbol\varphi}
$$

A bob of a conical pendulum (choose "Moving bob" in the panel) keeps r and θ fixed and goes round with dφ/dt = ω. Its distance from the origin never changes, yet it moves: v = r sinθ ω φ̂. All of the motion comes from the direction of r̂ turning.

> **SRK's tip:** In curvilinear coordinates the components of a vector depend on where you are. A vector written as "r̂" at one point is a different vector from "r̂" at another point.

## 5. Line, volume and surface elements

Change one coordinate at a time by a tiny amount and see how far P moves:

- Change r by dr: P moves a distance **dr** along r̂.
- Change θ by dθ: P moves along a circle of radius r, a distance **r dθ** along θ̂. (dθ alone is an angle, not a length.)
- Change φ by dφ: P moves along the parallel circle, whose radius is r sinθ, a distance **r sinθ dφ** along φ̂.

So the general small displacement is

$$
d\mathbf l=dr\,\hat{\mathbf r}+r\,d\theta\,\hat{\boldsymbol\theta}+r\sin\theta\,d\varphi\,\hat{\boldsymbol\varphi}
$$

This is what we use in line integrals, in place of dl = dx x̂ + dy ŷ + dz ẑ.

The **volume element** is the small curved box with these three edges:

$$
d\tau=dl_r\,dl_\theta\,dl_\varphi=r^2\sin\theta\,dr\,d\theta\,d\varphi
$$

In the panel, set θ close to 0° with "Volume element dτ" chosen. The φ edge shrinks to nothing, because near the pole the parallel circles are tiny. That is where the sinθ comes from. Make r larger and the θ and φ edges both grow, because the same angle sweeps out a longer arc farther from the centre. That is where the r² comes from.

**Surface elements** depend on the surface, so there is no single formula. Two common cases:

$$
\begin{aligned}
&\text{Surface of a sphere (}r\text{ fixed):} && d\mathbf a_1=r^2\sin\theta\,d\theta\,d\varphi\,\hat{\mathbf r}\\
&\text{The }xy\text{ plane (}\theta=\pi/2\text{ fixed):} && d\mathbf a_2=r\,dr\,d\varphi\,\hat{\boldsymbol\theta}
\end{aligned}
$$

## 6. Worked examples

### Example A (Griffiths Example 1.13): volume of a sphere

$$
V=\int_{0}^{R}\!\!\int_{0}^{\pi}\!\!\int_{0}^{2\pi}r^2\sin\theta\,dr\,d\theta\,d\varphi=\left(\frac{R^3}{3}\right)(2)(2\pi)=\frac43\pi R^3
$$

### Example B: mass of a planet whose density falls off outwards

A planet of radius R is densest at the centre: ρ(r) = ρ₀(1 − r/R). The density depends only on r, so the θ and φ integrals give 2 and 2π, that is 4π:

$$
M=\int\rho\,d\tau=4\pi\rho_0\int_0^R\left(1-\frac rR\right)r^2\,dr=4\pi\rho_0\left(\frac{R^3}{3}-\frac{R^3}{4}\right)=\frac{\pi\rho_0R^3}{3}
$$

### Example C: moment of inertia of a solid ball

A uniform ball (density ρ, mass M = (4/3)πρR³) spins about the z axis. A small piece at distance r sinθ from the axis contributes (r sinθ)² dm, so

$$
I=\rho\int_0^R\!\!\int_0^\pi\!\!\int_0^{2\pi}(r\sin\theta)^2\,r^2\sin\theta\,dr\,d\theta\,d\varphi=\rho\,\frac{R^5}{5}\cdot\frac43\cdot2\pi=\frac25MR^2
$$

(Here ∫₀^π sin³θ dθ = 4/3.) This is the familiar ⅖MR² from mechanics.

## 7. Vector derivatives in spherical coordinates

Griffiths explains that these can be worked out by brute force with the chain rule, but there is a quicker method (his Appendix A). The results are:

$$
\nabla T=\frac{\partial T}{\partial r}\,\hat{\mathbf r}+\frac1r\frac{\partial T}{\partial\theta}\,\hat{\boldsymbol\theta}+\frac{1}{r\sin\theta}\frac{\partial T}{\partial\varphi}\,\hat{\boldsymbol\varphi}
$$

$$
\nabla\cdot\mathbf v=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2v_r\right)+\frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\,v_\theta\right)+\frac{1}{r\sin\theta}\frac{\partial v_\varphi}{\partial\varphi}
$$

The curl is easiest to remember as a determinant:

$$
\def\arraystretch{1.6}\nabla\times\mathbf v=\frac{1}{r^2\sin\theta}\begin{vmatrix}\hat{\mathbf r} & r\,\hat{\boldsymbol\theta} & r\sin\theta\,\hat{\boldsymbol\varphi}\\ \dfrac{\partial}{\partial r} & \dfrac{\partial}{\partial\theta} & \dfrac{\partial}{\partial\varphi}\\ v_r & r\,v_\theta & r\sin\theta\,v_\varphi\end{vmatrix}
$$

The factors 1, r and r sinθ are the ones in dl = dr r̂ + r dθ θ̂ + r sinθ dφ φ̂. They multiply the unit vectors in the first row and the components of **v** in the third row, and their product r² sinθ stands below the 1 in front. Expanding the determinant along the first row gives the full equation:

$$
\begin{aligned}
\nabla\times\mathbf v={}&\frac{1}{r\sin\theta}\left[\frac{\partial}{\partial\theta}\left(\sin\theta\,v_\varphi\right)-\frac{\partial v_\theta}{\partial\varphi}\right]\hat{\mathbf r}+\frac1r\left[\frac{1}{\sin\theta}\frac{\partial v_r}{\partial\varphi}-\frac{\partial}{\partial r}\left(r v_\varphi\right)\right]\hat{\boldsymbol\theta}\\
&+\frac1r\left[\frac{\partial}{\partial r}\left(r v_\theta\right)-\frac{\partial v_r}{\partial\theta}\right]\hat{\boldsymbol\varphi}
\end{aligned}
$$

$$
\nabla^2T=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial T}{\partial r}\right)+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\frac{\partial T}{\partial\theta}\right)+\frac{1}{r^2\sin^2\theta}\frac{\partial^2T}{\partial\varphi^2}
$$

These describe the same gradient, divergence, curl and Laplacian as before, written in different notation. Nothing new is happening physically.

### Mechanics examples

- **Gravity from a potential.** For U = −GMm/r, only the r derivative is non-zero: ∇U = (GMm/r²) r̂. So the force is **F** = −∇U = −(GMm/r²) r̂, pointing towards the centre. In Cartesian coordinates this would take three partial derivatives of 1/√(x² + y² + z²).
- **Gravitational field outside a planet.** For **g** = −(GM/r²) r̂, the divergence is (1/r²) ∂/∂r (r² · (−GM/r²)) = (1/r²) ∂/∂r (−GM) = 0. There are no sources of the field in empty space outside the planet.
- **A spinning ball.** A ball spins about the z axis with angular speed ω, so **v** = ω r sinθ φ̂. Only v_φ is non-zero:

$$
\nabla\times\mathbf v=\frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}\left(\omega r\sin^2\theta\right)\hat{\mathbf r}-\frac1r\frac{\partial}{\partial r}\left(\omega r^2\sin\theta\right)\hat{\boldsymbol\theta}=2\omega\left(\cos\theta\,\hat{\mathbf r}-\sin\theta\,\hat{\boldsymbol\theta}\right)=2\omega\,\zh
$$

The curl is twice the angular velocity, the same answer we found for the turntable in the Curl note.

> **SRK's tip:** Use spherical coordinates when the problem has a centre: central forces, planets, balls, anything that depends only on the distance r.

> **Summary:** x = r sinθ cosφ, y = r sinθ sinφ, z = r cosθ, with 0 ≤ θ ≤ π and 0 ≤ φ < 2π. dl = dr r̂ + r dθ θ̂ + r sinθ dφ φ̂ and dτ = r² sinθ dr dθ dφ. The unit vectors r̂, θ̂, φ̂ change direction from point to point, so never add their components across different points or take them outside an integral.
