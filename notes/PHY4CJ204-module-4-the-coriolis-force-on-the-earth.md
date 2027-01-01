---
title: "The Coriolis Force on the Earth"
order: 7
unit: 25
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.5. This note explains the ideas in my own words.

## 1. What it does

A projectile veers to the **right** in the northern hemisphere and to the **left** in the southern hemisphere. The reason is the Coriolis force −2m**Ω** × **v_r**. It also steers the winds, the ocean currents and the cyclones.

## 2. Axes fixed to the ground

- **z** up, opposite to **g_e**,
- **x** to the east,
- **y** to the north.

The axis of the Earth lies in the plane of z and y. With the colatitude λ:

$$
\boldsymbol\Omega=\Omega\cos\lambda\,\hat{\mathbf k}+\Omega\sin\lambda\,\hat{\mathbf j}
$$

At the North Pole (λ = 0) **Ω** is vertical. At the equator (λ = 90°) it is horizontal and points north.

(Some books let x point south. Their formulas look different. Look at the axes first.)

[[sim:maproj]]

## 3. The components

Work out the cross product (Exercise 15.6):

$$
\boldsymbol\Omega\times\mathbf v=
\begin{vmatrix}\hat{\mathbf i}&\hat{\mathbf j}&\hat{\mathbf k}\\0&\Omega\sin\lambda&\Omega\cos\lambda\\v_x&v_y&v_z\end{vmatrix}
=(v_z\Omega\sin\lambda-v_y\Omega\cos\lambda)\hat{\mathbf i}+v_x\Omega\cos\lambda\,\hat{\mathbf j}-v_x\Omega\sin\lambda\,\hat{\mathbf k}
$$

With **a** = **g** − 2**Ω** × **v**, and the centrifugal part included in g:

$$
\begin{aligned}
a_x&=2v_y\Omega\cos\lambda-2v_z\Omega\sin\lambda\\
a_y&=-2v_x\Omega\cos\lambda\\
a_z&=2v_x\Omega\sin\lambda-g
\end{aligned}\tag{15.7}
$$

## 4. Read the equations

| Motion | Coriolis acceleration (northern hemisphere) |
| --- | --- |
| to the north (v_y > 0) | to the east: right |
| to the south | to the west: right |
| to the east (v_x > 0) | to the south: right, and a little **up** |
| to the west | to the north: right, and a little **down** |
| falling (v_z < 0) | to the **east** |
| rising (v_z > 0) | to the **west** |

In the southern hemisphere λ > 90° and cos λ < 0. So "right" becomes "left". The east deflection of a falling body keeps its sign, because sin λ > 0 everywhere.

> **SRK's tip:** Two jobs, two parts. The *vertical* part Ω cos λ turns horizontal motion to the side. The *horizontal* part Ω sin λ acts on vertical motion, and lifts bodies that go east.

## 5. Winds and cyclones

Air flows toward a region of low pressure. In the northern hemisphere it is turned to the right on its way. So it goes round the low pressure **anticlockwise**. In the southern hemisphere the cyclones turn clockwise. Near the equator cos λ ≈ 0, and no cyclones form there.

A bath tub is too small for this. There the turning of the water comes from the way it was filled.

## Worked examples

### Example A: Exercise 15.7

A projectile at 60° N (λ = 30°) is fired due east at 300 m/s, 25° above the horizontal. v_x = 271.9, v_y = 0, v_z = 126.8 m/s. a_x = −2 × 126.8 × 7.292 × 10⁻⁵ × sin 30° = **−9.2 × 10⁻³ m/s²**. a_y = −2 × 271.9 × 7.292 × 10⁻⁵ × cos 30° = **−3.4 × 10⁻² m/s²**. The Coriolis part of a_z is **+2.0 × 10⁻² m/s²**.

### Example B: a train

A 400 tonne train goes north at 30 m/s at the latitude 11° (λ = 79°). 2mvΩ cos λ = 2 × 4 × 10⁵ × 30 × 7.292 × 10⁻⁵ × 0.191 = **334 N** to the east. The right rail is pressed a little more.

### Example C: a river

In a river that flows north in the northern hemisphere the **right (east) bank** is pressed harder.

> **Summary:** Axes: x east, y north, z up. **Ω** = Ω sin λ ĵ + Ω cos λ k̂ with the colatitude λ. Eq. 15.7 gives all Coriolis effects. North: to the right. South: to the left.
