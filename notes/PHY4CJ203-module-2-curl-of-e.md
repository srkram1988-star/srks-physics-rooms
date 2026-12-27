---
title: "The Curl of E"
date: 2026-12-27
order: 7
unit: 6
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.2.4 (Eqs. 2.18 – 2.20, Fig. 2.29). This note explains the ideas in my own words.

## 1. The question

Gauss's law told us the **divergence** of E: ∇ · E = ρ/ε₀. To know a vector field completely we also need its **curl** (the Helmholtz theorem, Griffiths Appendix B). A glance at the field of a point charge, straight out in all directions, suggests that it has no swirl. Let us prove that ∇ × E = 0.

## 2. The line integral of a point-charge field

Put a point charge q at the origin. Its field is E = (1/4πε₀)(q/r²) r̂. Go from a point **a** to a point **b** along any path. In spherical coordinates

$$
d\mathbf{l}=dr\,\hat{\mathbf{r}}+r\,d\theta\,\hat{\boldsymbol{\theta}}+r\sin\theta\,d\phi\,\hat{\boldsymbol{\phi}}
$$

and since E has only an r̂ part, the θ and φ steps contribute nothing:

$$
\mathbf{E}\cdot d\mathbf{l}=\frac{1}{4\pi\epsilon_0}\frac{q}{r^2}\,dr
$$

So

$$
\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l}=\frac{1}{4\pi\epsilon_0}\int_{r_a}^{r_b}\frac{q}{r^2}\,dr=\frac{1}{4\pi\epsilon_0}\left(\frac{q}{r_a}-\frac{q}{r_b}\right)
$$

where r_a and r_b are the distances of a and b from the charge. The answer depends **only on the end points**, not on the route between them. Moving round the charge (in θ or φ) is "free"; only moving in or out costs anything.

## 3. Closed loops and the curl

Around a **closed** path the start and end are the same point, so r_a = r_b and

$$
\oint\mathbf{E}\cdot d\mathbf{l}=0
$$

By Stokes' theorem, ∮E · dl = ∫(∇ × E) · da for every surface bounded by the loop. Since this is zero for **every** loop,

$$
\nabla\times\mathbf{E}=\mathbf{0}
$$

**Any static charge distribution.** We put the charge at the origin, but that was just a choice of coordinates, so the result holds wherever the charge is. For many charges, superposition gives ∇ × E = ∇ × E₁ + ∇ × E₂ + … = 0. So **every electrostatic field is curl-free**.

[[sim:curle]]

## 4. Physical meaning

- **No swirl.** An electrostatic field has no whirlpools: field lines never close on themselves. They always run from positive to negative charge (or to infinity).
- **Path independence.** The work done by the electric force on a test charge Q going from a to b, Q ∫E · dl, is the same for every path.
- **Conservative force.** This is exactly the property of a **conservative force** in mechanics, like gravity or a spring. The work gravity does on a ball depends only on how far it drops, not on whether it slides down a ramp or falls straight. For such forces we can define a potential energy, and in the next unit this lets us define the electric **potential** V with E = −∇V.

> **SRK's tip:** ∇ × E = 0 is a test you can apply to any proposed field. If its curl is not zero, it cannot be an electrostatic field, however reasonable it looks (Griffiths Problem 2.20).

> **SRK's tip:** This holds only for **static** charges. When magnetic fields change in time, Faraday's law gives ∇ × E = −∂B/∂t ≠ 0 (Chapter 7).

## 5. Worked examples

### Example A: which field is impossible? (Griffiths Problem 2.20)

(1) E = k[xy x̂ + 2yz ŷ + 3xz ẑ], (2) E = k[y² x̂ + (2xy + z²) ŷ + 2yz ẑ].

For (1):

$$
\nabla\times\mathbf{E}_1=k\begin{vmatrix}\xh&\yh&\zh\\ \partial_x&\partial_y&\partial_z\\ xy&2yz&3xz\end{vmatrix}=k\left[-2y\,\xh-3z\,\yh-x\,\zh\right]\neq\mathbf{0}
$$

So (1) is **impossible** as an electrostatic field.

For (2):

$$
\nabla\times\mathbf{E}_2=k\left[(2z-2z)\,\xh+(0-0)\,\yh+(2y-2y)\,\zh\right]=\mathbf{0}
$$

So (2) is a possible electrostatic field. Its charge density is ρ = ε₀∇ · E₂ = ε₀k(0 + 2x + 2y) = 2ε₀k(x + y).

### Example B: work along two paths

q = 3 nC at the origin. Point a is 0.85 m from it and point b is 2.0 m away, in a different direction. Then

$$
\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l}=(8.99\times10^9)(3\times10^{-9})\left(\frac{1}{0.85}-\frac{1}{2.0}\right)=18.2\ \text{V}
$$

for **any** path. A 1 nC test charge moved from a to b has 1.82 × 10⁻⁸ J of work done on it by the field, whichever route it takes. The panel above checks this numerically for three quite different paths.

## 6. Summary

> **Summary:** For a point charge, E · dl = (q/4πε₀r²) dr, so ∫ₐᵇ E · dl = (q/4πε₀)(1/r_a − 1/r_b) depends only on the end points. Hence ∮E · dl = 0 and, by Stokes' theorem, ∇ × E = 0 for every static charge distribution. The electrostatic force is conservative, like gravity, and this is what allows a potential to be defined.
