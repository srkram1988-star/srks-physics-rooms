---
title: "Surface Charge and the Force on a Conductor"
date: 2026-12-27
order: 19
unit: 9
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.5.3 (Eqs. 2.48 – 2.52, Problems 2.41, 2.42). This note explains the ideas in my own words.

## 1. The field just outside a conductor

Inside a conductor E = 0. The boundary condition E⊥_above − E⊥_below = σ/ε₀ (section 2.3.5) then gives the field **just outside**:

$$
\mathbf{E}=\frac{\sigma}{\epsilon_0}\,\hat{\mathbf{n}}
$$

pointing along the outward normal n̂, which agrees with property (v). In terms of the potential,

$$
\sigma=-\epsilon_0\,\frac{\partial V}{\partial n}
$$

So if we can find V (Chapter 3), we immediately know the surface charge.

## 2. Which field pushes on a surface charge?

A surface charge in a field feels a force; per unit area it is f = σ**E**. But **E** jumps at a surface charge. Should we use **E** above, **E** below, or something between? The answer is the **average**:

$$
\mathbf{f}=\sigma\,\mathbf{E}_{\text{average}}=\frac{1}{2}\,\sigma\left(\mathbf{E}_{\text{above}}+\mathbf{E}_{\text{below}}\right)
$$

**Why?** Look at a tiny, flat patch of the surface. Split the field into two parts: the field of the patch itself, and the field of **everything else** (the rest of the surface and any outside charges):

$$
\mathbf{E}=\mathbf{E}_{\text{patch}}+\mathbf{E}_{\text{other}}
$$

The patch **cannot push on itself**, just as you cannot lift yourself by standing in a basket and pulling on its handles. So only **E**_other acts on it. **E**_other is smooth across the patch (remove the patch and the hole has no jump). The whole jump comes from the patch, which makes σ/2ε₀ pointing away on each side:

$$
\mathbf{E}_{\text{above}}=\mathbf{E}_{\text{other}}+\frac{\sigma}{2\epsilon_0}\hat{\mathbf{n}},\qquad\mathbf{E}_{\text{below}}=\mathbf{E}_{\text{other}}-\frac{\sigma}{2\epsilon_0}\hat{\mathbf{n}}\quad\Rightarrow\quad\mathbf{E}_{\text{other}}=\frac{1}{2}(\mathbf{E}_{\text{above}}+\mathbf{E}_{\text{below}})
$$

Averaging is just a way to remove the patch's own field.

[[sim:pressure]]

## 3. The electrostatic pressure on a conductor

For a conductor, **E**_below = 0 and **E**_above = (σ/ε₀)n̂, so the average is (σ/2ε₀)n̂ and

$$
\mathbf{f}=\frac{\sigma^2}{2\epsilon_0}\,\hat{\mathbf{n}}
$$

This is an **outward pressure**, whatever the sign of σ (σ² is always positive). Written with the field just outside, E = σ/ε₀:

$$
P=\frac{\epsilon_0}{2}E^2
$$

> **SRK's tip:** The pressure on a conductor, ε₀E²/2, has the same form as the **energy density** of the field. Pressure (N/m²) and energy per volume (J/m³) are the same unit.

### Physical meaning

The charges on a conductor repel each other and would like to fly off; the metal holds them in, so they pull **outwards** on the surface. A charged soap bubble swells slightly for this reason.

**Mechanics comparison.** Gas in a balloon pushes outward on every bit of the rubber, whichever way the rubber faces. The surface charge of a conductor acts like that gas: it pushes out on every patch of the surface.

## 4. Worked examples

### Example A: Problem 2.42 (hemispheres)

A metal sphere of radius R carries charge Q, so σ = Q/(4πR²). How hard do the northern and southern halves push apart? Add the z components of the pressure over the northern hemisphere:

$$
F_z=\int\frac{\sigma^2}{2\epsilon_0}\cos\theta\,da=\frac{\sigma^2}{2\epsilon_0}\,\pi R^2=\frac{1}{8\pi\epsilon_0}\,\frac{Q^2}{4R^2}=\frac{Q^2}{32\pi\epsilon_0R^2}
$$

(The integral of cos θ da over a hemisphere is its shadow, the disc area πR².)

### Example B: Problem 2.41 (two plates with the same charge)

Two large plates of area A, a small distance d apart, each carry charge Q. Between them the fields cancel; outside, each plate's charge sits on its outer face with σ = Q/A, and E = Q/(ε₀A). The pressure on each plate is

$$
P=\frac{\epsilon_0}{2}E^2=\frac{Q^2}{2\epsilon_0A^2}
$$

pushing the plates apart.

## 5. Summary

> **Summary:** Just outside a conductor E = (σ/ε₀)n̂ and σ = −ε₀∂V/∂n. A surface charge is pushed by the average of the fields on its two sides, because a patch cannot push itself. On a conductor this gives an outward pressure f = σ²/2ε₀ = ε₀E²/2.
