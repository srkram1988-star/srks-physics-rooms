---
title: "Electrostatic Boundary Conditions"
date: 2026-12-27
order: 12
unit: 7
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.3.5 (Eqs. 2.31 – 2.36). This note explains the ideas in my own words.

## 1. What happens at a surface charge?

The electric field is **discontinuous** wherever there is a surface charge σ. We have already seen an example: an infinite plane gives σ/2ε₀ pointing up above it and σ/2ε₀ pointing down below it, a jump of σ/ε₀. Boundary conditions tell us exactly how E (and V) change across **any** charged surface. We will need them for conductors (section 2.5) and in Chapter 3.

## 2. The normal component jumps

Draw a very thin Gaussian **pillbox** straddling the surface, with lid area A. As its thickness ε → 0, the sides contribute nothing, and Gauss's law gives

$$
\oint\mathbf{E}\cdot d\mathbf{a}=\frac{1}{\epsilon_0}Q_{\text{enc}}\quad\Rightarrow\quad E^{\perp}_{\text{above}}A-E^{\perp}_{\text{below}}A=\frac{1}{\epsilon_0}\sigma A
$$

$$
E^{\perp}_{\text{above}}-E^{\perp}_{\text{below}}=\frac{\sigma}{\epsilon_0}
$$

Here E⊥ is the component perpendicular to the surface, measured in the same direction (from "below" to "above") on both sides. If σ = 0, E⊥ is continuous.

## 3. The tangential component is continuous

Now draw a thin rectangular **loop** that crosses the surface, with length l along it. As its width ε → 0, only the long sides count, and ∇ × E = 0 gives

$$
\oint\mathbf{E}\cdot d\mathbf{l}=0\quad\Rightarrow\quad E^{\parallel}_{\text{above}}\,l-E^{\parallel}_{\text{below}}\,l=0
$$

$$
\mathbf{E}^{\parallel}_{\text{above}}=\mathbf{E}^{\parallel}_{\text{below}}
$$

The components of E **along** the surface are the same on both sides, whatever the charge.

## 4. Both together

Combining the two results, with n̂ the unit normal pointing from below to above:

$$
\mathbf{E}_{\text{above}}-\mathbf{E}_{\text{below}}=\frac{\sigma}{\epsilon_0}\,\hat{\mathbf{n}}
$$

[[sim:bcsheet]]

### Physical meaning

A charged sheet is a thin layer of sources. Gauss's law says field lines can **start** or **end** on it, so the number crossing per unit area (the normal component) changes. But the sheet cannot create any "swirl", so it cannot change the part of E that runs along it. As a result, field lines **bend** as they pass through a charged surface.

**Mechanics comparison.** Think of water flowing past a thin, porous pipe wall that leaks water outwards. The flow **through** the wall changes by the amount leaked per unit area, while the flow **along** the wall is unaffected by a very thin leak. σ plays the part of the leak.

## 5. Conditions on V

The potential is **continuous** across any boundary:

$$
V_{\text{above}}=V_{\text{below}}
$$

because V(b) − V(a) = −∫ₐᵇ E · dl, and the path length shrinks to zero as a and b approach the surface from either side. The **gradient** of V inherits the jump in E:

$$
\nabla V_{\text{above}}-\nabla V_{\text{below}}=-\frac{\sigma}{\epsilon_0}\hat{\mathbf{n}},\qquad \frac{\partial V_{\text{above}}}{\partial n}-\frac{\partial V_{\text{below}}}{\partial n}=-\frac{\sigma}{\epsilon_0}
$$

where ∂V/∂n = ∇V · n̂ is the **normal derivative** of V.

> **SRK's tip:** Across a charged surface: **V is continuous, E∥ is continuous, E⊥ jumps by σ/ε₀.** Remember all three; you will use them again and again in Chapter 3.

## 6. Worked examples

### Example A: the spherical shell

For a shell of radius R and charge q, just outside E⊥ = q/(4πε₀R²) and just inside E⊥ = 0. The jump is q/(4πε₀R²) = σ/ε₀ with σ = q/(4πR²). ✓ V = q/(4πε₀R) on both sides: continuous. ✓

### Example B: a sheet in a slanted field

A sheet with σ = 10 nC/m² sits in an outside field of 700 V/m at 40° to the normal. Each side of the sheet adds σ/2ε₀ = 565 V/m along ±n̂. So

$$
E^{\perp}_{\text{above}}=700\cos40^{\circ}+565=1101\ \text{V/m},\qquad E^{\perp}_{\text{below}}=536-565\approx-28\ \text{V/m},\qquad E^{\parallel}=700\sin40^{\circ}=450\ \text{V/m on both sides}
$$

The difference 1101 − (−28) = 1129 V/m = σ/ε₀. ✓ Below the sheet the field even points slightly back towards it.

## 7. Summary

> **Summary:** At a surface charge σ, a pillbox gives E⊥_above − E⊥_below = σ/ε₀ and a thin loop gives E∥_above = E∥_below; together E_above − E_below = (σ/ε₀)n̂. The potential is continuous, but its normal derivative jumps by −σ/ε₀.
