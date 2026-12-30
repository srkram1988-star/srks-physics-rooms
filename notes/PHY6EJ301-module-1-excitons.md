---
title: "Excitons and Electron Confinement"
date: 2026-12-27
order: 13
unit: 3
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(h) (Eq. 5.87, Fig. 5.29, Table of effective masses in reference 14, exercise 24). This note explains the ideas in my own words.

## 1. What is an exciton?

Shine light on a semiconductor. If the photon has enough energy, it lifts an electron from the valence band to the conduction band and leaves an empty place behind, the **hole**. The hole acts as a positive charge. The two attract, and they can circle each other as a pair. This bound electron–hole pair is an **exciton**. After a short time the electron falls back into the hole and the pair gives out a photon.

Because the pair is bound, creating it needs slightly **less** energy than creating a free electron and a free hole.

[[sim:exciton]]

Follow the five steps above the picture: a photon goes in, the pair forms and circles, and light comes out again. In the last step the crystal is smaller than the pair would like to be. The monitor draws the crystal and the exciton to the same scale, and it compares the binding energy with the thermal energy. Section 4 explains why the walls then take over.

## 2. A hydrogen atom inside a crystal

The Schrödinger equation of the pair is

$$
\left[-\frac{\hbar^2}{2m_h^*}\nabla_h^2-\frac{\hbar^2}{2m_e^*}\nabla_e^2-\frac{e^2}{4\pi\epsilon_0\epsilon_r|\mathbf{r}_e-\mathbf{r}_h|}\right]\psi=E\psi
$$

This is hydrogen with two changes:

1. **The mass.** Both partners move round their centre of mass, so use the reduced mass

$$
\frac{1}{\mu}=\frac{1}{m_e^*}+\frac{1}{m_h^*}
$$

2. **The crystal.** The other electrons weaken the attraction by the dielectric constant ε_r.

Put these into Bohr's formulas:

$$
a_{ex}=\epsilon_r\,\frac{m_0}{\mu}\,(0.053\ \text{nm}),\qquad E_b=\frac{\mu/m_0}{\epsilon_r^2}\,(13.6\ \text{eV})
$$

With μ ≈ 0.1 m₀ and ε_r ≈ 10, the exciton is about **100 times larger** than a hydrogen atom and its binding is about **1000 times weaker**.

**Mechanics comparison.** Two skaters holding a rope circle a point between them, and the lighter one swings on the wider circle. In an exciton the electron is usually lighter, so it makes the larger circle.

## 3. Two kinds

| | Mott–Wannier exciton | Frenkel exciton |
|---|---|---|
| Found in | semiconductors, large ε_r | materials with small ε_r, such as molecular crystals |
| Size | many atoms wide | about one unit cell |
| Binding energy | small (book: of the order of 0.1 eV; often only 5–60 meV) | large, about 1 eV |

## 4. Electron confinement

Now make the crystal smaller than the exciton. There is no room for the pair to orbit as it would like. The walls, and not the attraction, decide how the electron and hole move. This is **confinement**. Compare the radius R of the nanoparticle with a_ex:

- **R much larger than a_ex: weak confinement.** The exciton moves about as a whole, and the material is nearly bulk.
- **R smaller than a_ex: strong confinement.** Electron and hole are each trapped like a particle in a box.

> **SRK's tip:** The exciton radius tells you *when* a material becomes "nano". For CdS it is only 2–3 nm; for GaAs it is about 12 nm. GaAs shows quantum effects in much larger particles.

## 5. Exercise 24: why excitons matter more in nanostructures

In bulk at room temperature k_BT = 26 meV is enough to break weakly bound pairs, so excitons are seen mainly at low temperature. In a nanostructure the electron and hole are held close together. They attract more strongly, they cannot drift apart, and they meet more often. So the exciton survives and gives out light efficiently. The book notes that the lowest exciton of CdS is about 6 nm across, so any crystallite of about this size no longer behaves as bulk.

## 6. Worked examples

### Example A: CdSe

m_e* = 0.13, m_h* = 0.45 (in units of m₀), ε_r = 9.5. Then μ = 0.13 × 0.45/0.58 = 0.101 and

- a_ex = 9.5 × 0.0529/0.101 = **5.0 nm**
- E_b = 13.6 × 0.101/9.5² = 0.0152 eV = **15 meV**

### Example B: GaAs

With m_e* = 0.067, m_h* = 0.45 and ε_r = 12.9: μ = 0.058, a_ex = **11.7 nm** and E_b = **4.8 meV**. This is much less than 26 meV, so in bulk GaAs the exciton breaks up at room temperature.

## 7. Summary

> **Summary:** An exciton is an electron and a hole bound by their attraction. It is a hydrogen atom with reduced mass μ and dielectric constant ε_r: a_ex = 0.053 ε_r/μ nm and E_b = 13.6 μ/ε_r² eV (μ in units of m₀). Wannier excitons are large and weakly bound, Frenkel excitons small and strongly bound. When the particle is smaller than a_ex, confinement takes over.
