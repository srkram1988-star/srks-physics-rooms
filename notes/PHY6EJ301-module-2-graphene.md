---
title: "Graphene"
date: 2026-12-27
order: 7
unit: 8
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 11.2.6. This note explains the ideas in my own words.

## 1. One layer of graphite

**Graphene** is a single layer of graphite: a flat sheet of carbon atoms at the corners of hexagons, **one atom thick**. It is the thinnest 2D material possible.

For a long time people thought such a sheet could not exist by itself. In 2004 A. Geim and K. Novoselov at Manchester, with partners at Chernogolovka in Russia, **peeled it off graphite with adhesive tape**. They received the Nobel Prize in Physics in 2010. Large sheets are now made by chemical vapour deposition on copper.

If hydrogen is attached to the carbon atoms the sheet becomes **graphane**, which is an insulator.

## 2. The lattice

The honeycomb is not itself a Bravais lattice, because neighbouring atoms see different surroundings. It is a **hexagonal (triangular) lattice with two atoms in each cell**. With d = 0.142 nm,

$$
\text{cell area}=\frac{3\sqrt3}{2}d^2=0.0524\ \text{nm}^2
$$

which gives 38 atoms per nm².

## 3. Electrons that behave like light

In an ordinary sheet E = ħ²k²/2m*. In graphene, near the points where the bands touch, the energy is **proportional to k**:

$$
E=\pm\hbar v_Fk,\qquad v_F\approx10^6\ \text{m/s}
$$

Light obeys the same kind of law, E = ħck. So the electrons of graphene act as **massless Dirac fermions**, with v_F (about c/300) in place of c.

[[sim:graphenecone]]

**Mechanics comparison.** Throw a stone with four times the energy and it moves twice as fast. An electron in graphene is different: give it more energy and its speed does **not** change. In the same way, sound of any pitch crosses a room at one speed.

## 4. Density of states

Count the states in k-space. Each k is shared by 2 spins and 2 equivalent band-touching points ("valleys"), 4 states in all:

$$
n=4\times\frac{\pi k^2}{(2\pi)^2}=\frac{k^2}{\pi}=\frac{E^2}{\pi\hbar^2v_F^2}
$$

$$
\rho(E)=\frac{dn}{dE}=\frac{2|E|}{\pi\hbar^2v_F^2}
$$

> **SRK's tip:** Two dimensions does not always mean a constant density of states. **Parabolic** band in 2D: constant. **Linear** band in 2D: ρ ∝ |E|. JRF papers ask this often. From n ∝ E² it also follows that E_F ∝ √n.

## 5. Properties

- **Strength:** about 200 times that of steel. **Stiffness:** Young's modulus about 1 TPa.
- **Resistivity** at room temperature: lower than silver. **Mobility:** very high.
- **Quantum Hall effect** seen even at **room temperature**; in other materials it needs very low temperatures.
- **Spin** is kept over about 1 μm at room temperature, useful for spintronics.
- Nearly transparent: one layer absorbs only 2.3 % of visible light.

Uses: transparent electrodes, sensors, fast electronics, strong composites. One difficulty is that graphene has **no band gap**, so a graphene transistor cannot be switched off completely.

## 6. Worked examples

### Example A: Fermi energy

For n = 10¹² electrons per cm² = 0.01 per nm²: k_F = √(πn) = 0.177 nm⁻¹. With ħv_F = 0.658 eV nm, E_F = **0.117 eV**.

### Example B: mass of a sheet

38.2 atoms per nm² × 12 × 1.66 × 10⁻²⁷ kg = 7.6 × 10⁻⁷ kg/m². One square metre weighs **0.76 mg**. Both faces count as surface, so one gram has 2/(7.6 × 10⁻⁴) = **2630 m²**.

### Example C: hanging a load

Graphene breaks at a pull of about 42 N per metre of width. A strip 1 cm wide can hold 0.42 N, the weight of **43 g**, although it is one atom thick. A steel film of the same thickness (strength 0.65 GPa × 0.335 nm = 0.22 N/m) would hold only 0.2 g.

### Example D: why the quantum Hall effect survives

In a magnetic field the levels of graphene are E_N = v_F √(2eħBN). At B = 10 T the first is at 115 meV, more than four times k_BT at 300 K. In GaAs the spacing is only ħeB/m* = 17 meV.

## 7. Summary

> **Summary:** Graphene is one layer of graphite, first isolated in 2004 with adhesive tape. Its lattice is hexagonal with two atoms per cell. Near the touching points E = ±ħv_F k, so electrons act as massless particles with fixed speed 10⁶ m/s, ρ(E) ∝ |E| and E_F ∝ √n. It is stronger than steel, conducts very well and has no band gap.
