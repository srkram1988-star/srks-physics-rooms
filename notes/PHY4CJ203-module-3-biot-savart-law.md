---
title: "The Magnetic Field of a Steady Current: the Biot–Savart Law"
date: 2026-12-27
order: 5
unit: 11
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.2.2 (Eqs. 5.34 – 5.43, Examples 5.5, 5.6, Problems 5.8 – 5.12). This note explains the ideas in my own words.

## 1. The Biot–Savart law

The magnetic field of a steady line current is

$$
\mathbf{B}(\mathbf{r})=\frac{\mu_0}{4\pi}\int\frac{\mathbf{I}\times\hat{\vscr}}{\sscr^2}\,dl'=\frac{\mu_0I}{4\pi}\int\frac{d\mathbf{l}'\times\hat{\vscr}}{\sscr^2}
$$

The integral runs along the wire in the direction of the current; d**l**′ is a small piece of the wire, and 𝓇 is the separation vector from that piece to the field point **r**. The constant

$$
\mu_0=4\pi\times10^{-7}\ \text{N/A}^2
$$

is the **permeability of free space**. B comes out in tesla (1 T = 10⁴ gauss; the earth's field is about half a gauss).

The Biot–Savart law plays the part in magnetostatics that **Coulomb's law** plays in electrostatics; both go as 1/𝓇². For surface and volume currents,

$$
\mathbf{B}=\frac{\mu_0}{4\pi}\int\frac{\mathbf{K}\times\hat{\vscr}}{\sscr^2}\,da',\qquad\mathbf{B}=\frac{\mu_0}{4\pi}\int\frac{\mathbf{J}\times\hat{\vscr}}{\sscr^2}\,d\tau'
$$

> **SRK's tip:** Each piece's contribution d**B** is perpendicular to both d**l**′ and 𝓇̂. Superposition holds: the field of several currents is the vector sum of their fields.

[[sim:biotsavart]]

## 2. Example 5.5: a straight wire

For a straight segment, a distance s from the field point, the angles θ₁ and θ₂ to its ends (measured from the perpendicular) give

$$
B=\frac{\mu_0I}{4\pi s}\left(\sin\theta_2-\sin\theta_1\right)
$$

For an **infinite** wire, θ₁ = −π/2 and θ₂ = π/2:

$$
\mathbf{B}=\frac{\mu_0I}{2\pi s}\,\hat{\boldsymbol{\phi}}
$$

circling the wire, falling as 1/s like the field of a line charge.

### Force between parallel wires

Wire 1 makes B = μ₀I₁/(2πd) at wire 2. The force on a length l of wire 2 is I₂Bl, so the **force per unit length** is

$$
f=\frac{\mu_0}{2\pi}\,\frac{I_1I_2}{d}
$$

attractive for parallel currents, repulsive for antiparallel ones. (This formula is what defines the ampere.)

## 3. Example 5.6: on the axis of a loop

For a circular loop of radius R, a distance z above its centre, each piece contributes the same |d**B**|; as we go round the loop the d**B**'s sweep out a cone. The horizontal parts cancel and the vertical parts add:

$$
B(z)=\frac{\mu_0I}{2}\,\frac{R^2}{(R^2+z^2)^{3/2}}
$$

At the centre (z = 0): B = μ₀I/(2R).

### Physical meaning

Each small piece of current contributes a little field, curling round that piece. The total field is the sum of all these contributions, like adding up the pulls of many small masses in gravity.

**Mechanics comparison.** The gravitational field of a ring of mass on its axis is found the same way: the sideways pulls of opposite pieces cancel, and only the parts along the axis survive.

## 4. Worked examples

### Example A: Problem 5.8 (square and polygon)

For a square loop, each side is a segment at distance R from the centre with θ = ±45°:

$$
B_{\text{square}}=4\times\frac{\mu_0I}{4\pi R}\left(2\sin45^\circ\right)=\frac{\sqrt{2}\,\mu_0I}{\pi R}
$$

For a regular n-sided polygon, each side runs from θ = −π/n to +π/n, so

$$
B_n=n\times\frac{\mu_0I}{4\pi R}\,2\sin\frac{\pi}{n}=\frac{n\mu_0I}{2\pi R}\sin\frac{\pi}{n}
$$

As n → ∞, n sin(π/n) → π and B → μ₀I/(2R), the circle. ✓ (For n = 4 this gives √2 μ₀I/(πR) again.) Try it in the panel.

### Example B: numbers

A long wire with I = 10 A at s = 5 cm: B = 40 μT. A loop of radius 10 cm with I = 1 A at its centre: B = μ₀I/(2R) = 6.3 μT.

> **SRK's tip:** The Biot–Savart law holds only for **steady** currents. Do not apply it to a single moving point charge.

## 5. Summary

> **Summary:** B = (μ₀/4π)∫(I dl′ × 𝓇̂)/𝓇², the magnetic analogue of Coulomb's law. A straight segment gives (μ₀I/4πs)(sin θ₂ − sin θ₁), an infinite wire μ₀I/(2πs), a loop on its axis μ₀IR²/[2(R² + z²)^{3/2}]. Parallel wires attract with force per length μ₀I₁I₂/(2πd).
