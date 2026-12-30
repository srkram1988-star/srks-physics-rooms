---
title: "Atoms with Z > 1: One-Electron Ions"
date: 2026-12-27
order: 10
unit: 24
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.5 (atoms with Z > 1). This note explains the ideas in my own words.

## 1. One electron, a larger nucleus

Bohr’s theory works for any system with **one electron**: He⁺ (Z = 2), Li²⁺ (Z = 3), Be³⁺ (Z = 4) and so on. These are called hydrogen-like ions. The only change is that the nucleus has the charge Ze. So wherever e² stands in the formulas for the force, write Ze²:

$$
r_n=\frac{4\pi\varepsilon_0\hbar^2}{Zme^2}n^2=\frac{a_0n^2}{Z}
$$

$$
E_n=-\frac{m(Ze^2)^2}{32\pi^2\varepsilon_0^2\hbar^2}\frac1{n^2}=-(13.60\ \text{eV})\frac{Z^2}{n^2}
$$

> **SRK's tip:** Radius goes as **n²/Z**, speed as **Z/n**, energy as **Z²/n²**. Learn these three and you can solve almost any one-electron problem from the hydrogen values.

[[sim:bohrwave]]

## 2. Physical significance

- A larger Z pulls the orbits in. In He⁺ the first orbit is half as large as in hydrogen.
- Energies grow as Z². One factor Z comes from the larger charge and the other from the smaller radius.
- Wavelengths shrink as 1/Z². The 2 → 1 line of hydrogen (121.5 nm) becomes 30.4 nm in He⁺. In heavy ions it is an X-ray.

The wavelengths are

$$
\frac1\lambda=R_\infty Z^2\left(\frac1{n_2^2}-\frac1{n_1^2}\right)
$$

[[sim:hlevels Z=2 a=4 b=2]]

**An interesting overlap.** In He⁺ (Z = 2) a jump between **even** levels gives almost the same wavelength as in hydrogen, because 4(1/4² − 1/6²) = 1/2² − 1/3². So the He⁺ line 6 → 4 lies at the place of hydrogen’s red line. In 1896 such lines were found in the light of a star and were taken for a new kind of hydrogen. Bohr showed that they belong to He⁺.

**Mechanics comparison.** If the Sun had twice its mass, a planet with the same angular momentum would circle at half the distance and be bound four times as strongly. The numbers follow the same pattern, n²/Z and Z².

## 3. The limit of the model

With two or more electrons, the electrons also repel each other. The simple model has no way to include this. For neutral helium Bohr’s method does not give the right energy (24.6 eV is needed to remove the first electron). The formulas above are safe **only** when a single electron is left. For the second electron of helium they work: He⁺ needs 13.6 × 4 = 54.4 eV.

## 4. Worked examples

### Example A: Be³⁺

Find the two longest wavelengths of the series that ends on n = 2 in Be³⁺ (Z = 4). Hydrogen has 656.1 and 486.0 nm for this series. Divide by Z² = 16:

- 3 → 2: 656.1/16 = **41.0 nm**
- 4 → 2: 486.0/16 = **30.4 nm**

Both are in the far ultraviolet.

### Example B: Li²⁺

The ground state energy is −13.6 × 9 = **−122.4 eV**. The radius of the first orbit is 0.0529/3 = 0.0176 nm.

### Example C: which orbit?

Which orbit of Be³⁺ has the same radius as the first orbit of hydrogen? n²/4 = 1, so **n = 2**. Its energy is −13.6 × 16/4 = −54.4 eV.

### Example D: speed in a heavy ion

In U⁹¹⁺ (Z = 92) the electron in n = 1 would have v = 92c/137 = 0.67c. This is too fast for a theory without relativity, so for heavy ions Bohr’s formula is only roughly right.

## 5. Summary

> **Summary:** For one electron and a nucleus Ze: r_n = a₀n²/Z, v_n ∝ Z/n, E_n = −13.6Z²/n² eV and λ ∝ 1/Z². These hold for He⁺, Li²⁺, Be³⁺ and so on. They fail when two or more electrons are present, because the electrons repel each other.
