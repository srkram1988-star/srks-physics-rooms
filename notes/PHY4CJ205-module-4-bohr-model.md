---
title: "The Bohr Model: Postulates, Radii and Energies"
date: 2026-12-27
order: 8
unit: 24
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.5 (first part). This note explains the ideas in my own words.

## 1. The problem

In Rutherford’s atom the electron circles the nucleus as a planet circles the Sun. But a circling charge accelerates, and by classical theory an accelerating charge gives out radiation. It would lose energy and fall into the nucleus in about 10⁻¹¹ s. Real atoms last for ever.

In 1913 Niels Bohr cut the knot. He kept Newton and Coulomb but added new rules.

## 2. Bohr’s postulates

1. The electron moves in **circular orbits** around the nucleus, held by the Coulomb force.
2. Only certain orbits are allowed, the **stationary states**. In them the electron does **not** radiate, although it is accelerating.
3. The allowed orbits are those in which the angular momentum mvr is a whole number times ħ.
4. The atom gives out or takes in light only when the electron **jumps** from one stationary state to another. The photon carries the difference.

$$
mvr=n\hbar,\quad n=1,2,3,\dots\qquad\qquad hf=E_1-E_2
$$

n is the **quantum number**. The state n = 1 has the lowest energy and is called the **ground state**.

## 3. The radii (derivation)

For hydrogen (Z = 1) the Coulomb force gives the centripetal force:

$$
\frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2}=\frac{mv^2}{r}\quad\Longrightarrow\quad K=\frac12mv^2=\frac{1}{8\pi\varepsilon_0}\frac{e^2}{r}
$$

From the third postulate, v = nħ/mr. Put this in ½mv² and solve for r:

$$
r_n=\frac{4\pi\varepsilon_0\hbar^2}{me^2}\,n^2=a_0n^2,\qquad a_0=0.0529\ \text{nm}
$$

a₀ is the **Bohr radius**. The radii are a₀, 4a₀, 9a₀, 16a₀ and so on. No orbit exists between them.

[[sim:bohrfree]]

## 4. The energies

The potential energy is U = −e²/4πε₀r, which is −2K. So the total energy is

$$
E=K+U=-\frac{1}{8\pi\varepsilon_0}\frac{e^2}{r}
$$

With r = a₀n² this becomes

$$
E_n=-\frac{me^4}{32\pi^2\varepsilon_0^2\hbar^2}\frac1{n^2}=\frac{-13.60\ \text{eV}}{n^2}
$$

| n | r_n (nm) | E_n (eV) | L |
|---|---|---|---|
| 1 | 0.0529 | −13.60 | ħ |
| 2 | 0.212 | −3.40 | 2ħ |
| 3 | 0.476 | −1.51 | 3ħ |
| 4 | 0.847 | −0.85 | 4ħ |
| ∞ | ∞ | 0 | |

**Physical significance.** The minus sign means that the electron is **bound**. You must give it energy to set it free. The energy needed from the ground state, 13.6 eV, is the **ionization** (or binding) energy. The energy above the ground state, E_n − E₁, is the **excitation energy**: 10.2 eV for n = 2.

> **SRK's tip:** For every orbit K = −E and U = 2E. So for E = −3.4 eV, K = +3.4 eV and U = −6.8 eV. When n goes up, the total energy goes **up** and the kinetic energy goes **down**.

**Mechanics comparison.** A satellite can circle the Earth at any height. It obeys only the first part of Bohr’s theory. An atom is like a staircase: you can stand on step 1 or step 2, but not between them. And like a satellite, an electron in a higher orbit moves more slowly but has more total energy.

## 5. Why nħ? The standing wave

Ten years later de Broglie gave a picture for the third postulate. The wave of the electron must fit around the orbit and meet itself in step:

$$
2\pi r=n\lambda=n\frac{h}{mv}\quad\Longrightarrow\quad mvr=n\hbar
$$

[[sim:bohrnano]]

## 6. Worked examples

### Example A: angular momentum from energy (Calicut, April 2026)

The energy of the electron in a hydrogen atom is −1.51 eV. Then n² = 13.6/1.51 = 9, so n = 3 and L = 3ħ = 3 × 1.055 × 10⁻³⁴ = **3.16 × 10⁻³⁴ J s**.

### Example B: speed in the first orbit

v = ħ/ma₀ = 1.055 × 10⁻³⁴/(9.11 × 10⁻³¹ × 5.29 × 10⁻¹¹) = **2.19 × 10⁶ m/s**. This is c/137, so we need no relativity. In the n-th orbit v = 2.19 × 10⁶/n m/s.

### Example C: turns per second

In n = 1 the electron makes v/2πr = 2.19 × 10⁶/(2π × 5.29 × 10⁻¹¹) = **6.6 × 10¹⁵** turns each second.

### Example D: a very large atom

For n = 100, r = 10⁴a₀ = 0.53 μm, as large as a small bacterium. The binding energy is only 1.36 meV, so a weak touch breaks the atom.

## 7. Summary

> **Summary:** Bohr allowed only orbits with mvr = nħ and said that the electron does not radiate in them. For hydrogen this gives r_n = 0.0529n² nm and E_n = −13.6/n² eV. In every orbit K = −E and U = 2E. The rule means that a whole number of electron waves fits around the orbit.
