---
title: "Density of States in a Two-Dimensional (2D) Potential Box"
date: 2026-12-27
order: 16
unit: 5
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 3.3 (Eq. 3.4 and Fig. 3.5). This note explains the ideas in my own words.

The book states the result. Here it is derived step by step, because the derivation is what an examination asks for.

## 1. Counting states in a 2D box

Take a square sheet of side L. The allowed energies are

$$
E=\frac{h^2}{8mL^2}\left(n_x^2+n_y^2\right)
$$

Plot every state as a point (n_x, n_y). The points form a square grid, **one point per unit area**. Now let

$$
n^2=n_x^2+n_y^2=\frac{8mL^2E}{h^2}
$$

All states with energy below E lie inside a circle of radius n. Only positive n_x and n_y count, so we need **one quarter** of the circle. Two electrons (spin up and spin down) fit in each point:

$$
N=2\times\frac{1}{4}\times\pi n^2=\frac{\pi}{2}\cdot\frac{8mL^2E}{h^2}=\frac{4\pi mL^2}{h^2}\,E
$$

**In the clean room.** Every ball on the board is one allowed state, placed at its whole numbers n_x and n_y. The orange curve is the energy E. Press **Raise E** and the balls inside the curve turn blue. The monitor compares their number with the area of the quarter circle. The count stays a little below the formula, because the curve cuts through the squares at the edge. The difference matters less and less as n grows.

[[sim:kspace m=2]]

## 2. The result

Differentiate with respect to E and divide by the area L²:

$$
\rho_{2D}(E)=\frac{1}{L^2}\frac{dN}{dE}=\frac{4\pi m^*}{h^2}=\frac{m^*}{\pi\hbar^2}
$$

There is **no E in it**. In two dimensions the density of states is constant.

**Why constant?** As E grows, the ring between n and n + dn gets longer in proportion to n. But the energy rises as n², so a given dE covers a thinner ring, in proportion to 1/n. The two effects cancel exactly.

> **SRK's tip:** Why a **quarter** and not the whole circle? In a box with hard walls, −n gives the same wave as +n (sin changes only its sign), so it is not a new state. In k-space with travelling waves you use the whole circle, but the points are twice as far apart each way. Both give m*/πħ².

## 3. A real sheet has steps

A real sheet has a thickness t, with sub-bands starting at E_i = i²h²/8m*t². Each sub-band adds the same constant when E passes its starting point:

$$
\rho_{2D}(E)=\frac{m^*}{\pi\hbar^2}\sum_iH(E-E_i)
$$

This is Eq. 3.4: a **staircase**, with steps of equal height at E₁, 4E₁, 9E₁, …

Look at the shelves of the sheet in the panel. From E₀ to 4E₀ every shelf holds the same number of balls. From 4E₀ to 9E₀ every shelf holds twice as many, and above 9E₀ three times as many. Make the sheet thinner and the golden bars, where the sub-bands start, move up and apart.

[[sim:dosdim m=2]]

**Mechanics comparison.** Think of a hotel with equal floors at heights E₁, 4E₁, 9E₁. Every time you reach a new floor, you gain the same number of rooms.

## 4. Why it matters

In bulk the density of states is zero at the bottom of the band. In a sheet it jumps at once to its full value, so many electrons can sit at nearly the same energy. That helps a **quantum well laser** to start with a smaller current.

If only the first sub-band is filled, the number of electrons per unit area at T = 0 gives the Fermi energy directly:

$$
n_s=\frac{m^*}{\pi\hbar^2}\,(E_F-E_1)
$$

It is proportional to E_F − E₁. In 3D the electron density goes as the 3/2 power.

## 5. Worked examples

### Example A: numbers for GaAs

For a free electron mass, m₀/πħ² = 4.18 states per eV per nm². With m* = 0.067 m₀,

$$
\rho_{2D}=0.067\times4.18=0.280\ \text{eV}^{-1}\text{nm}^{-2}=2.80\times10^{13}\ \text{eV}^{-1}\text{cm}^{-2}
$$

### Example B: Fermi energy

A GaAs sheet holds 5 × 10¹¹ electrons per cm² in its first sub-band. Then E_F − E₁ = (5 × 10¹¹)/(2.80 × 10¹³) = 0.0179 eV = **17.9 meV**.

### Example C: when does the second sub-band start to fill?

For a 10 nm GaAs sheet E₂ − E₁ = 3 × 56.1 = 168 meV. So the first sub-band holds up to 0.168 × 2.80 × 10¹³ = **4.7 × 10¹² per cm²** before the second begins to fill at T = 0.

## 6. Summary

> **Summary:** In a 2D box the states are grid points inside a quarter circle, N = 4πmL²E/h², so ρ_2D = m*/πħ² per unit area, independent of energy. With sub-bands it becomes a staircase, ρ_2D = (m*/πħ²)ΣH(E − E_i). At T = 0 the number of electrons is proportional to E_F − E₁.
