---
title: "The Del Operator"
date: 2026-12-13
order: 10
unit: 2
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.3 (Eqs. 1.38 and 1.39). This note explains the ideas in my own words.

## 1. Pulling ∇ out of the gradient

Look again at the gradient. It can be written as if a "vector" ∇ were multiplying the scalar T:

$$
\nabla T=\left(\xh\frac{\partial}{\partial x}+\yh\frac{\partial}{\partial y}+\zh\frac{\partial}{\partial z}\right)T
$$

The bracket on its own is called **del** (or nabla):

$$
\nabla=\xh\frac{\partial}{\partial x}+\yh\frac{\partial}{\partial y}+\zh\frac{\partial}{\partial z}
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
