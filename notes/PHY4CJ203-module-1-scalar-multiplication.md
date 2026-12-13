---
title: "Multiplication with a Scalar"
date: 2026-12-12
order: 3
unit: 1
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
|a\mathbf{A}|=|a|\,|\mathbf{A}|
$$

### The physical idea: a scalar changes the size, not the line

> **Multiplying a vector by a scalar changes how big the physical quantity is. It does not change the line it acts along.** When |a| > 1 the arrow gets longer, so the quantity is stronger, faster or farther. When |a| < 1 the arrow gets shorter. The arrow never tilts. A negative a only flips it to point the other way along the same line.

Some everyday pictures:

- **Driving faster.** A car moves north at 20 m/s, so its velocity is **v**. If the driver doubles the speed, the velocity becomes 2**v**. It still points north, but the arrow is twice as long. Halving the speed gives ½**v**, a shorter arrow pointing the same way.
- **Pulling harder.** You pull a box with a force **F** along a rope. Pulling three times as hard means a force of 3**F**. The rope, and so the direction, stays the same, while the arrow becomes three times as long.
- **Walking for longer.** At a constant velocity **v**, your displacement after t seconds is **d** = t**v**. Time is a scalar. As t grows, the displacement arrow simply stretches along the direction of motion.
- **More charge, more force.** In a field **E**, a charge q feels **F** = q**E**. Doubling the charge doubles the force without changing its direction. Changing the sign of q turns the force round.

In each case the scalar answers the question "how much?", and the vector it multiplies answers "which way?".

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
\begin{aligned}a(\mathbf{A}+\mathbf{B})&=a\mathbf{A}+a\mathbf{B}&&\text{(distributive over vector addition)}\\(a+b)\mathbf{A}&=a\mathbf{A}+b\mathbf{A}&&\text{(distributive over scalar addition)}\\a(b\mathbf{A})&=(ab)\mathbf{A}&&\text{(associative)}\\1\,\mathbf{A}&=\mathbf{A}\end{aligned}
$$

Choose **"a(A + B) = aA + aB"** in the window. Scaling the sum gives exactly the same arrow as scaling **A** and **B** first and then adding them. Geometrically, the whole triangle **A**, **B**, **A** + **B** is simply enlarged (or reversed) by the factor a.

## 4. In component form

If **A** = A_x x̂ + A_y ŷ + A_z ẑ, then

$$
a\mathbf{A}=(aA_x)\,\xh+(aA_y)\,\yh+(aA_z)\,\zh
$$

**Rule: to multiply a vector by a scalar, multiply every component by it.** Choose **"aA in components"** in the window to see each component grow or shrink by the same factor a.

### Worked example

Let **A** = 2x̂ − ŷ + 2ẑ, so |**A**| = √(4 + 1 + 4) = 3.

1. 3**A** = 6x̂ − 3ŷ + 6ẑ, with length 3 × 3 = 9.
2. −2**A** = −4x̂ + 2ŷ − 4ẑ, with length 2 × 3 = 6, pointing opposite to **A**.
3. (1/3)**A** = (2/3)x̂ − (1/3)ŷ + (2/3)ẑ. This is the unit vector Â, with length 1.

> **Do not confuse** multiplying a vector by a scalar (the result is a vector) with the dot product of two vectors (the result is a scalar). Here only one vector is involved.
