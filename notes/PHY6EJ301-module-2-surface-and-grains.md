---
title: "Three-Dimensional Nanostructures: Surface and Grains"
date: 2026-12-27
order: 2
unit: 7
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 11.1 and 11.2 (opening). This note explains the ideas in my own words.

The syllabus names three-dimensional nanostructures but the listed sections only introduce them. This note adds the two ideas needed for questions on them: the surface area of small units, and the boundaries between grains.

## 1. Area of one gram

Take a unit whose nanosized width is d.

| Shape | Area ÷ volume | Area of 1 gram |
|---|---|---|
| Particle (0D) | 6/d | 6/ρd |
| Long wire (1D) | 4/d | 4/ρd |
| Large sheet (2D) | 2/d | 2/ρd |

The numbers 6, 4 and 2 are twice the number of nanosized directions. The area of one gram is called the **specific surface area**, S:

$$
S=\frac{\text{area}}{\text{mass}}=\frac{q}{\rho d},\qquad q=6,\ 4,\ 2
$$

A large S is useful wherever the action is at the surface: catalysts, gas storage, sensors, battery electrodes.

[[sim:nanograin]]

## 2. Grains and grain boundaries

Press a nanopowder into a solid and each particle becomes a small crystal, a **grain**. Neighbouring grains point in different directions, and between them lies a **grain boundary**, a layer about 1 nm thick in which the atoms do not fit well.

For a grain of size d and a boundary of thickness δ, a simple cube model gives the part of the volume that lies in the boundaries:

$$
f=1-\left(\frac{d-\delta}{d}\right)^3\approx\frac{3\delta}{d}\quad(d\gg\delta)
$$

With δ = 1 nm, f is 0.03 % for ordinary 10 μm grains, 27 % for 10 nm grains and 49 % for 5 nm grains. **A nanocrystalline solid is half crystal and half boundary.**

> **SRK's tip:** Both effects have the same origin: something that belongs to the surface, divided by something that belongs to the volume, always gives 1/d.

## 3. Why small grains make a metal stronger

A metal bends when defects called **dislocations** slide through its crystals. A grain boundary stops them. More boundaries mean more stops, so the stress needed to bend the metal rises. This is the **Hall–Petch relation**:

$$
\sigma_y=\sigma_0+\frac{k}{\sqrt d}
$$

**Mechanics comparison.** A trolley runs easily down a long corridor. Put a door every few metres and you must push much harder on average. Grain boundaries are the doors.

The rule fails below about 10 to 20 nm. The grains then slide over one another, and the metal can become softer again.

## 4. Worked examples

### Example A: titania powder

TiO₂ (anatase, ρ = 3.9 g/cm³) in particles of 10 nm:

$$
S=\frac{6}{3.9\times10^{6}\ \text{g m}^{-3}\times10^{-8}\ \text{m}}=154\ \text{m}^2\text{/g}
$$

One gram has nearly twice the area of a badminton court (82 m²).

### Example B: stronger copper

For copper take σ₀ = 25 MPa and k = 0.11 MPa m^½. With 50 μm grains, σ_y = 25 + 0.11/√(5 × 10⁻⁵) = 41 MPa. With 100 nm grains, σ_y = 25 + 0.11/√(10⁻⁷) = **373 MPa**, about nine times stronger, with no change in composition.

## 5. Summary

> **Summary:** A 3D nanostructure is a large body made of nanosized units. Its special properties come from its surfaces and boundaries, whose share grows as 1/d. Specific surface area is 6/ρd, 4/ρd and 2/ρd for particle, wire and sheet. Grain boundaries stop dislocations, so σ_y = σ₀ + k/√d.
