---
title: "Conductors: Basic Properties"
date: 2026-12-27
order: 17
unit: 9
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.5.1. This note explains the ideas in my own words.

## 1. What makes a conductor?

In an **insulator** (glass, rubber) every electron is tied to its own atom on a short leash. In a **metal**, one or more electrons per atom are **free** to wander through the whole piece. (In salt water the moving charges are ions.) An *ideal* conductor has an unlimited supply of free charge. Real metals come very close.

From this one fact, five properties follow for a conductor in electrostatic equilibrium.

## 2. Property (i): E = 0 inside

Put a metal slab in an outside field **E**₀. The field drives free charge: electrons drift against **E**₀, leaving positive ions behind. The charge piles up on the two faces: − on one side, + on the other. These **induced charges** make their own field **E**₁, which points **opposite** to **E**₀ inside the metal. Charge keeps flowing until **E**₁ exactly cancels **E**₀. Then nothing moves any more: that is equilibrium, and it is reached almost instantly.

$$
\mathbf{E}_{\text{inside}}=\mathbf{E}_0+\mathbf{E}_1=0
$$

Outside the metal the two fields do **not** cancel.

[[sim:condfield]]

**Mechanics comparison.** Pour water into a tilted tray. It flows until the surface is level; then the net push on every drop is zero. The free charges in a metal "level out" in the same way, until no force is left on them.

## 3. Property (ii): ρ = 0 inside

Gauss's law, ∇ · **E** = ρ/ε₀, with **E** = 0 gives ρ = 0. There is still plenty of charge (electrons and nuclei), but exactly as much + as −, so the **net** density is zero.

## 4. Property (iii): any net charge sits on the surface

The only place left for net charge is the surface. Choose "Charge put inside a metal ball" in the panel: the charges spread to the surface.

This is also the arrangement of **lowest energy**. For a ball of radius R and charge q:

$$
W_{\text{surface}}=\frac{1}{8\pi\epsilon_0}\frac{q^2}{R}\qquad<\qquad W_{\text{volume}}=\frac{3}{20\pi\epsilon_0}\frac{q^2}{R}
$$

(Example 2.9 and Problem 2.34.) Free charges, like any free mechanical system, settle where the energy is least.

## 5. Property (iv): a conductor is an equipotential

For any two points a, b in or on the conductor, V(b) − V(a) = −∫ₐᵇ **E** · d**l** = 0, because **E** = 0 along a path inside. The whole piece of metal has one potential.

## 6. Property (v): E is perpendicular to the surface just outside

If **E** had a component along the surface, charge would flow along the surface until it was killed off. Charge cannot leave the metal, so a component **perpendicular** to the surface is allowed. Choose "Metal sphere" in the panel and watch the field lines meet the sphere at right angles at 100 %.

> **SRK's tip:** For a conductor in equilibrium remember five facts: **E = 0 inside, ρ = 0 inside, net charge on the surface, the conductor is an equipotential, and E is perpendicular to the surface just outside.**

## 7. Worked examples

### Example A: the induced surface charge on a slab

A slab sits in E₀ = 500 V/m perpendicular to its faces. To cancel the field inside, the faces need E₁ = σ/ε₀ = E₀ (treating each face as a sheet, the two faces together give σ/ε₀ inside). So

$$
\sigma=\epsilon_0E_0=(8.85\times10^{-12})(500)=4.4\times10^{-9}\ \text{C/m}^2
$$

on the far face, and −4.4 nC/m² on the near face.

### Example B: a sphere in a uniform field

For a metal sphere in a uniform field E₀ (solved in Chapter 3), the induced charge is σ = 3ε₀E₀ cos θ: positive on the side the field points to, negative on the other, and zero round the "equator". Its field is exactly −**E**₀ inside, and outside it is the field of a dipole.

## 8. Summary

> **Summary:** Free charges in a conductor move until the field inside is zero. Then ρ = 0 inside, any net charge lives on the surface (the lowest-energy arrangement), the conductor is an equipotential, and the field just outside is perpendicular to the surface.
