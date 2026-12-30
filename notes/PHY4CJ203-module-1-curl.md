---
title: "The Curl"
date: 2026-12-13
order: 12
unit: 2
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.5 (Eq. 1.41, Example 1.5). This note explains the ideas in my own words.

## 1. Definition

Apply the del operator to a vector function v with a **cross product**. Using the determinant form of the cross product (see the note on cross products):

$$
\def\arraystretch{1.4}\nabla\times\mathbf{v}=\begin{vmatrix}\xh & \yh & \zh\\ \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z}\\ v_x & v_y & v_z\end{vmatrix}
$$

Expanding along the first row:

$$
\nabla\times\mathbf{v}=\left(\frac{\partial v_z}{\partial y}-\frac{\partial v_y}{\partial z}\right)\xh+\left(\frac{\partial v_x}{\partial z}-\frac{\partial v_z}{\partial x}\right)\yh+\left(\frac{\partial v_y}{\partial x}-\frac{\partial v_x}{\partial y}\right)\zh
$$

The curl of a vector field is another **vector field**. Like divergence, it is only defined for a vector v.

> **SRK's tip:** For a flow that lies in the xy plane (v_z = 0, and nothing depends on z), only the last bracket survives: ∇ × v = (∂v_y/∂x − ∂v_x/∂y) ẑ. Most of the pictures in this note are of this type.

## 2. Geometrical interpretation: how much the field swirls

The curl measures how much the vector field **swirls (circulates) around a point**.

- The **direction** of ∇ × v is the axis of the swirl, given by the right-hand rule: curl the fingers of your right hand along the swirl and your thumb points along ∇ × v.
- The **magnitude** tells you how strong the swirling is.

Griffiths' picture: put a **small paddle wheel** in the flowing water. If the wheel starts to spin, the curl at that point is not zero. The spin axis is the direction of the curl, and a faster spin means a bigger curl. In fact the wheel spins with angular velocity

$$
\boldsymbol{\omega}=\tfrac12\,(\nabla\times\mathbf{v})
$$

(counter-clockwise when the z component of the curl is positive).

Two surprises that the paddle wheel makes clear:

- **Straight flow can have curl.** In a river, water near the bank is slower than water in the middle (shear). A paddle wheel placed off-centre has its two sides pushed at different speeds, so it spins, even though every arrow is parallel.
- **Circular flow can have zero curl.** In a bathtub vortex, the speed falls off as 1/r away from the core. A paddle wheel carried round the vortex keeps pointing the same way: the faster push on its inner side is exactly cancelled because the flow lines bend. Away from the core, the curl is zero; all the curl sits in the core.

**The bathtub vortex has both.** A draining vortex is usually described by a simple model, the **Rankine vortex**, with a core of radius R that turns like a solid body at angular velocity Ω:

| Region | Speed | Curl | Paddle wheel |
|---|---|---|---|
| Inside the core (r < R) | v = Ωr | 2Ω, not zero | Spins at Ω |
| Outside the core (r > R) | v = ΩR²/r | Zero | Does not spin |

The two speeds agree at the edge, r = R. In a real vortex the change from one region to the other is smooth, not sudden. (Choose **Bathtub vortex** in the window, put the wheel in the core, then drag it outward: the curl drops from 2Ω to zero.)

Try it below. Choose a flow and move the paddle wheel. The readout shows the curl (its z component) and the spin rate ω.

[[sim:curlwheel]]

## 3. Physical example: a rotating turntable

A rigid body (a disc, a merry-go-round, a turntable) rotates about the z axis with angular velocity ω = ω ẑ. The velocity of the point at position r is

$$
\mathbf{v}=\boldsymbol{\omega}\times\mathbf{r}=\begin{vmatrix}\xh & \yh & \zh\\ 0 & 0 & \omega\\ x & y & z\end{vmatrix}=-\omega y\,\xh+\omega x\,\yh
$$

Its curl is

$$
\nabla\times\mathbf{v}=\left(\frac{\partial(\omega x)}{\partial x}-\frac{\partial(-\omega y)}{\partial y}\right)\zh=(\omega+\omega)\,\zh=2\boldsymbol{\omega}
$$

So **the curl of the velocity field of a rigid rotation is twice the angular velocity**, the same at every point of the disc. This is where the factor ½ in the paddle-wheel rule comes from: a small paddle wheel placed anywhere on the turntable simply turns with it, at the rate ω. (Choose **Turntable** in the window.)

More physical examples:

- **Stirring a bucket of water:** after a good stir, the water turns almost like a rigid body, so its velocity field has curl close to 2ω, pointing along the axis of the bucket. (In fluid mechanics the curl of the velocity is called the **vorticity**.)
- **Conservative forces:** a force like gravity or a spring force, F = −∇U, has **zero curl** (proved in the note on second derivatives). A force field with curl, like a whirlpool pushing a boat round and round, can do net work around a closed loop.

## 4. Worked examples

### Example A (Griffiths Example 1.5)

**(a) v_a = −y x̂ + x ŷ.** This is the turntable with ω = 1.

$$
\nabla\times\mathbf{v}_a=\left(\frac{\partial x}{\partial x}-\frac{\partial(-y)}{\partial y}\right)\zh=(1+1)\,\zh=2\,\zh
$$

Pointing in +z: the field swirls counter-clockwise when seen from above.

**(b) v_b = x ŷ.** All arrows point along y, and get longer to the right.

$$
\nabla\times\mathbf{v}_b=\left(\frac{\partial x}{\partial x}-0\right)\zh=\zh
$$

A paddle wheel feels a bigger push on its right-hand side, so it spins counter-clockwise. This is the **shear** case: parallel arrows, non-zero curl. (Choose **Shear**.)

### Example B: a river

Water in a straight channel of width 2a flows along x with speed v = v₀ (1 − y²/a²) x̂, fastest at the middle (y = 0) and zero at the banks.

$$
\nabla\times\mathbf{v}=-\frac{\partial v_x}{\partial y}\,\zh=\frac{2v_0\,y}{a^2}\,\zh
$$

The curl is zero in the middle, positive on one side and negative on the other: paddle wheels on opposite sides of the river spin in opposite directions. (Choose **River**.)

### Example C: a field with no curl

v = x x̂ + y ŷ (the outward flow of a source). Then ∂v_y/∂x − ∂v_x/∂y = 0 − 0 = 0, so ∇ × v = 0. A paddle wheel in a purely radial flow is pushed outward but never spins. (Choose **Spreading out**.)

> **Summary:** ∇ × v is a vector: the determinant of [x̂ ŷ ẑ; ∂x ∂y ∂z; v_x v_y v_z]. It measures swirling. A tiny paddle wheel spins at ω = ½ ∇ × v; a rigid rotation has curl 2ω; shear flow has curl; a 1/r vortex has none outside its core.
