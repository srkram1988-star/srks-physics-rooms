---
title: "Electron Trapped in a 2D Plane: the Nanosheet"
date: 2026-12-27
order: 11
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(e) (Eqs. 5.77 and 5.78, Fig. 5.24). This note explains the ideas in my own words.

## 1. One direction squeezed, two free

In a **nanosheet** (also called a quantum well or an ultra-thin film) the thickness t is a few nanometres and the other two sides are large. Take z across the sheet.

- Along **z** the electron is in an infinite well of width t: a standing wave with quantum number n_z.
- Along **x and y** it is free: a travelling wave with any k_x and k_y.

$$
\psi=\sqrt{\frac{2}{t}}\,\sin\frac{n_z\pi z}{t}\;e^{ik_xx}\,e^{ik_yy}
$$

$$
E=\frac{h^2n_z^2}{8mt^2}+\frac{\hbar^2k_x^2}{2m}+\frac{\hbar^2k_y^2}{2m}
$$

The first term is fixed by the sheet. The other two can take any value from zero up.

[[sim:nanosheet]]

Follow the five steps above the picture. Three things to notice:

- **Across the sheet** the cloud is strongest in the middle and zero at the two walls. For n_z = 2 it splits into two layers.
- **In the plane** the cloud is equally strong everywhere, because |e^{ikx}|² = 1. An electron with an exact k has no definite place in the plane.
- **On the move:** a real moving electron is a mixture of nearby k values, so its cloud is a patch that travels over the sheet. It can go anywhere in the plane but it cannot leave the sheet. (A real patch also spreads slowly. The model leaves this out.)

**Mechanics comparison.** Think of a ball rolling on a shelf. It moves freely over the shelf, but its height is set by which shelf it is on. To go to the next shelf it must be given a definite amount of energy.

## 2. Sub-bands

For every n_z there is a whole family of states, with E rising as a parabola in k. Each family is a **sub-band**, and n_z is the **sub-band index**. The lowest, n_z = 1, starts at

$$
E_1=\frac{h^2}{8mt^2}
$$

and the second starts at 4E₁, a gap of **3E₁** above it.

> **SRK's tip:** "Two-dimensional" does not mean zero thickness. The sheet behaves as 2D when the electrons do not have enough energy to reach the second sub-band. Compare 3E₁ with the thermal energy k_BT = 26 meV at room temperature.

## 3. Real examples

- A thin layer of GaAs between layers of AlGaAs, used in laser diodes.
- Graphene and other single-layer crystals. (In graphene itself the energy goes as k and not as k², so the formula above does not apply to it.)
- The surface of copper, where some electrons are held at the surface. The **quantum corral** of Fig. 5.19 traps these electrons again, inside a ring of iron atoms.

## 4. Worked examples

### Example A: a 5 nm GaAs sheet

$$
E_1=\frac{0.376}{0.067\times5^2}=0.224\ \text{eV},\qquad 3E_1=0.67\ \text{eV}
$$

The gap is about 26 times k_BT at room temperature, so the electrons stay in the first sub-band. The sheet is truly two-dimensional.

### Example B: how thin must it be?

Ask for 3E₁ = 4k_BT ≈ 0.10 eV in GaAs. Then t² = 3 × 0.376/(0.067 × 0.10) = 168 nm², so t ≈ **13 nm**. For a free electron mass the answer is 3.4 nm. **Light electrons show quantum effects in thicker sheets.**

### Example C: total energy

In the same 5 nm sheet, an electron in the first sub-band with k = 0.3 nm⁻¹ has free energy ħ²k²/2m* = 0.0381 × 0.09/0.067 = 0.051 eV. The total is 0.224 + 0.051 = **0.276 eV**.

## 5. Summary

> **Summary:** A sheet of thickness t gives E = n_z²h²/8mt² + ħ²(k_x² + k_y²)/2m. Motion across the sheet is quantised and motion in the plane is free. Each n_z is a sub-band. The sheet is effectively 2D when the gap 3h²/8mt² is much larger than k_BT.
