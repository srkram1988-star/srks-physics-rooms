---
title: "Electrons Moving in 1D: Nanowire, Nanorod and Nanobelt"
date: 2026-12-27
order: 12
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(f) (Eqs. 5.79 and 5.80, Figs. 5.25 and 5.26). This note explains the ideas in my own words.

## 1. Two directions squeezed, one free

In a **nanowire** the electron is trapped across the wire (y and z) and free along it (x). For a square cross-section t × t:

$$
\psi=\frac{2}{t}\,\sin\frac{n_y\pi y}{t}\,\sin\frac{n_z\pi z}{t}\;e^{ik_xx}
$$

$$
E=\frac{h^2}{8mt^2}\left(n_y^2+n_z^2\right)+\frac{\hbar^2k_x^2}{2m}
$$

> **Check the book:** Eq. 5.80 is printed with d² in the first term. It is the same length as t in Eq. 5.79 and Fig. 5.25.

[[sim:nanowire]]

Follow the five steps above the picture. Looking along the wire you see n_y × n_z spots, and each spot is the end of a **strand** of cloud that runs along the whole wire. Choose **Electron on the move** and the electron travels along the wire, but never sideways. On the monitor each pair (n_y, n_z) has its own curve of energy against k_x, and the dark dot marks the electron.

**Mechanics comparison.** A bead on a wire can slide only along the wire. The quantum wire does the same to an electron, but at a price: even an electron at rest along x has the energy 2h²/8mt² of its sideways motion.

## 2. Sub-bands and degeneracy

Each pair (n_y, n_z) is one sub-band. For the square wire, with E₀ = h²/8mt²:

- (1,1) at 2E₀: one sub-band
- (1,2) and (2,1) at 5E₀: two sub-bands together
- (2,2) at 8E₀: one
- (1,3) and (3,1) at 10E₀: two

## 3. Wire, rod or belt?

| Name | Shape | Free directions |
|---|---|---|
| Nanowire | thin, and very long compared with its width | 1 |
| Nanorod | thin, but only some 3 to 20 times longer than wide | about 1 |
| Nanobelt | flat ribbon: rectangular cross-section, long | 1 |
| Nanotube | hollow wire, such as a carbon nanotube | 1 |

(The length ratios are the usual rule of thumb and are not from the book.)

For a **belt** with sides t_y and t_z,

$$
E=\frac{h^2}{8m}\left(\frac{n_y^2}{t_y^2}+\frac{n_z^2}{t_z^2}\right)+\frac{\hbar^2k_x^2}{2m}
$$

The wide side adds many closely spaced sub-bands. If the belt is made very wide it turns into a nanosheet. If a **rod** is made short, the motion along x is also trapped and it turns into a nanodot.

> **SRK's tip:** Count the **free** directions to name the structure: 3 free = bulk, 2 = sheet, 1 = wire, 0 = dot. Each squeezed direction gives a term n²h²/8mt², each free one gives ħ²k²/2m.

| Structure | Squeezed | Free | Energy |
|---|---|---|---|
| Bulk (3D) | 0 | 3 | ħ²(k_x² + k_y² + k_z²)/2m |
| Nanosheet (2D) | 1 | 2 | n_z²h²/8mt² + ħ²(k_x² + k_y²)/2m |
| Nanowire (1D) | 2 | 1 | (n_y² + n_z²)h²/8mt² + ħ²k_x²/2m |
| Nanodot (0D) | 3 | 0 | (n_x² + n_y² + n_z²)h²/8mL² |

## 4. Worked examples

### Example A: a 10 nm GaAs wire

E₀ = 0.376/(0.067 × 100) = 56.1 meV. The first sub-band starts at 2E₀ = **112 meV** and the next, twofold, at 5E₀ = **281 meV**.

### Example B: a belt

Take t_z = 10 nm and t_y = 40 nm in GaAs. The lowest energy is E₀(1/16 + 1) = 59.6 meV and the next, (2,1), is E₀(4/16 + 1) = 70.2 meV. The gap is only **10.5 meV**, less than k_BT at room temperature. Across its width, the belt hardly shows quantum effects at 300 K.

### Example C: same size, different shape

For the same thickness the lowest energies of sheet, wire and dot are E₀, 2E₀ and 3E₀. Each extra squeezed direction adds one E₀.

## 5. Summary

> **Summary:** In a wire E = (h²/8mt²)(n_y² + n_z²) + ħ²k_x²/2m. Two directions are quantised and one is free, and each pair (n_y, n_z) is a sub-band. A belt has unequal sides, and a rod is a short wire. Widening a wire leads to a sheet, and shortening it leads to a dot.
