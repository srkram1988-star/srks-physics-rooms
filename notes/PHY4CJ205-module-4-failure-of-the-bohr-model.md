---
title: "The Failure of the Bohr Model"
date: 2026-12-27
order: 13
unit: 27
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.8 (deficiencies of the Bohr model). This note explains the ideas in my own words.

Bohr’s model gives the wavelengths of hydrogen to better than 0.1 %. Yet it is not the right theory of the atom. Some of its faults can be repaired. Others go to its heart.

## 1. Faults that can be repaired

**(a) The nucleus is not at rest.** We assumed that the nucleus does not move. In truth both the electron and the nucleus circle their common centre of mass. The repair is simple: replace the electron mass m_e by the **reduced mass**

$$
m=\frac{m_eM}{m_e+M}
$$

For hydrogen m = 0.99946 m_e. The Rydberg constant becomes a little **smaller**, and all wavelengths become 0.05 % **longer**:

$$
R=\frac{R_\infty}{1+m_e/M}
$$

> **SRK's tip:** In the third edition this formula is printed as R = R∞(1 + m_e/m_p). That is a slip. The reduced mass is smaller than m_e, so R must be smaller than R∞: **divide**, do not multiply. The book’s next sentence, that the wavelengths increase, is right.

[[sim:redmass]]

**(b) Wavelengths are measured in air.** Light in air is slower than in vacuum by a factor of 1.0003, so measured wavelengths are 0.03 % **shorter** than the vacuum values.

Put both together for the red line: 656.11 nm (simple theory) × 1.00054 = 656.47 nm in vacuum, ÷ 1.00028 = **656.29 nm** in air. The measured value is 656.28 nm.

## 2. Faults that cannot be repaired

**(a) Only one electron.** For helium and all larger neutral atoms the model gives wrong energies. It has no good way to treat the force between electrons.

**(b) No intensities.** Some lines are bright and some are weak. The model says nothing about this.

**(c) No fine structure.** Under a good instrument many lines are seen to be close pairs, called **doublets**. The red line of hydrogen is itself a pair. This comes from the spin of the electron, which Bohr’s model does not know.

**(d) Wrong angular momentum.** The model says that the ground state of hydrogen has L = ħ. Experiments show that it has **L = 0**. A classical orbit with L = 0 is impossible.

**(e) It breaks the uncertainty relation.** If the orbit lies in the xy plane, then z = 0 exactly and p_z = 0 exactly. So Δz Δp_z = 0. Heisenberg requires at least ħ/2. An electron cannot move on a sharp path in a flat plane.

Faults (d) and (e) show that the picture of a small planet on a sharp orbit is wrong. In quantum mechanics the electron of the ground state is a round cloud of probability. Choose “Flat ring or round cloud?” in the panel.

## 3. What remains true

- Atoms have **stationary states** with definite energies.
- Light is given out in jumps, with hf = E₁ − E₂.
- The energies −13.6/n² eV are right for hydrogen.
- a₀ is the most likely distance of the electron in the ground state, and it sets the size of atoms.

So the model is still a useful first picture. It was the bridge from classical physics to quantum mechanics.

**Mechanics comparison.** A map of a town drawn on flat paper is excellent for finding a street. For flying round the world it is wrong, because the Earth is not flat. You do not throw the map away. You learn where it can be used.

## 4. Worked examples

### Example A: heavy hydrogen

In deuterium the nucleus is twice as heavy, so m = 0.99973 m_e. The red line is at 656.29 nm in vacuum, against 656.47 nm in ordinary hydrogen. The shift of **0.18 nm** led Harold Urey to the discovery of deuterium in 1931.

### Example B: positronium

An electron and a positron circle each other. M = m_e, so m = m_e/2. All energies are halved: E₁ = **−6.8 eV**. All wavelengths are doubled: Lyman alpha is at 243 nm.

### Example C: muonic hydrogen

A muon (207 m_e) takes the place of the electron. m = 207 × 1836/(207 + 1836) = 186 m_e. The radius is 186 times smaller, 0.28 pm, and the energy is 186 times larger, **−2.53 keV**. Here a fixed nucleus would be a bad guess: the error is 11 %.

## 5. Summary

> **Summary:** Two small errors of the Bohr model can be repaired: the motion of the nucleus (use the reduced mass, 0.05 %) and the effect of air (0.03 %). The deep faults cannot: it fails for more than one electron, gives no intensities or doublets, gives L = ħ in place of 0, and breaks the uncertainty relation. Its energy levels and quantum jumps remain true.
