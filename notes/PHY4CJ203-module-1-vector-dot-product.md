---
title: "The Dot Product of Vectors:"
date: 2026-12-12
order: 4
unit: 1
---

The **vector dot product** (also called the scalar product or inner product) takes two vectors of the same length and gives back a single number, a scalar. Physically and geometrically, it measures **how far two vectors point in the same direction**.

## 1. Geometric definition and scalar projection

For two vectors **A** and **B** with an angle θ between them (0° ≤ θ ≤ 180°), the dot product is the product of their magnitudes and the cosine of the angle between them:

$$
\mathbf{A}\cdot\mathbf{B}=|\mathbf{A}|\,|\mathbf{B}|\cos\theta
$$

Grouping the terms shows what the dot product means geometrically: an orthogonal projection. Imagine shining a light perpendicular to **B**. The shadow that **A** casts on the line of **B** has a signed length of |A| cos θ:

$$
\mathbf{A}\cdot\mathbf{B}=(|\mathbf{A}|\cos\theta)\,|\mathbf{B}|=(|\mathbf{B}|\cos\theta)\,|\mathbf{A}|
$$

- **Scalar projection (comp_B A):** the signed length of the shadow of A on B is comp_B A = |A| cos θ = (A · B) / |B|.
- **Vector projection (proj_B A):** multiply the scalar projection by the unit vector B̂ = B / |B| to put the direction back: proj_B A = ((A · B) / |B|²) B.
- **Projection onto a unit vector:** when û is a unit vector (|û| = 1), the dot product is the scalar projection itself: A · û = |A| cos θ.

Choose **Projection of A onto B** in the simulator and turn θ. Watch the shadow shrink to zero at 90° and fall behind B after that.

[[sim:dotproj mode=2d]]

## 2. Component form

In Cartesian coordinates, write the two vectors in terms of the unit vectors î, ĵ and k̂: A = A_x î + A_y ĵ + A_z k̂ and B = B_x î + B_y ĵ + B_z k̂. The dot product is then the sum of the products of matching components:

$$
\mathbf{A}\cdot\mathbf{B}=A_xB_x+A_yB_y+A_zB_z
$$

This follows from multiplying out the dot product term by term over the basis vectors. Parallel unit vectors give 1 (î · î = ĵ · ĵ = k̂ · k̂ = 1) and perpendicular unit vectors give 0 (î · ĵ = ĵ · k̂ = k̂ · î = 0).

## 3. How the angle θ sets the alignment and the sign

Since |A| ≥ 0 and |B| ≥ 0, the sign and relative size of A · B depend only on cos θ:

| Angle θ | Geometric alignment | Projection behaviour | Dot product A · B |
|---|---|---|---|
| 0° | Parallel (same direction) | All of A lies along B (cos 0° = 1) | Largest positive: +\|A\|\|B\| |
| 0° < θ < 90° | Acute (partly aligned) | Positive shadow, in the direction of B | Positive: > 0 |
| 90° | Orthogonal (perpendicular) | No shadow (cos 90° = 0) | Zero |
| 90° < θ < 180° | Obtuse (partly opposed) | Shadow falls opposite to B | Negative: < 0 |
| 180° | Anti-parallel (opposite) | All of A lies opposite to B (cos 180° = −1) | Largest negative: −\|A\|\|B\| |

### 3.1 Zero dot product means perpendicular

> **Perpendicular vectors:** if the dot product of two **non-zero** vectors **A** and **B** is zero, the vectors are perpendicular. The angle between them is θ = 90°.

Why this works: A · B = |A| |B| cos θ. If both vectors are non-zero, then |A| and |B| are not zero, so the only way the product can be zero is cos θ = 0. Between 0° and 180°, that happens only at θ = 90°. The rule also works the other way round: if two vectors are perpendicular, their dot product is zero.

The words "non-zero" matter. The zero vector gives a dot product of 0 with every vector, but it has no direction, so it makes no sense to call it perpendicular to anything.

**Examples:**

1. The unit vectors: î · ĵ = (1)(0) + (0)(1) + (0)(0) = 0, so î and ĵ are perpendicular, as expected for the x- and y-axes.
2. Let A = 2î + 3ĵ and B = 3î − 2ĵ. Then A · B = (2)(3) + (3)(−2) = 6 − 6 = 0. Neither vector is zero, so A and B are perpendicular.
3. Let A = î + 2ĵ + 2k̂ and B = 2î + ĵ − 2k̂. Then A · B = 2 + 2 − 4 = 0, so these two 3D vectors are also at 90° to each other.

This gives a quick test for perpendicularity using only the components, without measuring any angle. In the simulator above, set θ = 90° and the dot product readout drops to 0.

## 4. Extracting the components of a 3D vector

In three-dimensional Cartesian space, any vector v = v_x î + v_y ĵ + v_z k̂ can be split into its perpendicular components by taking its dot product with the unit vectors î, ĵ and k̂, each of length 1 (|î| = |ĵ| = |k̂| = 1).

**Figure 1 (live).** Drag the picture to turn it. Choose the axis to project onto and change v_x, v_y and v_z.

[[sim:dotproj mode=3d ax=z]]

### 4.1 The z-component (v_z)

Taking the dot product of v with the vertical unit vector k̂ picks out the signed height of v along the z-axis. If θ_z is the angle between v and the positive z-axis:

- **Geometric form:** v_z = v · k̂ = |v| |k̂| cos θ_z = |v| cos θ_z
- **Algebraic check:** (v_x î + v_y ĵ + v_z k̂) · k̂ = v_x(0) + v_y(0) + v_z(1) = v_z

In the figure (set to the z-axis), the shaded right triangle shows this. A perpendicular dropped from the tip of v to the z-axis cuts off a segment of signed length v_z.

### 4.2 The x-component (v_x)

In the same way, dotting v with î picks out how far v reaches along the x-axis. If θ_x is the true 3D angle between v and the positive x-axis:

- **Geometric form:** v_x = v · î = |v| |î| cos θ_x = |v| cos θ_x
- **Algebraic check:** (v_x î + v_y ĵ + v_z k̂) · î = v_x(1) + v_y(0) + v_z(0) = v_x

Set the figure to the x-axis to see this. Project the tip of v straight down onto the xy floor, then drop a second perpendicular onto the x-axis (blue dashed route). You land on exactly the same point as a single perpendicular dropped in 3D from v to the x-axis.

### 4.3 Direction cosines and rebuilding the vector

The cosines of the three angles (θ_x, θ_y, θ_z) that v makes with the coordinate axes are called **direction cosines**. Adding the three perpendicular vector projections rebuilds the original vector:

| Axis | Scalar component | Geometric form | Vector projection |
|---|---|---|---|
| x-axis | v_x = v · î | \|v\| cos θ_x | (v · î) î |
| y-axis | v_y = v · ĵ | \|v\| cos θ_y | (v · ĵ) ĵ |
| z-axis | v_z = v · k̂ | \|v\| cos θ_z | (v · k̂) k̂ |

$$
\begin{gathered}\mathbf{v}=(\mathbf{v}\cdot\hat{\boldsymbol\imath})\,\hat{\boldsymbol\imath}+(\mathbf{v}\cdot\hat{\boldsymbol\jmath})\,\hat{\boldsymbol\jmath}+(\mathbf{v}\cdot\hat{\mathbf k})\,\hat{\mathbf k}\\ \cos^2\theta_x+\cos^2\theta_y+\cos^2\theta_z=1\end{gathered}
$$

Choose **All three axes** in the figure. The last readout stays at 1.000 whatever vector you pick.

## 5. Worked examples

### Example A: projection in 2D

Let A = 3î + 4ĵ and B = 5î (so |B| = 5).

1. Dot product: A · B = (3)(5) + (4)(0) = 15.
2. Scalar projection of A on B: comp_B A = (A · B) / |B| = 15 / 5 = 3.
3. Vector projection: proj_B A = (15 / 25)(5î) = 3î.

In the 2D view, set |A| = 5, θ = 53° and |B| = 5. The shadow comes out at 3.01, because 53° is a rounded value of the angle of 3î + 4ĵ.

### Example B: direction angles in 3D

Take v = 2î + 3ĵ + 6k̂. Its magnitude is |v| = √(2² + 3² + 6²) = √49 = 7.

1. x-component and angle: v_x = v · î = 2, so cos θ_x = 2/7 and θ_x = arccos(2/7) ≈ 73.4°.
2. z-component and angle: v_z = v · k̂ = 6, so cos θ_z = 6/7 and θ_z = arccos(6/7) ≈ 31.0°.

This is the figure's starting vector. Switch between the x- and z-axis to read off both angles.

> **Physical application (mechanical work):** in mechanics, work is W = F · d = |F| |d| cos θ. Only the part of the force F along the displacement d transfers energy. A force perpendicular to the motion (θ = 90°) does no work.
