---
title: "Electrostatics: The Basic Problem and Superposition"
date: 2026-12-14
order: 1
unit: 5
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.1.1 (Figs. 2.1 and 2.2). This note explains the ideas in my own words.

## 1. The one question electrodynamics asks

All of electrodynamics grows out of one simple-sounding question. Some electric charges q₁, q₂, q₃, … are placed somewhere. We call them the **source charges**. Another charge Q, the **test charge**, is brought near them. **What force do the source charges exert on Q?**

If we know the force, Newton's second law F = m a tells us how Q moves. So the whole job is: *given where the source charges are, find the force on Q, and from it the path of Q.*

This is exactly how mechanics works with gravity. The Sun, Jupiter and the other planets are the "sources", a satellite is the "test body", and once we know the total gravitational force on the satellite, F = m a gives its orbit.

## 2. The principle of superposition

The question becomes much easier because of the **principle of superposition**:

> The force between any two charges is not affected at all by the presence of other charges.

So we can find the force on Q one source at a time:

1. Find **F₁**, the force on Q from q₁ alone (pretend the others are not there).
2. Find **F₂**, the force from q₂ alone, and so on.
3. Add all of them **as vectors**:

$$
\mathbf{F}=\mathbf{F}_1+\mathbf{F}_2+\mathbf{F}_3+\cdots=\sum_{i}\mathbf{F}_i
$$

This means that once we know the force from **one** point charge on Q, we can, in principle, handle any number of charges: just repeat the same calculation and add.

### Physical meaning

Superposition says the charges do not "interfere" with each other's pull. Charge q₂ does not weaken or strengthen the force of q₁ on Q; it simply adds its own force. In mechanics the same thing happens with springs and with gravity. Two springs pulling on a block each give their own force, and the block feels the vector sum. The Moon's pull on the Earth does not change because the Sun is also pulling.

### It is an experimental fact, not a logical necessity

Superposition may look obvious, but nature did not have to be this way. Suppose the force were proportional to the **square** of the total source charge. Then two charges together would give

$$
(q_1+q_2)^2=q_1^2+q_2^2+2q_1q_2\neq q_1^2+q_2^2
$$

The extra "cross term" 2q₁q₂ would mean that the force of two charges together is **not** the sum of their separate forces. Superposition holds for electric forces because experiments show it does.

> **SRK's tip:** Add the forces as **vectors**, never just their sizes. |F₁ + F₂| is usually smaller than |F₁| + |F₂|; the two are equal only when the forces point the same way.

[[sim:superpose]]

## 3. Why the general problem is hard

Why not just write down the force of one charge q on Q and be done? Because, in general, that force depends on:

- the **separation** 𝓇 between q and Q,
- the **velocities** of both charges, and
- the **acceleration** of q.

Worse, it is not where q is *now* that matters. Electromagnetic "news" travels at the speed of light c, so Q feels the position, velocity and acceleration that q had at an **earlier time**, when the signal left q. (Griffiths gives this full formula only in Chapter 10.)

So we build up the theory in stages. The first stage is the simplest special case.

## 4. Electrostatics

**Electrostatics** is the case in which all the **source charges are at rest**. The test charge Q may move.

With the sources at rest there is no velocity, no acceleration and no delay to worry about. The force then depends only on where the charges are, and it is given by Coulomb's law (next note). Everything in this module is built from just two inputs:

1. **Coulomb's law**: the force of one point charge on another.
2. **The principle of superposition**: forces from many charges add as vectors.

> **SRK's tip:** "Static" refers to the **sources**, not to Q. A test charge flying through the field of fixed charges is still an electrostatics problem.

## 5. Worked example: three source charges

Three source charges sit in the xy plane: q₁ = +3 μC at (−1.1, −0.6) m, q₂ = −2 μC at (1.1, −0.7) m and q₃ = +2 μC at (0.1, 1.1) m. A test charge Q = +1 μC is at P = (0.2, 0.3) m. Find the net force on Q.

**Step 1: one source at a time.** For each source, find the separation vector from the source to P, its length and the size kqQ/𝓇² (with k = 8.99 × 10⁹ N m²/C²):

| Source | 𝓇 = P − source (m) | 𝓇 (m) | Size kqQ/𝓇² (N) | Direction |
|---|---|---|---|---|
| q₁ = +3 μC | (1.3, 0.9) | 1.581 | 0.0108 | away from q₁ |
| q₂ = −2 μC | (−0.9, 1.0) | 1.345 | 0.00993 | towards q₂ |
| q₃ = +2 μC | (0.1, −0.8) | 0.806 | 0.0277 | away from q₃ |

**Step 2: write each force in components** (size × unit vector 𝓇̂, with the sign of qQ):

$$
\begin{aligned}
\mathbf{F}_1&=+0.0108\,\frac{(1.3,\,0.9)}{1.581}=(0.00887,\ 0.00614)\ \text{N}\\
\mathbf{F}_2&=-0.00993\,\frac{(-0.9,\,1.0)}{1.345}=(0.00664,\ -0.00738)\ \text{N}\\
\mathbf{F}_3&=+0.0277\,\frac{(0.1,\,-0.8)}{0.806}=(0.00343,\ -0.0274)\ \text{N}
\end{aligned}
$$

**Step 3: add the vectors.**

$$
\mathbf{F}=(0.0189,\ -0.0287)\ \text{N},\qquad |\mathbf{F}|=0.0344\ \text{N}
$$

Notice that |F₁| + |F₂| + |F₃| = 0.0484 N, which is **not** the answer. The panel above starts with exactly these charges. Choose "add tip to tail" to see the three arrows joined into the gold resultant.

## 6. Summary

> **Summary:** Source charges are given; the test charge's motion is wanted. By superposition, the force on Q is the vector sum of the forces from each source alone. In general the force depends on velocities, accelerations and a time delay, so we start with **electrostatics**: source charges at rest. Then Coulomb's law plus superposition is all the physics we need.
