---
title: "The Fundamental Theorem for Curls"
date: 2026-12-13
order: 19
unit: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.5 (Eq. 1.57, Example 1.11). This note explains the ideas in my own words.

## 1. The theorem

$$
\int_{\mathcal S}(\nabla\times\mathbf{v})\cdot d\mathbf{a}=\oint_{\mathcal P}\mathbf{v}\cdot d\mathbf{l}
$$

This is called **Stokes' theorem**. Once again: the integral of a derivative (the curl) over a region (a patch of surface S) equals the function on the boundary of that region (the closed line P around the edge of the patch). The boundary term is a closed line integral.

The closed line integral ∮ v · dl is called the **circulation** of v around the loop.

## 2. Geometrical interpretation: total spin = flow around the edge

The curl measures how much a field swirls. A tiny paddle wheel placed in the flow spins at ½(∇ × v). The surface integral of the curl adds up all this spin over the whole surface: it is the **total amount of swirl**. Stokes' theorem says we can find the same number just by going round the **edge** and measuring how much the flow follows the boundary.

Why? Imagine the surface divided into many tiny squares, each with its own small circulation. Along every inside edge, two neighbouring squares are travelled in **opposite** directions, so their contributions cancel. Only the outer edge is left uncancelled. So the sum of all the tiny circulations (the total curl) equals the circulation around the outer boundary.

### Which way round?

Use the **right-hand rule**: curl the fingers of your right hand in the direction you go round the loop, and your thumb gives the direction of da. Going the other way round flips both sides, so the theorem still holds.

### The surface does not matter

Many surfaces share the same edge. Bend a wire into a loop and dip it in soapy water: the soap film is one surface with that edge. Blow on it and the film bulges out into a different surface with the same edge. Stokes' theorem says the flux of the curl is the same through both, because the right side only uses the edge.

- **Corollary 1:** ∫ (∇ × v) · da depends only on the boundary line, not on the particular surface.
- **Corollary 2:** ∮ (∇ × v) · da = 0 for any **closed** surface, because a closed surface (like a balloon with its mouth shrunk to a point) has no boundary line at all.

> **SRK's tip:** A loop around a whirlpool has a large circulation. A loop in a flow without curl has zero circulation, even if the water is moving fast and the loop is large.

### Real life 1: water turning in a pot

Put a pot of water on a turning wheel. After some minutes all the water turns together with the pot, at angular speed ω. (This example is mine, not from Griffiths. His picture for the curl is a small floating paddle wheel, a cork with toothpicks: where it turns, the curl is not zero.)

Take a circle of radius 10 cm on the water, with ω = 2 rad/s:

| | Left-hand side (LHS) | Right-hand side (RHS) |
|---|---|---|
| Expression | ∫ (∇ × v) · da | ∮ v · dl |
| What it is | the **surface integral** of the curl of v | the **line integral** of the function v itself |
| Added up over | every small patch da of the surface S | every small step dl along the closed line P |
| In the pot | the total swirl inside the circle | the flow of water along the circle |
| Calculation | curl 2ω = 4 s⁻¹, times area 0.0314 m² | speed 0.2 m/s, times circumference 0.628 m |
| Value | 0.126 m²/s | 0.126 m²/s |

> **SRK's tip:** The total swirl inside equals the flow around the edge.

**Look at the spinning wheels.** In the panel, small paddle wheels are held at five places inside the circle. All of them spin, and all at the same speed. A wheel spins at half the curl, ½(∇ × v) = ω. So the curl is not zero anywhere inside the closed line, and it is the same everywhere. The left-hand side adds up this swirl over the whole surface.

### Real life 2: a soap film on a wire loop

This is the example of Griffiths, described above. In the panel the loop and its film turn together, so v = ω × r at every point. Blow, and the flat film becomes a dome. A half sphere has twice the area of the flat film, but its patches are tilted, and only the part of da along the curl counts. The paddle wheels show this too: at the top of the dome a wheel spins as fast as before, but on the slope the wheels spin more slowly. So ∫ (∇ × v) · da stays the same. It must, because ∮ v · dl uses only the wire.

Try it below. The theorem is written under the picture. Press its left side to see the patches da and the curl, and its right side to see the flow along the edge. Move the loop in the pot, then choose the soap film in the list "Example" and blow.

The same list also has four drawn flows. There the loop is green where the flow goes with you (counter-clockwise) and red where it goes against you, and the paddle wheels spin at ½(∇ × v). In the bathtub vortex, put the loop around the core: you get the full circulation. Move the loop off the core: green and red parts cancel, the circulation drops to zero, and no wheel inside spins.

[[sim:stokes]]

## 3. Physical examples

- **A rotating turntable:** v = ω × r, so ∇ × v = 2ω everywhere. For a circle of radius R about the centre, the circulation is v × (length) = (ωR)(2πR) = 2πωR², and the total spin is 2ω × πR² = 2πωR². ✓
- **A bathtub vortex:** outside its core the curl is zero, but any loop around the core has the same circulation. All the curl is packed into the core, so every loop that encloses the core "sees" the same amount of spin.
- **Stirring a cup of tea:** the circulation of the tea around the rim of the cup measures how hard it was stirred. Friction with the walls slowly reduces it.
- **Conservative forces:** if ∇ × F = 0 everywhere, Stokes' theorem gives ∮ F · dl = 0 for every loop: the force does no net work around any closed path. This is another way to recognise a conservative force (gravity, springs).

## 4. Worked examples

### Example A (Griffiths Example 1.11)

Let v = (2xz + 3y²) ŷ + (4yz²) ẑ, and take the unit square in the yz plane (x = 0, 0 ≤ y, z ≤ 1), with da pointing along x̂ (so the loop goes counter-clockwise when seen from +x).

**Surface side.** ∇ × v = (4z² − 2x) x̂ + 2z ẑ. On the square x = 0 and da = dy dz x̂, so

$$
\int(\nabla\times\mathbf{v})\cdot d\mathbf{a}=\int_0^1\!\!\int_0^1 4z^2\,dy\,dz=\frac43
$$

**Line side.** Four edges, always with dl = dx x̂ + dy ŷ + dz ẑ and the limits giving the direction:
- (i) z = 0, y from 0 to 1: v · dl = 3y² dy, giving 1.
- (ii) y = 1, z from 0 to 1: v · dl = 4z² dz, giving 4/3.
- (iii) z = 1, y from 1 to 0: v · dl = 3y² dy, giving −1.
- (iv) y = 0, z from 1 to 0: v · dl = 0, giving 0.

Total: 1 + 4/3 − 1 + 0 = **4/3**. ✓

### Example B: a whirlpool force does work around a loop

A boat in a whirlpool is pushed by a force F = k(−y x̂ + x ŷ). Then ∇ × F = 2k ẑ. Taking the boat once around a circle of radius R, Stokes' theorem gives the work at once:

$$
\oint\mathbf{F}\cdot d\mathbf{l}=\int(\nabla\times\mathbf{F})\cdot d\mathbf{a}=2k\cdot\pi R^2=2\pi kR^2
$$

The force does positive work on every lap, so it is not conservative.

> **Summary:** ∫_S (∇ × v) · da = ∮_P v · dl. The total swirl through a surface equals the circulation around its edge. The surface can be any surface with that edge. If the curl is zero everywhere, every circulation is zero (conservative forces).
