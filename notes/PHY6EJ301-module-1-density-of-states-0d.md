---
title: "Density of States and the Zero-Dimensional (0D) Solid"
date: 2026-12-27
order: 15
unit: 4
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 3.3 (Eqs. 3.2 – 3.6 and 3.11, Fig. 3.5). This note explains the ideas in my own words.

> **Where to find it:** The syllabus points to Chapter V, but in this book the density of states is in **Chapter 3, section 3.3**. The syllabus also gives sections 1.5 and 1.5.2 of Book 2 (Kulkarni) for this module.

## 1. What is the density of states?

Knowing the allowed energies is not enough. We also need to know **how many** states there are near each energy. The **density of states** (DOS) ρ(E) is defined so that

$$
\rho(E)\,dE=\text{number of states between }E\text{ and }E+dE
$$

It is usually given per unit volume (per unit area in 2D, per unit length in 1D). The number of states up to energy E is the integral

$$
N(E)=\int_0^{E}\rho(E')\,dE',\qquad \rho(E)=\frac{dN}{dE}
$$

**Mechanics comparison.** Think of a stadium. The seats are the states and the height of a row is the energy. ρ(E) tells you how many seats there are at each height. It does not say whether anyone is sitting there.

## 2. Filling the states

Whether a state is occupied is given by the Fermi–Dirac function

$$
f(E)=\frac{1}{1+e^{(E-E_F)/k_BT}}
$$

At T = 0 every state below the Fermi energy E_F is full and every state above it is empty. At any higher temperature, f = ½ exactly at E = E_F. The number of electrons is

$$
n=\int\rho(E)\,f(E)\,dE
$$

So ρ(E) decides how a material conducts, absorbs light and stores heat. Change the shape of ρ(E) by changing the dimension, and all of these change.

## 3. The 0D solid

In a quantum dot nothing is free to move over a distance. All three directions are quantised, and the only energies are

$$
E_i=\frac{h^2}{8m^*L^2}\left(n_x^2+n_y^2+n_z^2\right)
$$

Between these values there are **no states at all**. At each E_i there are 2 states (spin up and spin down), or more if the level is degenerate. A quantity that is zero everywhere except at a point, but adds up to a fixed number, is written with the **delta function**:

$$
\rho_{0D}(E)=\sum_i2\,\delta(E-E_i)
$$

The sum runs over every orbital state i. The number of states up to E is then a staircase that jumps by 2 for each orbital state passed:

$$
N_{0D}(E)=\sum_i2\,H(E-E_i)
$$

H is the step function: 0 below E_i, and 1 from E_i upwards.

[[sim:dosdim m=0]]

> **SRK's tip:** For a dot, do not look for a smooth curve. The DOS is a set of **sharp lines**, like the spectrum of an atom. This is why a quantum dot is called an *artificial atom*, and why its light has such a pure colour.

## 4. All four dimensions together

| Dimension | Structure | ρ(E) goes as | Shape |
|---|---|---|---|
| 3D | bulk | E^½ | smooth curve |
| 2D | sheet, thin film | constant | steps |
| 1D | wire | E^(−½) | spikes |
| 0D | dot | δ(E − E_i) | lines |

The pattern is E^(d/2 − 1) for d free directions. For the wire the book gives

$$
\rho_{1D}(E)=\frac{1}{\pi}\left(\frac{2m^*}{\hbar^2}\right)^{1/2}\sum_i\frac{n_i\,H(E-E_i)}{(E-E_i)^{1/2}}
$$

where n_i is the number of sub-bands starting at E_i. Change the dimension in the panel to see all four.

## 5. Worked examples

### Example A: states of a GaAs dot

A cubic GaAs dot of side 10 nm has E₀ = 56.1 meV. How many states, with spin, lie below 0.60 eV?

0.60 eV is 10.7E₀, so count the levels up to 10E₀: 3E₀ (1 orbital), 6E₀ (3) and 9E₀ (3). That is 7 orbital states, so **14 states** with spin.

### Example B: how full?

At 300 K (k_BT = 25.9 meV), a state 0.10 eV above E_F has f = 1/(1 + e^{3.87}) = **0.020**. A state 0.10 eV below E_F has f = 0.980.

## 6. Summary

> **Summary:** ρ(E) dE is the number of states between E and E + dE. In a dot all directions are quantised, so ρ_0D = Σ 2δ(E − E_i): sharp lines with nothing between them. With d free directions ρ ∝ E^(d/2 − 1): √E in bulk, constant in a sheet and 1/√E in a wire. How the states are filled is given by the Fermi–Dirac function.
