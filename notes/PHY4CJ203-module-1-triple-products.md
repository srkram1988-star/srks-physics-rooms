---
title: "Triple Products"
date: 2026-12-12
order: 6
unit: 1
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.1.3 (Eqs. 1.15 to 1.18). This note explains the ideas in my own words.

The cross product of two vectors is itself a vector. So we can take it one step further and combine it with a **third** vector, either with a dot or with another cross. This gives the two **triple products**:

- **Scalar triple product:** **A** · (**B** × **C**). The answer is a number.
- **Vector triple product:** **A** × (**B** × **C**). The answer is a vector.

## 1. The scalar triple product

First form **B** × **C**, then dot the result with **A**:

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=|\mathbf{A}|\,|\mathbf{B}\times\mathbf{C}|\cos\theta
$$

Here θ is the angle between **A** and the vector **B** × **C**.

### What it means: the volume of a box

Place **A**, **B** and **C** tail to tail. Together they build a slanted box called a **parallelepiped**, the 3D version of a parallelogram.

- **B** and **C** form the **base**. From the cross product note, the area of this base is |**B** × **C**|, and **B** × **C** points straight out of it.
- The **height** of the box is how far **A** reaches along that perpendicular direction: h = |**A**| cos θ.

Volume = base area × height, so

$$
|\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})|=|\mathbf{B}\times\mathbf{C}|\times|\mathbf{A}|\cos\theta=\text{volume of the parallelepiped formed by }\mathbf{A},\ \mathbf{B}\text{ and }\mathbf{C}
$$

The sign tells you which side of the base **A** lies on. It is positive when **A** is on the same side as **B** × **C** (θ < 90°), and negative when **A** is on the other side (θ > 90°).

Try it below. Choose **Base area and height** to see the base (gold) and the height (dashed). Tilt **A** and watch the volume change. At θ = 90°, **A** lies flat in the base and the box collapses.

[[sim:triplescalar]]

## 2. Order and sign

The box is the same box whichever face you call the base. That is why the three products below are all equal:

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=\mathbf{B}\cdot(\mathbf{C}\times\mathbf{A})=\mathbf{C}\cdot(\mathbf{A}\times\mathbf{B})
$$

Notice the pattern: the letters keep the same **cyclic order** A → B → C → A. Swapping any two letters reverses the direction of the cross product (since **B** × **C** = −**C** × **B**), so the "non-cyclic" products have the opposite sign:

$$
\mathbf{A}\cdot(\mathbf{C}\times\mathbf{B})=\mathbf{B}\cdot(\mathbf{A}\times\mathbf{C})=\mathbf{C}\cdot(\mathbf{B}\times\mathbf{A})=-\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})
$$

| Product | Order of letters | Value |
|---|---|---|
| A · (B × C), B · (C × A), C · (A × B) | Cyclic (A → B → C) | + V |
| A · (C × B), B · (A × C), C · (B × A) | Two letters swapped | − V |

In the window, compare the readouts **A · (B × C)** and **B · (C × A)** (always equal), and **A · (C × B)** (always the negative).

**The dot and the cross can trade places:** **A** · (**B** × **C**) = (**A** × **B**) · **C**. This follows directly from the cyclic rule.

**Brackets still matter:** (**A** · **B**) × **C** has no meaning. **A** · **B** is a number, and you cannot take the cross product of a number with a vector.

## 3. Matrix form of the scalar triple product

Write the three vectors as the rows of a 3 × 3 determinant, in order:

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=\begin{vmatrix}A_x & A_y & A_z\\ B_x & B_y & B_z\\ C_x & C_y & C_z\end{vmatrix}
$$

This is the cross-product determinant with the top row x̂, ŷ, ẑ replaced by the components of **A**. Dotting with **A** simply puts A_x, A_y and A_z in place of the unit vectors. Expand along the top row as before:

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=A_x\begin{vmatrix}B_y & B_z\\ C_y & C_z\end{vmatrix}-A_y\begin{vmatrix}B_x & B_z\\ C_x & C_z\end{vmatrix}+A_z\begin{vmatrix}B_x & B_y\\ C_x & C_y\end{vmatrix}
$$

Swapping two rows of a determinant changes its sign, which is the same sign rule as in section 2.

### 3.1 Zero scalar triple product means coplanar

> **Coplanar vectors:** if A · (B × C) = 0 for three non-zero vectors, the box has no volume, so A, B and C all lie in one plane. The converse is also true: three vectors in one plane always give zero.

This is the standard test for whether three vectors are coplanar. Set θ = 90° in the window above to see it.

## 4. The vector triple product

First form **B** × **C**, then cross the result with **A**. It does not need any new calculation, because it always reduces to dot products by the **BAC-CAB rule**:

$$
\mathbf{A}\times(\mathbf{B}\times\mathbf{C})=\mathbf{B}(\mathbf{A}\cdot\mathbf{C})-\mathbf{C}(\mathbf{A}\cdot\mathbf{B})
$$

The name helps you remember it: read the right-hand side as "**B**AC minus **C**AB".

### Why the result lies in the plane of B and C

**B** × **C** is perpendicular to the plane of **B** and **C**. Crossing it with **A** gives a vector perpendicular to **B** × **C**, so it must lie back in the plane of **B** and **C**. That is why the answer is a mixture of **B** and **C** only: some amount of **B** plus some amount of **C**. The BAC-CAB rule tells you exactly how much of each.

In the window below, B and C lie in the shaded floor. However you point **A**, the red arrow **A** × (**B** × **C**) stays in the floor: its z-readout is always 0. The thin arrows show the two pieces, B(A · C) and −C(A · B), adding up to it.

[[sim:triplevec]]

### The brackets matter

The cross product is **not associative**. Moving the brackets gives a completely different vector:

$$
(\mathbf{A}\times\mathbf{B})\times\mathbf{C}=-\mathbf{C}\times(\mathbf{A}\times\mathbf{B})=\mathbf{B}(\mathbf{A}\cdot\mathbf{C})-\mathbf{A}(\mathbf{B}\cdot\mathbf{C})
$$

This one lies in the plane of **A** and **B** instead. Choose **Compare with (A × B) × C** in the window to see the two results point in different directions.

## 5. Longer products

Any product with more cross products can be broken down by using the BAC-CAB rule again and again. You never need more than one cross product in each term. Two useful results (Griffiths Eq. 1.18):

$$
\begin{gathered}(\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D})=(\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D})-(\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C})\\ \mathbf{A}\times[\mathbf{B}\times(\mathbf{C}\times\mathbf{D})]=\mathbf{B}[\mathbf{A}\cdot(\mathbf{C}\times\mathbf{D})]-(\mathbf{A}\cdot\mathbf{B})(\mathbf{C}\times\mathbf{D})\end{gathered}
$$

A special case of the first one, with **C** = **A** and **D** = **B**, gives |**A** × **B**|² = A²B² − (**A** · **B**)², which is the same as sin²θ = 1 − cos²θ.

## 6. Physical significance

**Scalar triple product:**

- **Volume.** It gives the volume of any parallelepiped. For example, the volume of a crystal's unit cell with edge vectors **a**, **b** and **c** is |**a** · (**b** × **c**)|. The same idea gives the small volume elements used later in integration.
- **Coplanarity test.** It is zero exactly when three vectors lie in one plane. For example, this tells you whether three forces acting at a point lie in one plane.
- **Flux through a surface.** If a fluid moves with velocity **v**, the volume crossing a small parallelogram with sides **a** and **b** each second is **v** · (**a** × **b**). In electrodynamics, the flux of a field through a surface uses the same structure.
- **Torque about an axis.** The torque of a force **F** about an axis with unit vector n̂ is n̂ · (**r** × **F**).

**Vector triple product:**

- **Centripetal acceleration.** For a body turning with angular velocity **ω**, the acceleration is **ω** × (**ω** × **r**). See Example D.
- **Angular momentum of a spinning body.** Each piece contributes m **r** × (**ω** × **r**) = m[**ω** r² − **r**(**r** · **ω**)]. This is why **L** is not always parallel to **ω**.
- **Electrodynamics.** The same rule, applied to the operator ∇, gives ∇ × (∇ × **A**) = ∇(∇ · **A**) − ∇²**A**. You will meet this in section 1.2.6 and use it all through the course.

## 7. Worked examples

### Example A: volume of a box

Let **A** = x̂ + 2ŷ, **B** = ŷ + 3ẑ and **C** = 2x̂ + ẑ.

$$
\begin{aligned}\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})&=\begin{vmatrix}1&2&0\\0&1&3\\2&0&1\end{vmatrix}\\&=1\begin{vmatrix}1&3\\0&1\end{vmatrix}-2\begin{vmatrix}0&3\\2&1\end{vmatrix}+0\begin{vmatrix}0&1\\2&0\end{vmatrix}\\&=1(1-0)-2(0-6)+0\\&=13\end{aligned}
$$

So the box built on these three vectors has volume 13 cubic units. Check the cyclic rule: **B** · (**C** × **A**) is also 13, while **A** · (**C** × **B**) = −13.

### Example B: are three vectors coplanar?

Let **A** = x̂ + 2ŷ + 3ẑ, **B** = 4x̂ + 5ŷ + 6ẑ and **C** = 7x̂ + 8ŷ + 9ẑ.

$$
\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})=\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}=1(45-48)-2(36-42)+3(32-35)=-3+12-9=0
$$

The volume is zero, so the three vectors lie in one plane. Indeed, **C** = 2**B** − **A**.

### Example C: the BAC-CAB rule

Let **A** = 2x̂ + ŷ, **B** = x̂ + ẑ and **C** = ŷ + 2ẑ.

1. Directly: **B** × **C** = (0·2 − 1·1)x̂ + (1·0 − 1·2)ŷ + (1·1 − 0·0)ẑ = −x̂ − 2ŷ + ẑ. Then **A** × (**B** × **C**) = (1·1 − 0·(−2))x̂ + (0·(−1) − 2·1)ŷ + (2·(−2) − 1·(−1))ẑ = x̂ − 2ŷ − 3ẑ.
2. By BAC-CAB: **A** · **C** = 1 and **A** · **B** = 2, so **B**(1) − **C**(2) = (x̂ + ẑ) − (2ŷ + 4ẑ) = x̂ − 2ŷ − 3ẑ. ✓
3. Moving the brackets: (**A** × **B**) × **C** = **B**(**A** · **C**) − **A**(**B** · **C**) = (x̂ + ẑ) − 2(2x̂ + ŷ) = −3x̂ − 2ŷ + ẑ. This is a different vector.

The rule needed only two dot products, instead of two full cross products.

### Example D: centripetal acceleration

A body turns about the z-axis with angular velocity **ω** = ω ẑ. A point on it is at **r** = x x̂ + y ŷ + z ẑ. Its acceleration is

$$
\mathbf{a}=\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})=\boldsymbol{\omega}(\boldsymbol{\omega}\cdot\mathbf{r})-\mathbf{r}(\boldsymbol{\omega}\cdot\boldsymbol{\omega})=\omega^2z\,\zh-\omega^2(x\,\xh+y\,\yh+z\,\zh)=-\omega^2(x\,\xh+y\,\yh)
$$

The z parts cancel. What is left points straight towards the axis, with size ω² s, where s = √(x² + y²) is the distance from the axis. This is the familiar centripetal acceleration v²/s, since v = ωs.

> **Summary:** A · (B × C) is a number: the signed volume of the box on A, B and C. It is zero when the three vectors are coplanar. A × (B × C) is a vector in the plane of B and C, and the BAC-CAB rule B(A · C) − C(A · B) turns it into two dot products.
