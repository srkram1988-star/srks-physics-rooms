---
title: "Magnetostatic Boundary Conditions"
date: 2026-12-27
order: 11
unit: 13
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.4.2 (Eqs. 5.74–5.78, Figs. 5.48–5.50). This note explains the ideas in my own words.

## 1. The triangle J, B, A

Figure 5.48 links the three quantities of magnetostatics, just as ρ, **E** and V were linked in Chapter 2:

- **J** → **B**: Biot–Savart, or ∇ × **B** = μ₀**J** with ∇ · **B** = 0;
- **J** → **A**: **A** = (μ₀/4π)∫**J**/𝓇 dτ′, or ∇²**A** = −μ₀**J**;
- **A** → **B**: **B** = ∇ × **A**, with ∇ · **A** = 0.

## 2. B at a surface current

The electric field jumps at a surface **charge**. The magnetic field jumps at a surface **current**, but now it is the **tangential** part that changes.

### Normal component: the pillbox

Apply ∮**B** · d**a** = 0 to a wafer-thin pillbox straddling the surface (Fig. 5.49). The sides have no area, so the flux through the top equals the flux through the bottom:

$$
B^{\perp}_{\text{above}}=B^{\perp}_{\text{below}}
$$

### Tangential component: the thin loop

Apply ∮**B** · d**l** = μ₀I_enc to a thin rectangle running **perpendicular to the current** (Fig. 5.50). The short ends contribute nothing, and the loop encloses current Kl:

$$
\left(B^{\parallel}_{\text{above}}-B^{\parallel}_{\text{below}}\right)l=\mu_0Kl
\quad\Longrightarrow\quad
B^{\parallel}_{\text{above}}-B^{\parallel}_{\text{below}}=\mu_0K
$$

A thin loop running **parallel** to the current encloses no current, so the component of B along **K** is continuous.

All three statements in one formula, with n̂ the unit normal pointing "up":

$$
\mathbf{B}_{\text{above}}-\mathbf{B}_{\text{below}}=\mu_0\left(\mathbf{K}\times\hat{\mathbf{n}}\right)
$$

[[sim:bck]]

> **SRK's tip:** Only the part of B that is parallel to the surface and perpendicular to K jumps, by μ₀K. The other two components pass straight through.

## 3. A at a surface current

Like V in electrostatics, the vector potential is **continuous**:

$$
\mathbf{A}_{\text{above}}=\mathbf{A}_{\text{below}}
$$

∇ · **A** = 0 keeps the normal part continuous, and ∮**A** · d**l** = Φ through a loop of vanishing thickness keeps the tangential parts continuous. But its slope inherits the jump in **B**:

$$
\frac{\partial\mathbf{A}_{\text{above}}}{\partial n}-\frac{\partial\mathbf{A}_{\text{below}}}{\partial n}=-\mu_0\mathbf{K}
$$

For the sheet of Ex. 5.8, **A** = −(μ₀K/2)|z| x̂ (Prob. 5.27): a V-shaped graph with a kink at the sheet. The slope changes from +μ₀K/2 to −μ₀K/2, a jump of −μ₀K.

### Physical meaning

A surface current is a thin layer of current. The loop that straddles it encloses current Kl however thin it is, so the circulation of B forces a jump. No flux can start inside a thin pillbox, so the normal part cannot jump.

**Mechanics comparison.** Think of a fast, thin jet of wind blowing along the ground in the x direction under still air. Across the thin layer the velocity changes suddenly: the jet layer acts like a vortex sheet, and the swirl (circulation) round a thin loop straddling it is fixed by the jet's strength, just as μ₀K fixes the jump in B. Meanwhile no air piles up in the layer, so the flow through it (the normal part) is continuous, like B⊥.

## 4. Worked examples

### Example A: check with the solenoid (Prob. 5.32a)

A solenoid's winding is a surface current K = nI round the cylinder. Inside B = μ₀nI along the axis, outside B = 0. Crossing the winding from inside to outside, the tangential B (along the axis, perpendicular to K) drops by μ₀nI = μ₀K. ✓

### Example B: numbers

K = 1000 A/m along x in the xy plane. Below the sheet, **B** = (0.5, 0.8, 1.0) mT. Then μ₀K = 1.26 mT and

$$
\mathbf{B}_{\text{above}}=\mathbf{B}_{\text{below}}+\mu_0K(\hat{\mathbf{x}}\times\hat{\mathbf{z}})=(0.5,\ 0.8-1.26,\ 1.0)\ \text{mT}=(0.5,\ -0.46,\ 1.0)\ \text{mT}
$$

B_x (along K) and B_z (normal) are unchanged; only B_y jumps.

## 5. Summary

> **Summary:** At a surface current, B⊥ is continuous and B∥ jumps by μ₀K: **B**_above − **B**_below = μ₀(**K** × n̂). The vector potential is continuous, but its normal derivative jumps by −μ₀**K**.
