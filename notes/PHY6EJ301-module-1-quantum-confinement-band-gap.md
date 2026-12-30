---
title: "Quantum Confinement Effect: the Band Gap Grows"
date: 2026-12-27
order: 14
unit: 3
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(i) (Eq. 5.88, Table 5.2, Figs. 5.6, 5.30 and 5.31). This note explains the ideas in my own words.

## 1. The effect

Take one semiconductor and grind it, in effect, into smaller and smaller crystals. When the crystals are comparable with the exciton (a few nanometres), the **band gap becomes larger**. The material absorbs and gives out light of shorter wavelength. This is a **blue shift**.

The reason is the particle in a box. The electron and the hole are both squeezed, so both gain confinement energy, and the photon must supply it:

$$
\Delta E=E_g(\text{nano})-E_g(\text{bulk})=\frac{h^2}{8\mu r^2}-\frac{1.8\,e^2}{4\pi\epsilon_0\epsilon_r\,r}-0.248\,E_R^*
$$

This is Eq. 5.88 for the lowest state (n = 1), written in SI units. It is often called the **Brus equation**. Here r is the radius of the dot, μ is the reduced mass of electron and hole, and E*_R is the binding energy of the bulk exciton.

| Term | Meaning | Depends on size as |
|---|---|---|
| h²/8μr² | energy of confinement; **raises** the gap | 1/r² |
| 1.8e²/4πε₀ε_r r | attraction of electron and hole; **lowers** the gap | 1/r |
| 0.248 E*_R | small correction for their joint motion | constant |

At small r the 1/r² term wins, and the gap grows.

[[sim:dotgap]]

Follow the five steps above the picture. An ultraviolet lamp gives energy to the dots, and each dot returns it as light of its own colour. Make the dot smaller: the electron has less room, the gap grows and the bottle turns from red through green to blue. Step 4 puts five sizes side by side.

**Mechanics comparison.** Shorten a guitar string and the note goes up. Shrink a dot and its "note", the colour of its light, goes up in frequency too.

> **SRK's tip:** Smaller dot → larger gap → shorter wavelength → **bluer** light. Larger dot → **redder** light. The material is the same; only the size changes.

## 2. Counting confinement and freedom

Section 1.5 of Book 2 (S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition) sums up electron confinement in a table that is easy to remember:

| Confined in | Free in | Name | Structure |
|---|---|---|---|
| 1 dimension | 2 | 2D, quantum well | thin film, nanosheet |
| 2 dimensions | 1 | 1D, quantum wire | nanowire |
| 3 dimensions | 0 | 0D, quantum dot | nanoparticle |

The two numbers always add up to 3. The gap grows most in the dot, because all three directions add confinement energy.

## 3. The measurements

The book's authors made nanoparticles of p-type CuAlO₂ and measured the gap:

| Particle size (nm) | Band gap (eV) |
|---|---|
| more than 90 (bulk) | 3.34 |
| 60 | 3.60 |
| 30 | 3.72 |
| 20 | 3.84 |
| 10 | 3.94 |

The light they give out shifts the same way: 3.56 eV (348.5 nm), then 3.61 eV (343.6 nm), then 3.66 eV (339.0 nm) as the size falls. Choose **5. A real measurement** in the panel to see the graph of the gap.

**CdSe quantum dots** show it best (Fig. 5.6): bottles of the same compound shine from blue to red under one lamp, the smallest dots blue and the largest red.

## 4. How far can we trust the formula?

- The model puts infinitely high walls round the dot. Real walls are lower and the wave leaks out a little, so for r below about 2 nm the formula gives **too large** a shift.
- For large r the 1/r term is the larger one, and the formula falls slightly **below** the bulk gap. It is not meant for that range.
- In the panel the numbers for CdSe, CdS and GaAs use typical values of m* and ε_r from handbooks.

## 5. Uses

Quantum dots in television screens, coloured markers for cells in biology, solar cells tuned to part of the spectrum, and small lasers. All use one idea: **choose the size and you choose the colour**.

## 6. Worked examples

### Example A: a CdSe dot of radius 2.5 nm

E_g(bulk) = 1.74 eV, μ = 0.101 m₀, ε_r = 9.5, E*_R = 0.0152 eV.

- Confinement: 0.376/(0.101 × 2.5²) = **+0.597 eV**
- Attraction: 1.786 × 1.44/(9.5 × 2.5) = **−0.108 eV** (using e²/4πε₀ = 1.44 eV nm)
- Last term: 0.248 × 0.0152 = **−0.004 eV**

Gap = 1.74 + 0.597 − 0.108 − 0.004 = **2.22 eV**, so λ = 1240/2.22 = **557 nm**: green. Bulk CdSe is at 713 nm, a deep red.

### Example B: halve the radius

If r is halved the confinement term becomes 4 times larger and the attraction term only 2 times. That is why confinement wins in small dots.

## 7. Summary

> **Summary:** When a semiconductor crystal is about as small as its exciton, its band gap grows: ΔE = h²/8μr² − 1.8e²/4πε₀ε_r r − 0.248E*_R. The first term, from confinement, is the largest in small dots. Smaller dots absorb and emit bluer light. In CuAlO₂ the gap rises from 3.34 eV in bulk to 3.94 eV at 10 nm.
