---
title: "Heisenberg’s Uncertainty Relation: Energy and Time"
date: 2026-12-27
order: 8
unit: 19
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.4 (second part). This note explains the ideas in my own words.

## 1. The relation

For any wave Δf Δt ~ ε. A particle has E = hf, so ΔE = hΔf. As before, the exact smallest product is ħ/2:

$$
\Delta E\,\Delta t\ \ge\ \frac{\hbar}{2},\qquad \Delta E\,\Delta t\sim\hbar\ \ \text{(for estimates)}
$$

Here Δt is the time available for the measurement, or the time for which the system lives.

ħ = 1.055 × 10⁻³⁴ J s = **6.58 × 10⁻¹⁶ eV s**. The second value is the useful one here.

## 2. Energy, mass and lifetime

A particle that lives only for a time τ has had no time to have an exact energy. Its energy is uncertain by

$$
\Delta E\sim\frac{\hbar}{\tau}
$$

A particle at rest has E₀ = mc². So if we measure the rest energy of many identical short-lived particles, we do not get one value but a **spread** of values of width ΔE. A shorter life gives a wider spread. This spread is called the **natural width**.

[[sim:energytime]]

> **SRK's tip:** A stable particle (the electron, the proton) can have an exact mass. A particle that decays cannot. For very short lives, physicists measure the width and **calculate the lifetime** from it.

## 3. Spectral lines

The same is true for an excited atom. If the atom stays in the excited state for a time τ, that level has a width ħ/τ. So the light given out is not perfectly sharp. No spectral line has zero width.

## 4. A loan of energy

One more way to read it: energy conservation cannot be checked better than ΔE in a time Δt ~ ħ/ΔE. In 1935 Yukawa used this for the nuclear force. A nucleon may give out a particle of rest energy mc² if the other nucleon takes it within Δt ~ ħ/mc². Moving at nearly c, it covers at most

$$
R\sim c\,\Delta t=\frac{\hbar}{mc}=\frac{\hbar c}{mc^2}
$$

The nuclear force has a range of about 1.4 fm. This gives mc² ≈ 197.3/1.4 = 141 MeV, very close to the pion (140 MeV).

**Mechanics comparison.** To find how fast a wheel turns, you count its turns for some time. Watch for one tenth of a second and the answer is rough. Watch for a minute and it is good. If the wheel stops after a tenth of a second, no better answer can be found by anyone.

## 5. Worked examples

### Example A: three mesons

| Particle | mc² | Lifetime τ | ΔE = ħ/τ | ΔE ÷ mc² |
|---|---|---|---|---|
| π⁺ or π⁻ | 140 MeV | 2.6 × 10⁻⁸ s | 2.5 × 10⁻⁸ eV | 2 × 10⁻¹⁶ |
| π⁰ | 135 MeV | 8.3 × 10⁻¹⁷ s | 7.9 eV | 6 × 10⁻⁸ |
| ρ | 765 MeV | 4.4 × 10⁻²⁴ s | 150 MeV | 0.2 |

For pions the spread is hidden by the errors of measurement. For the ρ meson it is 20 % of the mass and is easy to see. Its lifetime was found this way.

### Example B: width of a spectral line

An atom stays excited for 10 ns. ΔE = 6.58 × 10⁻¹⁶/10⁻⁸ = 6.6 × 10⁻⁸ eV, and Δf = ΔE/h = 1/(2πτ) = **16 MHz**. Compared with the frequency of light (about 5 × 10¹⁴ Hz) this is 3 parts in 10⁸.

### Example C: how long must we wait?

To measure an energy to 1 meV you need at least Δt ~ 6.58 × 10⁻¹⁶/10⁻³ = **0.66 ps**.

## 6. Summary

> **Summary:** ΔE Δt ≥ ħ/2, and ΔE ~ ħ/τ for a state of lifetime τ. Short-lived particles have a spread of rest energies, and spectral lines have a natural width. The same relation gives the range ħ/mc of a force carried by a particle of mass m.
