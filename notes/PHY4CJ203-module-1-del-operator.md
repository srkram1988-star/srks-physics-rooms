---
title: "The Del Operator"
date: 2026-12-13
order: 10
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.3 (Eqs. 1.38 and 1.39). This note explains the ideas in my own words.

## 1. Pulling ∇ out of the gradient

Look again at the gradient. It can be written as if a "vector" ∇ were multiplying the scalar T:

$$
∇T = ( x̂ ∂/∂x + ŷ ∂/∂y + ẑ ∂/∂z ) T
$$

The bracket on its own is called **del** (or nabla):

$$
∇ = x̂ ∂/∂x + ŷ ∂/∂y + ẑ ∂/∂z
$$

The unit vectors are written on the left on purpose. It shows that the derivatives act on whatever comes after ∇, not on x̂, ŷ and ẑ. Those are constant, so differentiating them would just give zero.

## 2. An operator, not a vector

Del is **not** an ordinary vector. On its own it has no value and no length: it means nothing until you give it a function to act on. It does not "multiply" T. It is an **instruction**: "differentiate what follows, in each of the three directions, and attach the unit vectors."

> **∇ is a vector operator.** It behaves like a vector in almost every way, as long as you read "multiply" as "act on", and you keep it to the left of the thing it acts on.

## 3. Three ways ∇ can act

An ordinary vector **A** can combine with something in three ways. Del copies each one:

| Ordinary vector A | Del ∇ | Name | Result |
|---|---|---|---|
| times a scalar: **A** a | acts on a scalar function: ∇T | Gradient | a vector |
| dot product: **A** · **B** | dot with a vector function: ∇ · **v** | Divergence | a scalar |
| cross product: **A** × **B** | cross with a vector function: ∇ × **v** | Curl | a vector |

These are the only three first derivatives in vector calculus. The next two notes deal with the divergence and the curl.

**Order matters.** ∇ · **v** is a number (the divergence), but **v** · ∇ = v_x ∂/∂x + v_y ∂/∂y + v_z ∂/∂z is a new operator that is still waiting for something to act on. With ordinary vectors **A** · **B** = **B** · **A**, but with ∇ swapping the order changes the meaning completely.

Try it below. Choose what ∇ acts on. For the gradient, the input is a scalar (colours) and the output is a vector field (arrows). For the divergence and curl, the input is a vector field (arrows) and the output is shown as colours. The boxes work out the recipe at the probe.

[[sim:delop]]

## 4. Physical example: physics written with ∇

Del lets whole laws of physics be written in one short line. A few you have met, or will meet soon:

- **Mechanics:** a conservative force is F = −∇U (∇ acting on a scalar, giving a vector).
- **Heat flow:** the heat flux is **q** = −κ ∇T, flowing down the temperature gradient.
- **Fluids:** for water, which cannot be squeezed, ∇ · **v** = 0 (∇ dotted with a vector, giving a scalar).
- **Electrodynamics (Maxwell's equations):** ∇ · **E** = ρ/ε₀, ∇ · **B** = 0, ∇ × **E** = −∂**B**/∂t, and ∇ × **B** = μ₀**J** + μ₀ε₀ ∂**E**/∂t.

Maxwell originally wrote his equations out component by component, without ∇. They filled pages. With ∇ they fit on a postcard, and the vector notation makes the meaning clear: sources (divergence) and swirls (curl).

## 5. Worked example: one operator, three answers

Take the scalar T = x² y and the vector function **v** = x² x̂ + x y ŷ.

1. **Gradient:** ∇T = (∂/∂x)(x²y) x̂ + (∂/∂y)(x²y) ŷ + (∂/∂z)(x²y) ẑ = 2xy x̂ + x² ŷ. This is a vector.
2. **Divergence:** ∇ · **v** = ∂(x²)/∂x + ∂(xy)/∂y + ∂(0)/∂z = 2x + x = 3x. This is a scalar.
3. **Curl:** ∇ × **v** = (∂v_y/∂x − ∂v_x/∂y) ẑ = (y − 0) ẑ = y ẑ, since the other two components are zero. This is a vector.

The same three partial derivatives ∂/∂x, ∂/∂y and ∂/∂z are used each time. Only the way they are combined changes.

> **Summary:** ∇ = x̂ ∂/∂x + ŷ ∂/∂y + ẑ ∂/∂z is a vector operator. It acts on a scalar to give the gradient, dots with a vector to give the divergence, and crosses with a vector to give the curl. Treat it like a vector, but remember that it differentiates whatever stands to its right.
