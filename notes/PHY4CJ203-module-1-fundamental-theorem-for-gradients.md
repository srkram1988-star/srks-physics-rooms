---
title: "The Fundamental Theorem for Gradients"
date: 2026-12-13
order: 17
unit: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.3 (Eq. 1.55, Example 1.9). This note explains the ideas in my own words.

## 1. The theorem

Let T(x, y, z) be a scalar function. Start at a point a and take a small step dl₁. From the note on the gradient, T changes by dT = ∇T · dl₁. Take another small step dl₂, and T changes by ∇T · dl₂. Keep going, step by step, until you reach b. Adding up all the small changes gives the total change in T:

$$
\int_{\mathbf a}^{\mathbf b}(\nabla T)\cdot d\mathbf{l}=T(\mathbf b)-T(\mathbf a)
$$

This is the **fundamental theorem for gradients**. Like the ordinary fundamental theorem, it says: the integral (here a line integral) of a derivative (here the gradient) equals the values of the function at the boundary (here the two end points a and b).

## 2. Geometrical interpretation: climbing a hill

Suppose you want to know how much higher the top of a hill is than its foot. You could walk up a path with a measuring rod, noting the rise or fall at every step and adding them all up: that is the left side. Or you could read an altimeter at the bottom and at the top and subtract: that is the right side. You must get the same answer either way. Griffiths uses the Eiffel Tower: climb the stairs measuring each step, or subtract two altimeter readings.

The right side, T(b) − T(a), says **nothing about the path**. This gives two important results:

- **Corollary 1:** ∫ₐᵇ (∇T) · dl is **independent of the path** from a to b.
- **Corollary 2:** ∮ (∇T) · dl = 0 for any **closed** path, because a round trip ends where it began, so T(b) − T(a) = 0.

> **SRK's tip:** A winding path up a hill may climb a lot and descend a lot, but "total climbed minus total descended" is always the same: the height of the finish minus the height of the start.

Try it below. Choose a route over the hill and move the waypoint w. The route is coloured gold where it goes uphill and blue where it goes downhill. The readouts show the total climbed, the total descended, and their difference, the line integral of ∇h. However you change the route, it equals h(b) − h(a). Choose the closed loop: the answer is zero.

[[sim:gradpath]]

## 3. Physical example: conservative forces and potential energy

A force that can be written as minus a gradient, F = −∇U, is called **conservative**. By the theorem, the work it does from a to b is

$$
W=\int_{\mathbf a}^{\mathbf b}\mathbf{F}\cdot d\mathbf{l}=-\int_{\mathbf a}^{\mathbf b}(\nabla U)\cdot d\mathbf{l}=-\big[U(\mathbf b)-U(\mathbf a)\big]=U(\mathbf a)-U(\mathbf b)
$$

- The work depends only on the **end points**, not on the path. Gravity does the same work on a ball that rolls down a long winding ramp as on one that falls straight down the same height: m g h.
- The work around a **closed loop** is zero. Gravity does no net work on a car that drives around a hilly circuit and returns to the start.
- Because W = U(a) − U(b) and also W = K(b) − K(a) (work–energy theorem), we get K + U = constant: **conservation of mechanical energy**.

This is why we can define potential energy at all: only for forces whose line integrals do not depend on the path.

## 4. Worked examples

### Example A (Griffiths Example 1.9)

Let T = x y², from a = (0, 0, 0) to b = (2, 1, 0). Here ∇T = y² x̂ + 2xy ŷ.

**Path (i) then (ii): along x, then up.**
- Along the x axis, y = 0, so ∇T · dl = y² dx = 0. Contribution 0.
- Up the line x = 2: ∇T · dl = 2xy dy = 4y dy. From y = 0 to 1 this is 2.
- Total: **2**.

**Path (iii): the straight line y = x/2.** Then dy = dx/2 and ∇T · dl = y² dx + 2xy dy = (x²/4 + x²/2) dx = (3/4) x² dx. From x = 0 to 2 this is (1/4) x³ = **2**.

**Check:** T(b) − T(a) = 2 × 1² − 0 = **2**. All three agree.

### Example B: work done by a spring

For a mass on a 2D spring, U = ½ k (x² + y²) and F = −∇U. Moving from a = (1, 0) to b = (0, 2) metres with k = 10 N/m, along any path, the spring does work

$$
W=U(\mathbf a)-U(\mathbf b)=\tfrac12(10)(1)-\tfrac12(10)(4)=5-20=-15\ \text{J}
$$

The spring is stretched further, so it does negative work, whatever route the mass takes.

> **Summary:** ∫ₐᵇ (∇T) · dl = T(b) − T(a). Line integrals of a gradient depend only on the end points, and vanish around closed loops. For a conservative force F = −∇U, the work is U(a) − U(b), which leads to conservation of mechanical energy.
