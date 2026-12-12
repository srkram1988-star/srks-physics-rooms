---
title: "Multiplication with a Scalar"
date: 2026-12-12
order: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.1.1 (vector operations, part ii) and section 1.1.2 (rule ii). This note explains the ideas in my own words.

## 1. What it means

Multiplying a vector **A** by an ordinary number (a **scalar**) a gives a new vector, written a**A**. The scalar changes only the **length** of **A**, and possibly turns it round. The line along which **A** points stays the same.

- **a > 1:** a**A** points the same way as **A** and is longer. 2**A** is twice as long.
- **0 < a < 1:** a**A** points the same way and is shorter. ½**A** is half as long.
- **a = 0:** 0**A** = **0**, the zero vector. It has no length and no direction.
- **a < 0:** a**A** points the **opposite** way, with length |a| times |**A**|. In particular, (−1)**A** = −**A**.

In every case the length of the new vector is

$$
|aA| = |a| |A|
$$

Move the scalar a in the window below and watch a**A** (gold when a is positive, red when it is negative) slide along the dashed line of **A**.

[[sim:vecscale]]

## 2. Everyday physics examples

- **Newton's second law:** **F** = m**a**. The mass m is a positive scalar, so the force points the same way as the acceleration and is m times as large.
- **Force on a charge:** **F** = q**E**. A positive charge is pushed along the field. A negative charge (q < 0) is pushed **against** it. The minus sign in q reverses the direction, exactly as a negative scalar does in the window.
- **Momentum:** **p** = m**v**, with the same direction as the velocity.
- **Unit vector:** Â = (1/|**A**|) **A** is just **A** multiplied by the scalar 1/|**A**|. It keeps the direction and has its length set to 1.

## 3. Rules it obeys

Multiplication by a scalar works well with vector addition:

$$
a(A + B) = aA + aB        (distributive over vector addition)
(a + b)A = aA + bA        (distributive over scalar addition)
a(bA) = (ab)A             (associative)
1A = A
$$

Choose **"a(A + B) = aA + aB"** in the window. Scaling the sum gives exactly the same arrow as scaling **A** and **B** first and then adding them. Geometrically, the whole triangle **A**, **B**, **A** + **B** is simply enlarged (or reversed) by the factor a.

## 4. In component form

If **A** = A_x x̂ + A_y ŷ + A_z ẑ, then

$$
aA = (aA_x) x̂ + (aA_y) ŷ + (aA_z) ẑ
$$

**Rule: to multiply a vector by a scalar, multiply every component by it.** Choose **"aA in components"** in the window to see each component grow or shrink by the same factor a.

### Worked example

Let **A** = 2x̂ − ŷ + 2ẑ, so |**A**| = √(4 + 1 + 4) = 3.

1. 3**A** = 6x̂ − 3ŷ + 6ẑ, with length 3 × 3 = 9.
2. −2**A** = −4x̂ + 2ŷ − 4ẑ, with length 2 × 3 = 6, pointing opposite to **A**.
3. (1/3)**A** = (2/3)x̂ − (1/3)ŷ + (2/3)ẑ. This is the unit vector Â, with length 1.

> **Do not confuse** multiplying a vector by a scalar (the result is a vector) with the dot product of two vectors (the result is a scalar). Here only one vector is involved.
