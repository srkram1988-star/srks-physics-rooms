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

## 5. Vectors in components

Choose three perpendicular axes x, y and z, with unit vectors x̂, ŷ and ẑ along them. Any vector can then be built from three pieces along these axes:

$$
A = A_x x̂ + A_y ŷ + A_z ẑ
$$

The numbers A_x, A_y and A_z are the **components** of **A**. Geometrically, each one is the projection of **A** on an axis: A_x = **A** · x̂, and so on (see the note on the dot product). Once you have components, the operations become simple rules:

- **Add vectors:** add the matching components.
- **Multiply by a number:** multiply every component by it.
- **Find the length:** use Pythagoras in 3D,

$$
A = √(A_x² + A_y² + A_z²)
$$

## 6. What really makes something a vector

"Magnitude and direction" is a good first definition, but it hides a question: what exactly is a direction? A sharper test is this.

> A vector is a quantity whose components change in a definite way when you rotate the axes, while the arrow itself stays the same.

Here is an example that looks like a vector but is not one. Write a student's marks as (Physics, Maths, Chemistry) = (78, 85, 70). The list has three numbers, and you can add two such lists entry by entry. But "turning the axes" makes no sense here: no rotation mixes Physics marks into Maths marks. The list has no direction in space, so it is **not** a vector in the physicist's sense.

A real vector passes the test. Turn the axes by an angle φ about the z-axis. The new components are mixtures of the old ones:

$$
A_x′ = A_x cos φ + A_y sin φ
A_y′ = −A_x sin φ + A_y cos φ
$$

The length √(A_x′² + A_y′²) still comes out the same, because the arrow has not moved. Only our description of it has changed. See it below.

[[sim:vecrot]]

This test will matter soon. The gradient ∇T looks like a list of three derivatives, and the transformation rule is how we show that it really is a vector.

## 7. Common mistakes

- Adding magnitudes directly: |**A** + **B**| equals |**A**| + |**B**| only when the two vectors point the same way.
- Forgetting the direction of a force or field when writing the answer. A vector answer needs both a magnitude and a direction, or all its components.
- Treating a scalar with a sign (charge, work, potential) as a vector.
- Writing **A** = 5 when you mean |**A**| = 5.

## 8. Quick check

1. A boat heads north at 4 m/s across a river that flows east at 3 m/s. What is its speed over the ground? *(5 m/s)*
2. Is electric current I a vector? *(No. Current in a wire has a sense along the wire, but currents do not add by the vector rule at a junction. Current density* **J** *is a vector.)*
3. **A** = 2x̂ − 3ŷ + 6ẑ. Find |**A**| and the unit vector â. *(|**A**| = 7, â = (2x̂ − 3ŷ + 6ẑ)/7)*
4. In the simulator above, what angle φ makes A_y′ = 0? *(φ equal to the direction of A)*
