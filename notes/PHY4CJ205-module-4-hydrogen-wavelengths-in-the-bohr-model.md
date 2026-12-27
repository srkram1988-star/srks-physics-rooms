---
title: "The Hydrogen Wavelengths in the Bohr Model"
date: 2026-12-27
order: 9
unit: 24
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.5 (the hydrogen wavelengths in the Bohr model). This note explains the ideas in my own words.

## 1. The photon of a jump

An electron falls from a level n₁ to a lower level n₂. The atom loses the energy E₁ − E₂, and a photon carries it away:

$$
hf=E_{n_1}-E_{n_2}=13.60\ \text{eV}\left(\frac1{n_2^2}-\frac1{n_1^2}\right)
$$

With λ = c/f,

$$
\frac1\lambda=R_\infty\left(\frac1{n_2^2}-\frac1{n_1^2}\right),\qquad R_\infty=\frac{me^4}{64\pi^3\varepsilon_0^2\hbar^3c}=1.097373\times10^7\ \text{m}^{-1}
$$

This is just the Rydberg formula. But R is no longer a number read from a photograph. It comes from m, e, ħ, ε₀ and c, and the value is right. **This was Bohr’s great success.**

> **SRK's tip:** For quick work use λ (nm) = 1240/ΔE (eV) with ΔE = 13.6(1/n₂² − 1/n₁²). Or use 1/R = **91.13 nm**: λ = 91.13/(1/n₂² − 1/n₁²) nm.

[[sim:hlevels]]

## 2. The series explained

All lines of one series end on the **same lower level**.

| Series | Ends on | Largest photon energy |
|---|---|---|
| Lyman | n = 1 | 13.6 eV |
| Balmer | n = 2 | 3.40 eV |
| Paschen | n = 3 | 1.51 eV |

The series limit is a free electron with zero energy (n = ∞) that falls to that level.

The Ritz principle is also clear now. A jump 3 → 1 has the same total energy as 3 → 2 followed by 2 → 1.

## 3. Why a cold gas does not absorb visible light

An atom can take in a photon only if the energy fits **exactly** to a higher level. In a cold gas all atoms are in the ground state, n = 1, because the thermal energy (0.026 eV) is far less than 10.2 eV. So only jumps that **start** from n = 1 are possible. These are the Lyman lines, in the ultraviolet. To absorb a Balmer line, the atom would already have to be in n = 2.

So the absorption spectrum of cold hydrogen shows **only the Lyman series**. The puzzle of Unit 23 is solved. (Hot stars have some atoms in n = 2, so they do show dark Balmer lines.)

If the photon has more than 13.6 eV, any energy will do. The electron is set free and keeps the rest as kinetic energy: K = hf − 13.6 eV.

**Mechanics comparison.** Try to put a ball on a shelf with one throw, in such a way that it comes to rest there. Too little energy and it does not reach the shelf. Too much and it does not stay. Only the exact energy will do. If you throw it out of the window, any energy above the minimum is good.

## 4. How many lines?

Atoms excited to level n can fall back in many ways. In a large group of atoms, each pair of levels gives one line. So the number of different lines is

$$
\frac{n(n-1)}{2}
$$

From n = 4 there are 6 lines. One single atom gives at most n − 1 photons on its way down.

## 5. Worked examples

### Example A: two Balmer lines

- 3 → 2: λ = 91.13/(1/4 − 1/9) = 91.13 × 36/5 = **656.1 nm** (red)
- 4 → 2: λ = 91.13/(1/4 − 1/16) = 91.13 × 16/3 = **486.0 nm** (blue-green)

### Example B: Lyman alpha

2 → 1: ΔE = 13.6 × 3/4 = **10.2 eV** and λ = 121.5 nm.

### Example C: a photon of 12.75 eV

E₁ + 12.75 = −0.85 eV. This is the level n = 4. So the photon is absorbed, and the gas can then give out 6 different lines. A photon of 12.5 eV finds no level and passes through.

### Example D: recoil

When Lyman alpha is given out, the atom recoils with p = E/c = 10.2 eV/c. Its speed is v = pc/(Mc²) × c = 10.2/(938.8 × 10⁶) × 3 × 10⁸ = **3.3 m/s**. The energy lost in this way is only 5.5 × 10⁻⁸ eV, so we may forget it.

## 6. Summary

> **Summary:** The photon of a jump has hf = 13.6(1/n₂² − 1/n₁²) eV, which gives the Rydberg formula with R calculated from known constants. Each series ends on one level. Cold hydrogen absorbs only the Lyman lines, because all its atoms are in n = 1. Photons above 13.6 eV ionize the atom.
