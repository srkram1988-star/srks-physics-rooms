---
title: "Molecular Beam Epitaxy (MBE)"
order: 8
unit: 12
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 3.8 (Fig. 3.21). This note explains the ideas in my own words.

## 1. Growing a crystal one layer at a time

**Epitaxy** means growing a crystal film on a crystal, so that the atoms of the film continue the pattern below. In **molecular beam epitaxy** slow beams of atoms or molecules fall on a clean, warm crystal in ultra-high vacuum, and the film grows one atomic layer after another.

[[sim:nmbe]]

**What to see.** One open shutter gives one element. The bright line on the right rises and falls once for each finished layer. Make the substrate too cold and the atoms freeze where they land: the surface becomes rough and the line stops swinging.

## 2. The instrument (Fig. 3.21)

| Part | Work |
|---|---|
| **Knudsen cells (K-cells)** | small ovens with a tiny hole. Each holds one element (Ga, As, Al…) |
| **Shutters** | open or close a beam in a fraction of a second |
| **Substrate heater** | keeps the crystal warm so that atoms can move on it, and turns it for an even film |
| **Ultra-high vacuum** | below $10^{-8}$ Pa, with liquid-nitrogen shields |
| **RHEED gun and screen** | watches the surface while it grows |

The beam from a K-cell follows the same kinetic theory as the evaporation note:

$$
\Phi=\frac{p}{\sqrt{2\pi mkT}}
$$

It is called a **molecular beam** because the atoms do not collide with one another on the way.

## 3. Why such a good vacuum?

The film grows slowly, about one layer in a second. Foreign atoms from the remaining gas also land. At $10^{-4}$ Pa they would cover the surface in a few seconds, as fast as the film itself grows. Below $10^{-8}$ Pa they need many hours.

## 4. Why slow growth is good

An atom that lands must walk to a step or a corner before the next layer buries it. Slow growth and a warm substrate give it time. Then:

- the surface stays flat to one atomic layer;
- the change from one material to another is sharp;
- doping is exact.

> **SRK's tip:** MBE can change the material in **one atomic layer**, because closing a shutter takes less time (0.1 s) than growing a layer (1 s).

## 5. RHEED

**Reflection high-energy electron diffraction:** electrons of 10 to 30 keV graze the surface at 1 to 3°. They see only the top layers. A flat surface reflects a strong beam. A half-finished layer is rough and scatters it. So the brightness **oscillates, and one period is one layer**. Count the periods and you know the thickness.

## 6. What is made?

- **Quantum wells:** GaAs between layers of AlGaAs (see Module 1).
- **Superlattices:** many such layers, one after another.
- **Quantum dots:** InAs on GaAs. The lattices do not fit, so after one or two layers the film breaks up into small islands.
- Lasers, fast transistors and detectors.

| | CVD | MBE |
|---|---|---|
| Source | gas that reacts | beams of atoms |
| Pressure | 100 to 10⁵ Pa | below 10⁻⁸ Pa |
| Speed | fast | about 1 μm per hour |
| Control of thickness | good | one atomic layer |
| Use | industry | research and special devices |

**Mechanics comparison.** Tetris at slow speed: you have time to slide each piece into a gap, and the rows are complete. At high speed the pieces pile up with holes. A warm substrate gives the atoms time to slide.

## 7. Worked examples

### Example A: layers in one second

GaAs grows at 1 μm per hour = 0.278 nm/s. One layer is 0.283 nm thick. So the rate is **0.98 layer per second**, and RHEED swings about once a second.

### Example B: a quantum well

A 10 nm well has 10/0.283 = 35 layers. The gallium shutter is open for about **36 s**.

### Example C: how long does the surface stay clean?

Nitrogen at 300 K, $m=4.65\times10^{-26}$ kg. At $10^{-8}$ Pa

$$
\Phi=\frac{10^{-8}}{3.48\times10^{-23}}=2.9\times10^{14}\ \text{per m}^2\text{ per s}
$$

A layer has about $10^{19}$ places on each m². If every molecule sticks, one layer needs $3.5\times10^{4}$ s, nearly **10 hours**. At $10^{-4}$ Pa it needs only 3.5 s.

## 8. Summary

> **Summary:** MBE grows crystal films with beams from Knudsen cells in a vacuum better than 10⁻⁸ Pa. Growth is slow, about one atomic layer per second, so atoms reach their right places and interfaces are sharp. Shutters choose the element. RHEED shows one oscillation for each finished layer. Quantum wells, superlattices and quantum dots are made in this way.
