---
title: "Vectors: The Concept and Why We Need Them"
date: 2026-12-12
order: 1
---

Reference: Griffiths, *Introduction to Electrodynamics*, sections 1.1.1, 1.1.2 and 1.1.5. This note explains the ideas in my own words. Read the textbook alongside it.

## 1. Where ordinary numbers fail

Suppose you cycle 6 km east and then 8 km north. You have pedalled 14 km. But how far are you from where you started? The answer is 10 km, not 14 (a 6-8-10 right triangle).

Ordinary arithmetic gave the wrong answer because it ignored **direction**. The two stretches pointed different ways, so they cannot simply be added like two amounts of money. Many physical quantities behave like this, and we need a different kind of arithmetic for them. That arithmetic is **vector algebra**.

## 2. Scalars and vectors

- A **scalar** has only a size (a number with a unit). Examples are mass, charge, temperature, energy and electric potential.
- A **vector** has a size (its **magnitude**) *and* a **direction**. Examples are displacement, velocity, acceleration, force, momentum, and the electric and magnetic fields **E** and **B**.

| Quantity | Scalar or vector? | Why |
|---|---|---|
| Distance travelled (14 km) | Scalar | Only "how much" |
| Displacement (10 km, north-east-ish) | Vector | "How much" and "which way" |
| Speed | Scalar | Size of the velocity only |
| Velocity | Vector | Speed with a direction |
| Charge q | Scalar | Can be + or −, but has no direction |
| Electric field **E** | Vector | Pushes a charge in a definite direction |
| Electric potential V | Scalar | One number at each point |

> A minus sign does not make something a vector. Charge can be negative, but it does not point anywhere.

## 3. How we write and draw vectors

- In print, a vector is written in **bold** (**A**) and in handwriting with an arrow on top. Its magnitude is written |**A**| or just A.
- In a diagram, a vector is an **arrow**: its length shows the magnitude and the arrowhead shows the direction.
- **−A** has the same length as **A** but points the opposite way.
- A **unit vector** has length 1 and only carries a direction. It is written with a hat: â = **A**/A.
- A vector has **no fixed location**. Sliding an arrow to a new place without changing its length or direction gives the *same* vector. A step of 2 m to the north is the same displacement whether you take it in the classroom or in the corridor.

## 4. Why physics needs vectors

1. **Direction changes the result.** Two equal forces pulling in opposite directions cancel. The same two forces pulling in the same direction double. Numbers alone cannot capture this. Vectors combine by the head-to-tail (parallelogram) rule, which gets it right automatically.
2. **One equation instead of three.** Newton's second law **F** = m**a** is a single vector equation. Written without vectors, it becomes three separate equations: F_x = ma_x, F_y = ma_y and F_z = ma_z. Vectors keep the physics short and readable.
3. **The laws do not depend on how you draw your axes.** Where you put the x-axis is your own choice, and nature does not care about it. A law written in vector form, such as **F** = m**a**, is true in every set of axes. This is the deepest reason physicists insist on vectors.
4. **Fields are vectors at every point.** Electrodynamics is about the fields **E** and **B**, which give an arrow at every point in space. To describe how these arrows spread out (divergence) and swirl (curl), we first need vector algebra. Everything else in this course is built on it.

Try the head-to-tail rule below. Set **Show** to "A + B" and turn B until it points opposite to A. The sum becomes shorter than either vector.

[[sim:vecalg mode=sum]]

## 5. Representing a vector: the component form

An arrow drawn on paper is fine for a picture, but to calculate we need numbers. We get them by setting up three perpendicular axes x, y and z and placing a **unit vector** along each one:

- x̂ points along the x-axis, ŷ along the y-axis and ẑ along the z-axis.
- Each has length 1 (|x̂| = |ŷ| = |ẑ| = 1), and each is perpendicular to the other two.

Any vector **A** can then be reached in three steps along these directions. Go A_x units along x̂, then A_y units along ŷ, then A_z units along ẑ:

$$
A = A_x x̂ + A_y ŷ + A_z ẑ
$$

This is the **component form** of **A**. The numbers A_x, A_y and A_z are its **components**. Build a vector below and watch the three steps join head to tail to make **A**.

[[sim:veccomp]]

What the window shows:

- **Each term is a vector.** A_x x̂ is a vector of length |A_x| along the x-axis (gold). A_y ŷ and A_z ẑ are the green and violet steps.
- **The order does not matter.** The three steps can be taken in any order and always end at the tip of **A**, because vector addition is commutative.
- **A component can be negative.** A negative A_x means the gold step points back along −x. Try it.
- **A is the diagonal of a box.** Choose "Box" to see a rectangular box with sides A_x, A_y and A_z. **A** runs corner to corner along its diagonal.
- **A component is a projection.** Each component is the shadow of **A** on that axis: A_x = **A** · x̂, A_y = **A** · ŷ and A_z = **A** · ẑ. (See the note on the dot product.)

### Length and direction from the components

Applying Pythagoras twice to the box gives the length of **A**:

$$
|A| = √(A_x² + A_y² + A_z²)
$$

Dividing **A** by its length leaves only its direction. This is the **unit vector** along **A**:

$$
Â = A / |A| = (A_x x̂ + A_y ŷ + A_z ẑ) / |A|
$$

### Why the component form is so useful

Once a vector is written in components, the vector operations become ordinary arithmetic on the numbers:

| Operation | In component form |
|---|---|
| Add **A** + **B** | (A_x + B_x) x̂ + (A_y + B_y) ŷ + (A_z + B_z) ẑ |
| Multiply by a number c | (cA_x) x̂ + (cA_y) ŷ + (cA_z) ẑ |
| Length \|**A**\| | √(A_x² + A_y² + A_z²) |
| Dot product **A** · **B** | A_xB_x + A_yB_y + A_zB_z |

### Worked example

Let **A** = 3x̂ + 4ŷ + 12ẑ.

1. Components: A_x = 3, A_y = 4, A_z = 12.
2. Length: |**A**| = √(9 + 16 + 144) = √169 = 13.
3. Unit vector: Â = (3x̂ + 4ŷ + 12ẑ)/13. Its length is 1, as it should be.

In the window, set A_x = 3, A_y = 4 and A_z = 0 first. You get the familiar 3-4-5 triangle on the floor, with |**A**| = 5.
