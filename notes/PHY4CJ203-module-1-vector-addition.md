---
title: "Vector Addition"
date: 2026-12-12
order: 2
unit: 1
---

Reference: Griffiths, *Introduction to Electrodynamics*, sections 1.1.1 (vector operations, part i) and 1.1.2 (rule i). This note explains the ideas in my own words.

## 1. Why vectors need their own rule for adding

Walk 6 km east and then 8 km north. You have covered 14 km, but you are only 10 km from where you started. If we simply added the two numbers, we would get the wrong answer, because the two steps point in different directions. Displacements, and all other vectors, have to be added in a way that takes direction into account. The rule comes straight from combining two displacements, one after the other.

## 2. The head-to-tail rule

To add **B** to **A**:

1. Draw **A**.
2. Slide **B**, without turning or stretching it, so that its **tail** sits on the **head** of **A**.
3. The sum **A** + **B** is the arrow that runs from the **tail of A** to the **head of B**.

This works because a vector has no fixed location (see the note on vectors). We may move **B** anywhere, as long as its length and direction stay the same.

[[sim:vecadd]]

Things to notice in the window:

- The length of the sum depends on the angle between the vectors. It is largest when **A** and **B** point the same way, where |**A** + **B**| = |**A**| + |**B**|. It is smallest when they point in opposite directions, where |**A** + **B**| = ||**A**| − |**B**||.
- For every other angle, |**A** + **B**| is **less** than |**A**| + |**B**|. Compare the two boxes in the readout. This is the triangle inequality: one side of a triangle is never longer than the other two together.

## 3. Order does not matter (commutative law)

$$
\mathbf{A}+\mathbf{B}=\mathbf{B}+\mathbf{A}
$$

Going 6 km east and then 8 km north takes you to the same place as going 8 km north and then 6 km east. In the window, choose **"A + B and B + A"**. The two routes form the two halves of a **parallelogram**, and they end at the same corner. That is why this is also called the **parallelogram law**: the sum is the diagonal of the parallelogram whose sides are **A** and **B**.

## 4. Grouping does not matter (associative law)

$$
(\mathbf{A}+\mathbf{B})+\mathbf{C}=\mathbf{A}+(\mathbf{B}+\mathbf{C})
$$

When adding three or more vectors, you can add any two first. Placing all of them head to tail in a chain gives the same final arrow whichever pair you combine first. The sum runs from the tail of the first vector to the head of the last.

## 5. Subtracting a vector

**−B** has the same length as **B** but points the opposite way. Subtracting **B** means adding **−B**:

$$
\mathbf{A}-\mathbf{B}=\mathbf{A}+(-\mathbf{B})
$$

Choose **"A − B"** in the window. **−B** (red) is attached to the head of **A**, and the result runs from the tail of **A** to its head. A useful check: **A** − **B** is the arrow that goes from the head of **B** to the head of **A** when both start at the same point.

## 6. Adding in component form

The arrow picture is the meaning of addition. For calculation, components are much easier. If

$$
\mathbf{A}=A_x\,\xh+A_y\,\yh+A_z\,\zh\qquad\text{and}\qquad\mathbf{B}=B_x\,\xh+B_y\,\yh+B_z\,\zh
$$

then

$$
\mathbf{A}+\mathbf{B}=(A_x+B_x)\,\xh+(A_y+B_y)\,\yh+(A_z+B_z)\,\zh
$$

**Rule: to add vectors, add the matching components.** Choose **"Adding components"** in the window. The x-steps of **A** and **B** add up to the x-step of the sum, and the same happens along y.

### Worked example

Let **A** = 3x̂ + 2ŷ − ẑ and **B** = x̂ − 4ŷ + 5ẑ.

1. **A** + **B** = (3 + 1)x̂ + (2 − 4)ŷ + (−1 + 5)ẑ = 4x̂ − 2ŷ + 4ẑ.
2. |**A** + **B**| = √(16 + 4 + 16) = √36 = 6.
3. **A** − **B** = (3 − 1)x̂ + (2 + 4)ŷ + (−1 − 5)ẑ = 2x̂ + 6ŷ − 6ẑ.

> **Exam tip:** a "resultant" question is a vector addition question. Resolve every vector into components, add the components, and only then find the length and direction of the result.
