---
title: "The Work It Takes to Move a Charge"
date: 2026-12-27
order: 13
unit: 8
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.4.1 (Eqs. 2.38, 2.39). This note explains the ideas in my own words.

## 1. The question

Some source charges q₁, q₂, … are held fixed. We want to carry a **test charge Q** from a point **a** to a point **b**. How much work must we do?

At every point the field pushes on Q with the electric force **F** = Q**E**. To move Q **slowly** (no gain in kinetic energy) we must push with the opposite force, −Q**E**. Our work is therefore

$$
W=\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{F}_{\text{ours}}\cdot d\mathbf{l}=-Q\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l}=Q\,[V(\mathbf{b})-V(\mathbf{a})]
$$

**Mechanics comparison.** Lifting a brick of mass m: gravity pulls down with mg, so you lift with mg upwards. If you lift it at steady speed through a height h, you do work mgh = m[gh_b − gh_a], the change in gravitational potential energy. Push harder and the brick speeds up; the extra effort goes into kinetic energy, which we leave out. Electrostatics is the same story with m → Q and gh → V.

## 2. Path independence

The answer depends only on the **end points**, not on the route, because ∇ × **E** = 0 makes ∫**E** · d**l** path independent. In mechanics language the electrostatic force is **conservative**. Carrying Q round any closed loop costs no net work.

[[sim:workmove]]

## 3. Potential difference as work per unit charge

Dividing by Q,

$$
V(\mathbf{b})-V(\mathbf{a})=\frac{W}{Q}
$$

> **SRK's tip:** The potential difference between a and b is the **work per unit charge** needed to carry a charge from a to b. One volt means one joule per coulomb.

## 4. Bringing a charge in from infinity

If the reference point is at infinity, V(∞) = 0, and the work to bring Q in from far away and place it at **r** is

$$
W=Q\,[V(\mathbf{r})-V(\infty)]=Q\,V(\mathbf{r})
$$

So **potential is potential energy per unit charge**, just as the field is force per unit charge. (Griffiths keeps the two words distinct: V is not an energy; QV is.)

### Physical meaning

- If W > 0, you had to push against the field: the energy you spent is now stored in the system and can be recovered.
- If W < 0, the field pulled Q along and you had to hold it back: the system gave energy to you.
- A positive charge "naturally" moves towards lower V, just as a ball rolls downhill.

## 5. Worked examples

### Example A: towards a point charge

A charge q = 3 nC sits at the origin. How much work does it take to move Q = 1 nC from r_a = 2 m to r_b = 0.8 m?

$$
W=Q\,kq\left(\frac{1}{r_b}-\frac{1}{r_a}\right)=(10^{-9})(9\times10^{9})(3\times10^{-9})\left(\frac{1}{0.8}-\frac{1}{2}\right)=2.0\times10^{-8}\ \text{J}
$$

Positive: like charges repel, so we must push Q in. Any route gives the same answer (try it in the panel).

### Example B: through a potential difference

An electron (Q = −e) moves from a point at 0 V to a point at +100 V. The work we do is W = Q ΔV = (−1.6 × 10⁻¹⁹)(100) = −1.6 × 10⁻¹⁷ J. Negative: the field does the work, and if we let go the electron gains 1.6 × 10⁻¹⁷ J = 100 eV of kinetic energy.

> **SRK's tip:** One **electron-volt** (1 eV = 1.6 × 10⁻¹⁹ J) is the energy an electron gains when it falls through a potential difference of 1 V. It is the natural energy unit in atomic physics.

## 6. Summary

> **Summary:** To move Q slowly from a to b against the field, W = −Q∫ₐᵇ E · dl = Q[V(b) − V(a)], whatever the path. Potential difference is work per unit charge; with V(∞) = 0, bringing Q in from infinity to r costs QV(r).
