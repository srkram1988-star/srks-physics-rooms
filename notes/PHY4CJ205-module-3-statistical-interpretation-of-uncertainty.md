---
title: "What Δx and Δp Really Mean"
date: 2026-12-27
order: 9
unit: 19
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.4 (statistical interpretation). This note explains the ideas in my own words.

## 1. Δp is a spread

Let one electron pass a slit and measure its p_x. The result is one number, perhaps large, perhaps nearly zero, and nobody can predict it. Repeat with a thousand electrons prepared in the same way. The results are spread around an average.

The slit pushes equally often to both sides, so the average of p_x is zero. But the **spread** is not zero. We measure the spread by the root-mean-square, the same standard deviation that is used in statistics:

$$
\Delta p_x=\sqrt{(p_x^2)_{av}-(p_{x,av})^2}
$$

When the average is zero this is just the square root of the average of p_x².

[[sim:pstat]]

> **SRK's tip:** Δp is a property of **many** results, not an error in **one** result. One measurement gives one p_x and tells nothing about Δp.

**Mechanics comparison.** The wind pushes a hanging bell left and right all day. Its average displacement is zero, but nobody would say that the bell is at rest. The rms displacement tells how strong the shaking is.

## 2. A closed-in particle cannot be at rest

If a particle is held in a region of size Δx, then Δp_x is at least about ħ/Δx. The average of p_x is zero, because the particle stays in the region. So the average of p_x² is about (ħ/Δx)², and the particle has kinetic energy:

$$
K\approx\frac{(\Delta p)^2}{2m}\approx\frac{\hbar^2}{2m(\Delta x)^2}
$$

This is the smallest kinetic energy it can have. A smaller cage gives a more energetic particle, and a lighter particle is harder to cage. Choose “Energy of a confined particle” in the panel.

## 3. Can electrons live in the nucleus?

Before the neutron was discovered in 1932, some physicists thought that electrons lived inside the nucleus. A nucleus is about 10⁻¹⁴ m wide. Then

$$
\Delta p\,c\sim\frac{\hbar c}{\Delta x}=\frac{197\ \text{MeV fm}}{10\ \text{fm}}=19.7\ \text{MeV}
$$

This is far more than the rest energy, 0.511 MeV, so K = √(19.7² + 0.511²) − 0.511 = **19 MeV**. The electrons that come out in beta decay have only about 1 MeV. So the electron is **not** kept in the nucleus. It is made at the moment of decay.

A proton has a mass of 938 MeV/c². In the same space it needs only 19.7²/(2 × 938) = 0.2 MeV. That is no problem, so protons and neutrons can live there.

## 4. The size of the hydrogen atom

Hold an electron at a distance r from a proton. Then p ~ ħ/r, and the total energy is

$$
E(r)=\frac{\hbar^2}{2mr^2}-\frac{e^2}{4\pi\varepsilon_0 r}
$$

If r is large, the attraction is weak. If r is small, the kinetic energy is huge. The smallest total is where dE/dr = 0, which gives r = 4πε₀ħ²/me² = **0.053 nm** and E = −**13.6 eV**. The uncertainty relation is what stops the atom from falling in. (Taking exactly p = ħ/r gives the exact answers by luck. The method is only an estimate.)

## 5. Worked examples

### Example A: five results

Five electrons give p_x = −3, −1, 0, 1, 3 (in 10⁻²⁵ kg m/s). The average is 0. The average of the squares is (9 + 1 + 0 + 1 + 9)/5 = 4. So Δp_x = **2 × 10⁻²⁵ kg m/s**. The slit was about ħ/Δp = 0.53 nm wide.

### Example B: a billiard ball

A ball of 0.1 kg rests on a table 1 m wide. Δv ~ ħ/(mΔx) = 1.05 × 10⁻³⁴/0.1 = **10⁻³³ m/s**. Even in the whole age of the universe it would move less than the width of a nucleus.

### Example C: an electron in an atom

Δx = 0.1 nm: K ≈ ħ²/2mΔx² = 0.0381 eV nm²/(0.01 nm²) = **3.8 eV**. This is the size of chemical energies. The uncertainty relation sets the scale of chemistry.

## 6. Summary

> **Summary:** Δx and Δp are standard deviations of many measurements on particles prepared in the same way. A particle shut in a region Δx has kinetic energy of about ħ²/2mΔx². So an electron cannot live in a nucleus (it would need about 19 MeV), and an atom cannot shrink below about 0.05 nm.
