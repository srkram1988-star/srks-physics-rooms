---
title: "Currents"
date: 2026-12-27
order: 3
unit: 10
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.1.3 (Eqs. 5.12 – 5.30, Examples 5.3, 5.4, Problems 5.4 – 5.6). This note explains the ideas in my own words.

## 1. What a current is

The **current** in a wire is the charge per unit time passing a given point:

$$
1\ \text{A}=1\ \text{C/s}
$$

Negative charges moving left count the same as positive charges moving right, because almost everything depends on the product qv. (In metals it is the electrons that move, opposite to the current; we usually pretend positive charges move.)

## 2. Line current: I = λv

A line charge λ moving along a wire at speed v carries current

$$
\mathbf{I}=\lambda\mathbf{v}
$$

In a time Δt, a length vΔt of the line, carrying charge λvΔt, passes the point. Only the **moving** charges count; the fixed ions do not.

The magnetic force on a wire carrying current I is

$$
\mathbf{F}_{\text{mag}}=\int I\,(d\mathbf{l}\times\mathbf{B})=I\int(d\mathbf{l}\times\mathbf{B})
$$

(the second form when I is the same all along the wire).

## 3. Surface and volume currents

**Surface current density K**: current per unit width perpendicular to the flow,

$$
\mathbf{K}\equiv\frac{d\mathbf{I}}{dl_\perp}=\sigma\mathbf{v}\qquad(\text{units A/m})
$$

**Volume current density J**: current per unit area perpendicular to the flow,

$$
\mathbf{J}\equiv\frac{d\mathbf{I}}{da_\perp}=\rho\mathbf{v}\qquad(\text{units A/m}^2)
$$

The forces are ∫(**K** × **B**) da (with the **average** field at the surface, as in section 2.5.3) and ∫(**J** × **B**) dτ.

[[sim:currents]]

The current through any surface S is

$$
I=\int_S\mathbf{J}\cdot d\mathbf{a}
$$

## 4. The continuity equation

The charge leaving a volume per second is ∮**J** · d**a** = ∫(∇ · **J**) dτ. Charge is conserved, so this must equal the rate at which the charge inside decreases:

$$
\nabla\cdot\mathbf{J}=-\frac{\partial\rho}{\partial t}
$$

This is **local charge conservation**.

> **SRK's tip:** The "dictionary" for currents is Σqᵢ**v**ᵢ ∼ ∫**I** dl ∼ ∫**K** da ∼ ∫**J** dτ, just like q ∼ λ dl ∼ σ da ∼ ρ dτ for charges.

**Mechanics comparison.** Traffic on a road: the flow (cars per second past a point) equals (cars per metre) × (speed), exactly I = λv. For a wide highway you count cars per second per metre of width (like K); for water in a pipe, litres per second per square metre of cross-section (like J).

## 5. Worked examples

### Example A: Example 5.3, the floating loop

A rectangular loop of width a hangs with its lower edge in a uniform field B (into the page) and supports a mass m. With the current clockwise, the force on the horizontal segment is IBa upwards (the forces on the vertical sides cancel). It balances the weight when

$$
I=\frac{mg}{Ba}
$$

Increase I and the loop rises. Who does the work? Not the magnetic force: once the loop moves, the charges' velocity tilts and the magnetic force tilts back, opposing the current. The **battery** pushes the charges against that backward part and supplies the energy IBah. The magnetic force only redirects it, like the normal force of a ramp when you push a trunk up it with a mop.

### Example B: Example 5.4

(a) Current I spread uniformly over a wire of radius a: J = I/(πa²).

(b) If J = ks, the current is

$$
I=\int_0^a(ks)(2\pi s\,ds)=\frac{2\pi ka^3}{3}
$$

### Example C: Problem 5.6(a), a spinning record

A disc with uniform σ spinning at ω: the charge at radius r moves at v = ωr, so K = σωr.

## 6. Summary

> **Summary:** Current is charge per second: I = λv for a line, K = σv (per unit width) for a surface, J = ρv (per unit area) for a volume. The force on a current is ∫I dl × B. Charge conservation gives ∇ · J = −∂ρ/∂t.
