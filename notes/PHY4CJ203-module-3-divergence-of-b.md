---
title: "The Divergence of B"
date: 2026-12-27
order: 7
unit: 12
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.3.2, up to Eq. 5.50. The syllabus covers the divergence of **B**; the formal derivation of the curl (Eqs. 5.51–5.55) is not included. This note explains the ideas in my own words.

## 1. Starting from Biot–Savart

For a general volume current, the Biot–Savart law reads

$$
\mathbf{B}(\mathbf{r})=\frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')\times\hat{\vscr}}{\sscr^2}\,d\tau'
$$

Keep the two sets of coordinates apart (Fig. 5.30):

- **B** is a function of the field point **r** = (x, y, z);
- **J** is a function of the source point **r**′ = (x′, y′, z′);
- the separation is 𝓇 = **r** − **r**′, and dτ′ = dx′ dy′ dz′.

We integrate over the primed coordinates. The divergence and curl act on the **unprimed** ones.

## 2. Take the divergence

Bring ∇· inside the integral:

$$
\nabla\cdot\mathbf{B}=\frac{\mu_0}{4\pi}\int\nabla\cdot\left(\mathbf{J}\times\frac{\hat{\vscr}}{\sscr^2}\right)d\tau'
$$

Product rule (6) for the divergence of a cross product, ∇ · (**A** × **B**) = **B** · (∇ × **A**) − **A** · (∇ × **B**), gives

$$
\nabla\cdot\left(\mathbf{J}\times\frac{\hat{\vscr}}{\sscr^2}\right)=\frac{\hat{\vscr}}{\sscr^2}\cdot(\nabla\times\mathbf{J})-\mathbf{J}\cdot\left(\nabla\times\frac{\hat{\vscr}}{\sscr^2}\right)
$$

Both terms are zero:

- ∇ × **J** = 0, because **J** depends on the primed coordinates only, and ∇ differentiates the unprimed ones;
- ∇ × (𝓇̂/𝓇²) = 0: this is the curl of a Coulomb-type field, which vanishes (Prob. 1.63).

Hence

$$
\nabla\cdot\mathbf{B}=0
$$

This is Eq. 5.50.

[[sim:divb]]

## 3. What ∇ · B = 0 means

By the divergence theorem, ∇ · **B** = 0 everywhere means that for **every closed surface**

$$
\oint\mathbf{B}\cdot d\mathbf{a}=0
$$

As much B goes into any box as comes out of it. **B** lines never start and never end: they form closed loops (or run off to infinity). There is no "magnetic charge" for them to start on.

> **SRK's tip:** Compare with Gauss's law. ∮**E** · d**a** = Q_enc/ε₀ because E lines start on charges. For B the right side is always zero, because there are no magnetic monopoles.

**Mechanics comparison.** Think of an incompressible fluid such as water flowing steadily in a closed pipe circuit. Draw any imaginary box in the flow: the water that flows in equals the water that flows out, because water is neither created nor destroyed inside the box (no taps, no drains). The velocity field of such a flow has zero divergence, just like **B**.

## 4. Worked examples

### Example A: a box beside a wire

A cube of side 8 cm sits beside a wire carrying 10 A. B enters through one face and leaves through others; when you add the flux of all six faces you get zero. The panel computes each face numerically. Moving the box, or letting the wire pass through it, still gives zero.

### Example B: is this a magnetic field?

Take **B** = k(y x̂ − x ŷ). Then

$$
\nabla\cdot\mathbf{B}=\frac{\partial(ky)}{\partial x}+\frac{\partial(-kx)}{\partial y}=0
$$

so it can be a magnetic field. But **B** = k(x x̂ + y ŷ) has ∇ · **B** = 2k ≠ 0: it would need magnetic charge, so no arrangement of currents can produce it.

## 5. Summary

> **Summary:** Applying ∇· to the Biot–Savart law and using product rule (6) gives ∇ · **B** = 0 (Eq. 5.50). Equivalently, the flux of **B** through any closed surface is zero: B lines have no beginning or end, and there are no magnetic monopoles.
