---
title: "The Energy of a Continuous Charge Distribution"
date: 2026-12-27
order: 15
unit: 8
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.4.3 (Eqs. 2.43 – 2.45, Example 2.9, Problems 2.34, 2.35). This note explains the ideas in my own words.

## 1. From a sum to an integral

For a smooth charge density ρ, the sum ½ Σ qᵢV(**r**ᵢ) becomes an integral, with qᵢ → ρ dτ:

$$
W=\frac{1}{2}\int\rho\,V\,d\tau
$$

For line and surface charges use ½∫λV dl and ½∫σV da.

## 2. Writing the energy in terms of E alone

There is a beautiful way to remove ρ and V and keep only **E**.

**Step 1.** Gauss's law in differential form: ρ = ε₀∇ · **E**, so

$$
W=\frac{\epsilon_0}{2}\int(\nabla\cdot\mathbf{E})\,V\,d\tau
$$

**Step 2.** Integrate by parts (Griffiths Eq. 1.59) to move the derivative from **E** onto V:

$$
W=\frac{\epsilon_0}{2}\left[-\int\mathbf{E}\cdot(\nabla V)\,d\tau+\oint V\,\mathbf{E}\cdot d\mathbf{a}\right]
$$

**Step 3.** Use ∇V = −**E**:

$$
W=\frac{\epsilon_0}{2}\left(\int_{\mathcal{V}}E^2\,d\tau+\oint_{\mathcal{S}}V\,\mathbf{E}\cdot d\mathbf{a}\right)
$$

## 3. Which volume? Take all of space

The original integral ½∫ρV dτ only needs the region where the charge is, but **any larger volume** gives the same answer, since ρ = 0 in the extra space. In the E form, as the volume grows:

- the ∫E² dτ part can only **grow** (E² is never negative);
- the surface part must **shrink** to keep the sum fixed. Far away V ~ 1/r, E ~ 1/r² and the area ~ r², so the surface term falls like 1/r.

Integrate over **all space** and the surface term vanishes:

$$
W=\frac{\epsilon_0}{2}\int_{\text{all space}}E^2\,d\tau
$$

> **SRK's tip:** In W = (ε₀/2)∫E² dτ the integral runs over **all space**, including the empty regions outside the charge. Forgetting the outside region is the most common mistake.

[[sim:edensity]]

### Physical meaning

The quantity (ε₀/2)E² behaves like an **energy per unit volume** spread through the field. Wherever there is a field, there is (in this bookkeeping) energy. A strong field packs much energy into a small volume.

**Mechanics comparison.** A stretched elastic sheet stores energy in every bit of its stretched material, (½) × stiffness × strain², not only where you hold it. The field is like that sheet: the energy is spread wherever it is "strained", and it goes as the **square** of the strain (E²).

## 4. Worked examples

### Example A: Example 2.9 (spherical shell, two ways)

A shell of radius R carries total charge q uniformly.

**Way 1: ½∫σV da.** On the shell V = q/(4πε₀R), a constant, so

$$
W=\frac{1}{2}\,\frac{q}{4\pi\epsilon_0R}\int\sigma\,da=\frac{1}{8\pi\epsilon_0}\frac{q^2}{R}
$$

**Way 2: (ε₀/2)∫E² dτ.** Inside, E = 0. Outside, E² = q²/[(4πε₀)²r⁴]:

$$
W=\frac{\epsilon_0}{2}\,\frac{q^2}{(4\pi\epsilon_0)^2}\int_R^{\infty}\frac{1}{r^4}\,4\pi r^2\,dr=\frac{q^2}{8\pi\epsilon_0}\int_R^{\infty}\frac{dr}{r^2}=\frac{1}{8\pi\epsilon_0}\frac{q^2}{R}
$$

Both agree. ✓ In the panel, move a: half of the energy lies between R and 2R.

### Example B: Problem 2.34 (uniform solid sphere)

Inside, E = qr/(4πε₀R³); outside, E = q/(4πε₀r²). Then

$$
W=\frac{\epsilon_0}{2}\,\frac{q^2}{(4\pi\epsilon_0)^2}\,4\pi\left[\int_0^R\frac{r^4}{R^6}\,dr+\int_R^\infty\frac{dr}{r^2}\right]=\frac{q^2}{8\pi\epsilon_0}\left(\frac{1}{5R}+\frac{1}{R}\right)=\frac{3}{5}\,\frac{1}{4\pi\epsilon_0}\frac{q^2}{R}
$$

The same comes from ½∫ρV dτ with V = (q/8πε₀R)(3 − r²/R²) inside (Problem 2.21).

### Example C: the snowball (Problem 2.35)

Build the ball layer by layer. When it has radius r and charge q(r) = q r³/R³, adding a shell dq = 3q r² dr/R³ from infinity costs dW = [q(r)/(4πε₀r)] dq. Integrating from 0 to R gives the same 3q²/(20πε₀R). ✓

## 5. Summary

> **Summary:** For a continuous distribution W = ½∫ρV dτ. Using Gauss's law and integration by parts this becomes W = (ε₀/2)∫E² dτ over all space. For a shell W = q²/(8πε₀R); for a uniform ball W = (3/5)q²/(4πε₀R).
