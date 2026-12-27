---
title: "Comments on Electrostatic Energy"
date: 2026-12-27
order: 16
unit: 8
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.4.4 (Eqs. 2.46, 2.47, Problems 2.36, 2.37). This note explains the ideas in my own words.

## 1. A puzzling "inconsistency"

Two formulas for the same energy seem to disagree:

$$
W=\frac{1}{2}\sum_i q_iV(\mathbf{r}_i)\qquad\text{and}\qquad W=\frac{\epsilon_0}{2}\int E^2\,d\tau
$$

The second is **never negative** (E² ≥ 0). The first can be negative: for +q and −q a distance 𝓇 apart it gives −q²/(4πε₀𝓇). Which one is right?

**Both are right; they answer different questions.**

- ½ Σ qᵢV(**r**ᵢ) counts only the work to **bring ready-made point charges together**. It leaves out the work needed to make each point charge in the first place.
- (ε₀/2)∫E² dτ counts **everything**, including the "self-energy" of each charge. For a single point charge that is infinite:

$$
W_{\text{self}}=\frac{\epsilon_0}{2}\,\frac{q^2}{(4\pi\epsilon_0)^2}\int_0^{\infty}\frac{4\pi r^2\,dr}{r^4}=\frac{q^2}{8\pi\epsilon_0}\int_0^\infty\frac{dr}{r^2}=\infty
$$

Where did the difference creep in? In going from ½ Σ qᵢV(**r**ᵢ) to ½∫ρV dτ. In the sum, V(**r**ᵢ) is due to the **other** charges only. In the integral, V is the **full** potential. For a smooth ρ the charge at a single point is vanishingly small, so the difference is zero; for point charges it is not.

> **SRK's tip:** For point charges (electrons, ions) use **W = ½ Σ qᵢV(rᵢ)**. Electrons come ready-made: we never build them or take them apart, so their (infinite) self-energy is never in play. Use (ε₀/2)∫E² dτ for smooth distributions.

Choose "A point charge" in the panel below: the energy inside any radius a is infinite, while the energy **outside** radius a is finite, q²/(8πε₀a).

[[sim:edensity m=point]]

## 2. Where is the energy stored?

½∫ρV dτ integrates over the **charge**; (ε₀/2)∫E² dτ integrates over the **field**. These can be completely different regions: for a shell, the charge is on the surface but the field fills the space outside. So where is the energy?

In electrostatics this question has no answer that can be tested: both bookkeeping schemes give the same total. In radiation theory (Chapter 11), and essentially in general relativity, it is useful to say the energy sits in the field, with density

$$
u=\frac{\epsilon_0}{2}E^2\quad(\text{energy per unit volume})
$$

**Mechanics comparison.** The energy of a stretched spring: is it "in the spring" or "in the positions of the masses"? For statics either answer gives the same total. Only when waves run along the spring does it become important to say the energy is spread through the coils, travelling with the wave. Electromagnetic waves play that role for the field.

## 3. Energy does not obey superposition

Fields add, but energy goes as the **square** of the field, so energies do not simply add:

$$
W_{\text{tot}}=\frac{\epsilon_0}{2}\int(\mathbf{E}_1+\mathbf{E}_2)^2\,d\tau=W_1+W_2+\epsilon_0\int\mathbf{E}_1\cdot\mathbf{E}_2\,d\tau
$$

The last term is the **interaction energy**. For two point charges it equals q₁q₂/(4πε₀a) (Problem 2.37), which is exactly the pair term of section 2.4.2.

> **SRK's tip:** Double every charge and the fields double, but the energy becomes **four times** as large. Energy is quadratic in the charge.

## 4. Worked example: Problem 2.36

Shells of radii a (charge +q) and b > a (charge −q). The field is q/(4πε₀r²) only between them, so

$$
W=\frac{q^2}{8\pi\epsilon_0}\int_a^b\frac{dr}{r^2}=\frac{q^2}{8\pi\epsilon_0}\left(\frac{1}{a}-\frac{1}{b}\right)
$$

Check with superposition: W₁ = q²/(8πε₀a), W₂ = q²/(8πε₀b), and the cross term ε₀∫**E**₁ · **E**₂ dτ is non-zero only outside b, where **E**₂ = −**E**₁:

$$
\epsilon_0\int_b^\infty\left(-\frac{q^2}{(4\pi\epsilon_0)^2r^4}\right)4\pi r^2\,dr=-\frac{q^2}{4\pi\epsilon_0b}
$$

Total: q²/(8πε₀)[1/a + 1/b − 2/b] = q²/(8πε₀)(1/a − 1/b). ✓ In the panel choose "Shells: +q at R, −q at 2R" to see the energy confined between them.

[[sim:edensity m=two]]

## 5. Summary

> **Summary:** ½ Σ qᵢVᵢ leaves out the (infinite) self-energy of point charges and can be negative; (ε₀/2)∫E² dτ includes it and is never negative. Where the energy "lives" is bookkeeping in electrostatics, but (ε₀/2)E² as a field energy density is essential later. Energy is quadratic, so it does not superpose: W = W₁ + W₂ + ε₀∫E₁ · E₂ dτ.
