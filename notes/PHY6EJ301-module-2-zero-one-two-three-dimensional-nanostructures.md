---
title: "Zero, One, Two and Three-Dimensional Nanostructures"
date: 2026-12-27
order: 1
unit: 7
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 11.2 (opening) and 1.5. This note explains the ideas in my own words.

## 1. Naming by dimension

A nanostructure has at least one side between about 1 and 100 nm. Look at its three directions one by one and count the **long** ones, those much larger than 100 nm. That number is the dimension of the nanostructure.

| Name | Nanosized directions | Long directions | Examples |
|---|---|---|---|
| **0D** | 3 | 0 | nanoparticle, quantum dot, fullerene |
| **1D** | 2 | 1 | nanowire, nanorod, nanotube |
| **2D** | 1 | 2 | thin film, nanosheet, graphene |
| **3D** | 0 (but built from nanosized parts) | 3 | nanocrystalline solid, crystal of C₆₀, porous solid |

> **SRK's tip:** Count the directions in which the electron is **free**, not the ones in which it is trapped. A nanowire is 1D because one direction is free, although two are confined.

[[sim:nanodims]]

**Mechanics comparison.** A bead inside a small closed box cannot travel: 0D. A bead on a straight wire has one degree of freedom: 1D. A puck on an ice rink has two: 2D. A bird has three: 3D.

## 2. What confinement does to the energy

Each nanosized direction of width d acts as a potential box, so it adds energy of the kind n²h²/8m*d². Each long direction adds the energy of free motion, ħ²k²/2m*. For the lowest state,

$$
E_{min}=c\,\frac{h^2}{8m^*d^2},\qquad c=\text{number of nanosized directions}
$$

So for the same width d the lowest energies of sheet, wire and dot are in the ratio **1 : 2 : 3**.

## 3. What it does to the density of states

| Structure | ρ(E) | Shape |
|---|---|---|
| 0D | separate levels | sharp lines |
| 1D | (E − E_i)^(−½) | spikes |
| 2D | constant for each sub-band | steps |
| 3D | E^½ | smooth curve |

The full derivations are in the Module I notes on the density of states. The shape decides how a material absorbs light and conducts, so dots, wires, sheets and solids of **one** material behave differently.

## 4. Three-dimensional nanostructures

A 3D nanostructure is large in every direction, but it is **built from** 0D, 1D or 2D units: powder pressed into a solid with nanosized grains, a forest of nanotubes, or a stack of graphene sheets. The whole piece can be held in the hand, and still its properties come from the small units and from the many boundaries between them. The next note deals with these.

## 5. Carbon has them all

One element gives every dimension: fullerene (0D), nanotube (1D), graphene (2D), diamond and graphite (3D). This is why the book uses carbon as its first example, and why Unit 8 is about carbon.

## 6. Worked examples

### Example A: name the structure

- 8 nm × 8 nm × 5 μm: two nanosized directions, one long. **1D**, a nanowire.
- 2 cm × 2 cm × 30 nm: one nanosized direction. **2D**, a thin film.
- a ball of diameter 6 nm: **0D**.

### Example B: energies in GaAs

For m* = 0.067 m₀ and d = 5 nm, h²/8m*d² = 0.376/(0.067 × 25) = 0.224 eV. The lowest confinement energies are 0.224 eV (sheet), 0.449 eV (wire) and **0.673 eV** (dot). All are far above k_BT = 0.026 eV, so the quantum effects are clear at room temperature.

## 7. Summary

> **Summary:** The dimension of a nanostructure is the number of its long directions: dot 0, wire 1, sheet 2. A 3D nanostructure is a large body built from nanosized units. Each nanosized direction adds confinement energy h²/8m*d², and the density of states changes from lines to spikes, steps and a smooth curve.
