---
title: "Cross Product of Vectors"
date: 2026-12-12
order: 5
unit: 1
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.1.1 (vector operations, part iv) and section 1.1.2 (Eqs. 1.12 to 1.14). This note explains the ideas in my own words.

The **cross product** (also called the **vector product**) combines two vectors **A** and **B** into a **new vector**, written **A** × **B**. The dot product tells us how much two vectors point *along* each other, and the answer is a number. The cross product tells us how much they point *across* each other, and the answer is a vector perpendicular to both.

## 1. Geometric definition

For two vectors **A** and **B** with an angle θ between them (0° ≤ θ ≤ 180°), placed tail to tail:

$$
\mathbf{A}\times\mathbf{B}=|\mathbf{A}|\,|\mathbf{B}|\sin\theta\;\hat{\mathbf n}
$$

- **Magnitude:** |**A** × **B**| = AB sin θ.
- **Direction:** n̂ is a unit vector **perpendicular to the plane** that contains **A** and **B**.

There are two directions perpendicular to a plane, one on each side. The **right-hand rule** picks one of them: point the fingers of your right hand along **A**, then curl them (through the smaller angle) towards **B**. Your thumb then points along **A** × **B**.

## 2. Meaning of the magnitude: an area

**A** and **B** are two sides of a parallelogram. Its base is |**A**| and its height is |**B**| sin θ, so

$$
|\mathbf{A}\times\mathbf{B}|=|\mathbf{A}|\,(|\mathbf{B}|\sin\theta)=\text{area of the parallelogram formed by }\mathbf{A}\text{ and }\mathbf{B}
$$

The cross product is therefore an **area with a direction**. Its length is the area, and it points straight out of the surface.

Try it below. The shaded parallelogram is spanned by **A** and **B**, and the gold arrow is **A** × **B**. Use **Tilt the plane** and drag the picture to see that **A** × **B** always stays perpendicular to the plane.

[[sim:crossprod]]

## 3. Effect of the angle θ

The size of the cross product depends on sin θ, so it behaves opposite to the dot product:

| Angle θ | Alignment | Parallelogram | \|A × B\| |
|---|---|---|---|
| 0° | Parallel | Flattened to a line, no area | 0 |
| 0° < θ < 90° | Partly aligned | Grows as θ increases | Between 0 and AB |
| 90° | Perpendicular | A rectangle, largest area | Largest: AB |
| 90° < θ < 180° | Partly opposed | Shrinks again | Between 0 and AB |
| 180° | Anti-parallel | Flattened again | 0 |

In particular, **A** × **A** = **0** for any vector **A**. Two parallel vectors always have a zero cross product.

### 3.1 Zero cross product means parallel

> **Parallel vectors:** if the cross product of two **non-zero** vectors **A** and **B** is zero, the vectors are parallel. The angle between them is θ = 0°.

Why this works: |A × B| = |A| |B| sin θ. If both vectors are non-zero, then |A| and |B| are not zero, so the only way the cross product can be zero is sin θ = 0. Between 0° and 180°, that happens at θ = 0°, when the vectors point the same way. It also happens at θ = 180°, when they point in exactly opposite directions (anti-parallel). Both cases lie along the same line, so they are often grouped together as "parallel". The rule also works the other way round: if two vectors are parallel, their cross product is zero.

The words "non-zero" matter. The zero vector gives a cross product of **0** with every vector, but it has no direction, so it makes no sense to call it parallel to anything.

**Examples:**

1. Any vector with itself: x̂ × x̂ = 0, and **A** × **A** = **0** in general, since θ = 0°.
2. Let **A** = x̂ + 2ŷ + 3ẑ and **B** = 2x̂ + 4ŷ + 6ẑ = 2**A**. Then **A** × **B** = (2·6 − 3·4)x̂ + (3·2 − 1·6)ŷ + (1·4 − 2·2)ẑ = 0x̂ + 0ŷ + 0ẑ = **0**. Neither vector is zero, so they are parallel (θ = 0°).
3. Let **A** = 2x̂ − ŷ and **B** = −4x̂ + 2ŷ = −2**A**. Then the z-component is (2)(2) − (−1)(−4) = 4 − 4 = 0, and the other two components are 0 as well, so **A** × **B** = **0**. Here **B** points the opposite way, so θ = 180° (anti-parallel).

This gives a quick test for parallel vectors: one vector is a multiple of the other exactly when their cross product is zero. In the window above, set θ = 0° (or 180°): the parallelogram flattens to a line and the |**A** × **B**| readout drops to 0.

## 4. Properties

- **Order matters (anticommutative):** **B** × **A** = −(**A** × **B**). Curling from **B** to **A** turns your hand over, so the thumb points the other way. In the window, choose **"A × B and B × A"**.
- **Distributive:** **A** × (**B** + **C**) = **A** × **B** + **A** × **C**.
- **Scalars come out:** (a**A**) × **B** = a(**A** × **B**).
- **Not associative:** (**A** × **B**) × **C** is in general **not** equal to **A** × (**B** × **C**). The brackets matter.
- **Perpendicular to both:** **A** · (**A** × **B**) = 0 and **B** · (**A** × **B**) = 0. The last readout in the window always shows 0.

## 5. Cross products of the unit vectors

For the unit vectors of a right-handed coordinate system:

$$
\begin{gathered}\xh\times\xh=\yh\times\yh=\zh\times\zh=\mathbf{0}\\ \xh\times\yh=\zh,\quad \yh\times\zh=\xh,\quad \zh\times\xh=\yh\\ \yh\times\xh=-\zh,\quad \zh\times\yh=-\xh,\quad \xh\times\zh=-\yh\end{gathered}
$$

An easy way to remember this: go round the cycle **x → y → z → x**. Going forwards gives a plus sign, and going backwards gives a minus sign.

## 6. Component form

Write **A** = A_x x̂ + A_y ŷ + A_z ẑ and **B** = B_x x̂ + B_y ŷ + B_z ẑ. Multiply out using the unit-vector table above:

$$
\mathbf{A}\times\mathbf{B}=(A_yB_z-A_zB_y)\,\xh+(A_zB_x-A_xB_z)\,\yh+(A_xB_y-A_yB_x)\,\zh
$$

These nine products are easy to mix up. Section 7 gives a neat way to set out the same calculation.

## 7. Matrix form of A × B

### (a) As a 3 × 3 determinant

Write the unit vectors in the top row, the components of **A** in the middle row and the components of **B** in the bottom row:

$$
\mathbf{A}\times\mathbf{B}=\begin{vmatrix}\xh&\yh&\zh\\A_x&A_y&A_z\\B_x&B_y&B_z\end{vmatrix}
$$

**Step 1: expand along the top row.** Each unit vector multiplies the small 2 × 2 determinant left over when you cover up its row and its column. The signs go **+ − +** across the top row.

$$
\mathbf{A}\times\mathbf{B}=\xh\begin{vmatrix}A_y&A_z\\B_y&B_z\end{vmatrix}-\yh\begin{vmatrix}A_x&A_z\\B_x&B_z\end{vmatrix}+\zh\begin{vmatrix}A_x&A_y\\B_x&B_y\end{vmatrix}
$$

**Step 2: work out each 2 × 2 determinant.** Multiply down the main diagonal and subtract the product of the other diagonal:

$$
\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc
$$

**Step 3: collect the terms.**

$$
\mathbf{A}\times\mathbf{B}=\xh\,(A_yB_z-A_zB_y)-\yh\,(A_xB_z-A_zB_x)+\zh\,(A_xB_y-A_yB_x)
$$

This is exactly the component form of section 6. The minus sign in front of ŷ simply turns (A_xB_z − A_zB_x) into (A_zB_x − A_xB_z).

**Worked example.** For **A** = x̂ + 2ŷ + 3ẑ and **B** = 4x̂ + 5ŷ + 6ẑ:

$$
\begin{aligned}\mathbf{A}\times\mathbf{B}&=\begin{vmatrix}\xh&\yh&\zh\\1&2&3\\4&5&6\end{vmatrix}\\&=\xh\begin{vmatrix}2&3\\5&6\end{vmatrix}-\yh\begin{vmatrix}1&3\\4&6\end{vmatrix}+\zh\begin{vmatrix}1&2\\4&5\end{vmatrix}\\&=\xh\,(12-15)-\yh\,(6-12)+\zh\,(5-8)\\&=-3\,\xh+6\,\yh-3\,\zh\end{aligned}
$$

### (b) As a matrix times a column

The same result can be written as a matrix acting on **B**. Build a 3 × 3 matrix from the components of **A** (zeros on the diagonal, and each entry the negative of its mirror image), then multiply it by **B** written as a column:

$$
\mathbf{A}\times\mathbf{B}=\begin{bmatrix}0&-A_z&A_y\\A_z&0&-A_x\\-A_y&A_x&0\end{bmatrix}\begin{bmatrix}B_x\\B_y\\B_z\end{bmatrix}=\begin{bmatrix}A_yB_z-A_zB_y\\A_zB_x-A_xB_z\\A_xB_y-A_yB_x\end{bmatrix}
$$

Each row of the matrix times the column gives one component of **A** × **B**. For the same **A** = (1, 2, 3) and **B** = (4, 5, 6):

$$
\mathbf{A}\times\mathbf{B}=\begin{bmatrix}0&-3&2\\3&0&-1\\-2&1&0\end{bmatrix}\begin{bmatrix}4\\5\\6\end{bmatrix}=\begin{bmatrix}0-15+12\\12+0-6\\-8+5+0\end{bmatrix}=\begin{bmatrix}-3\\6\\-3\end{bmatrix}
$$

Both methods give **A** × **B** = −3x̂ + 6ŷ − 3ẑ.

## 8. Worked examples

### Example A: two vectors in a plane

Let **A** = 2x̂ and **B** = 3ŷ (perpendicular, θ = 90°).

1. Geometric form: |**A** × **B**| = (2)(3) sin 90° = 6. By the right-hand rule (x towards y), it points along +ẑ. So **A** × **B** = 6ẑ.
2. Component check: (0·0 − 0·3)x̂ + (0·0 − 2·0)ŷ + (2·3 − 0·0)ẑ = 6ẑ.
3. Reversed order: **B** × **A** = −6ẑ.

In the window, set |**A**| = 2, |**B**| = 1.5 and θ = 90°. The area readout gives 2 × 1.5 = 3.00, the largest possible for these lengths, and the gold arrow points straight up the z-axis.

### Example B: a general 3D case

Let **A** = x̂ + 2ŷ + 3ẑ and **B** = 4x̂ + 5ŷ + 6ẑ.

1. x-component: A_yB_z − A_zB_y = (2)(6) − (3)(5) = −3.
2. y-component: A_zB_x − A_xB_z = (3)(4) − (1)(6) = 6.
3. z-component: A_xB_y − A_yB_x = (1)(5) − (2)(4) = −3.

So **A** × **B** = −3x̂ + 6ŷ − 3ẑ. Check that it is perpendicular to **A**: **A** · (**A** × **B**) = −3 + 12 − 9 = 0. ✓

> **Physical applications:** the cross product appears wherever something turns or curves. Torque: **τ** = **r** × **F**. Angular momentum: **L** = **r** × **p**. The magnetic force on a moving charge: **F** = q**v** × **B**. That last one is central to Electrodynamics I: a magnetic field pushes a charge sideways, perpendicular to its velocity, so the magnetic force does no work.
