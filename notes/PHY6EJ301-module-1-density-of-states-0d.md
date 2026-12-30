---
title: "Density of States and the Zero-Dimensional (0D) Solid"
date: 2026-12-27
order: 15
unit: 4
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 3.3 (Eqs. 3.2 – 3.6 and 3.11, Fig. 3.5). This note explains the ideas in my own words.

> **Where to find it:** The syllabus points to Chapter V of Book 1, but there the density of states is in **Chapter 3, section 3.3**. The syllabus also gives **sections 1.5 and 1.5.2 of Book 2** (S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, Eqs. 1.42 to 1.50, Figs. 1.9 to 1.12). Section 5 below follows Book 2.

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

**In the laser room.** The rack beside the crystal works like the seats of a stadium. Each shelf is a small range of energy, and each ball is a place (a state) for an electron. For the dot most shelves are empty. Press **Fill** to raise the energy E, then choose the wire, the sheet and the bulk crystal and see how the shelves fill up.

Now move the **thickness t**. The energies go as 1/t², so in a thinner dot the golden levels move up and the gaps between them open. From t = 10 nm to t = 5 nm every level and every gap becomes 4 times larger.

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

## 5. The short derivation of Book 2

Book 2 finds the density of states of a one-dimensional box in three lines. It is a good answer for a short question. Start from the energy levels in a box of length a:

$$
E=\frac{h^2}{8m a^2}\,n^2\quad\Rightarrow\quad dE=\frac{h^2}{8ma^2}\,2n\,dn
$$

Turn it over, and put n = √(8ma²E/h²):

$$
D(E)=\frac{dn}{dE}=\frac{8ma^2}{h^2}\cdot\frac{1}{2n}=\frac{a}{h}\sqrt{\frac{2m}{E}}\ \propto\ E^{-1/2}
$$

This counts levels. With two spins in each level the number of states is twice as large, and dividing by a gives 2√(2m/E)/h for each unit of length. That is the same as the formula for ρ_1D in section 4.

**Why does it fall with energy?** The levels n²E₁ move further apart as n grows, so fewer of them fit into each small range of energy.

> **SRK's tip:** Remember the method, not only the result: write E in terms of n, differentiate, and turn dE/dn over. It works for any law E(n).

> **Two slips in Book 2:** Eq. 1.46 for the wire prints δ(E − ε_i)^(−1/2). There should be no δ: it is Σ(E − ε_i)^(−1/2), a set of spikes. Eq. 1.48 for the 3D box leaves out the factors π²/a², π²/b² and π²/c² of the three sides.

## 6. Worked examples

### Example A: states of a GaAs dot

A cubic GaAs dot of side 10 nm has E₀ = 56.1 meV. How many states, with spin, lie below 0.60 eV?

0.60 eV is 10.7E₀, so count the levels up to 10E₀: 3E₀ (1 orbital), 6E₀ (3) and 9E₀ (3). That is 7 orbital states, so **14 states** with spin.

### Example B: how full?

At 300 K (k_BT = 25.9 meV), a state 0.10 eV above E_F has f = 1/(1 + e^{3.87}) = **0.020**. A state 0.10 eV below E_F has f = 0.980.

### Example C: levels in a 1D box

An electron is in a box of length 100 nm. h²/8ma² = 0.376/100² = 3.76 × 10⁻⁵ eV. At E = 0.10 eV, n = √(0.10/3.76 × 10⁻⁵) = 51.6 and dn/dE = n/2E = **258 levels per eV**. At 0.40 eV it is half of this, 129 per eV.

## 7. Summary

> **Summary:** ρ(E) dE is the number of states between E and E + dE. In a dot all directions are quantised, so ρ_0D = Σ 2δ(E − E_i): sharp lines with nothing between them. With d free directions ρ ∝ E^(d/2 − 1): √E in bulk, constant in a sheet and 1/√E in a wire. How the states are filled is given by the Fermi–Dirac function. In a 1D box D(E) = dn/dE = (a/h)√(2m/E).
