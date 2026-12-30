---
title: "Thin Film and Density of States in a Three-Dimensional Box"
date: 2026-12-27
order: 17
unit: 6
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 3.3 (Eq. 3.3 and Fig. 3.5, exercises 5 and 6 of Chapter 3). This note explains the ideas in my own words.

## 1. Counting states in a 3D box

Repeat the counting of the 2D note for a cube of side L:

$$
E=\frac{h^2}{8mL^2}\left(n_x^2+n_y^2+n_z^2\right),\qquad n^2=\frac{8mL^2E}{h^2}
$$

The states are now points in space, one per unit volume. Those below energy E lie inside a sphere of radius n, and only positive n_x, n_y, n_z count. That is **one eighth** of the sphere. With two spins:

$$
N=2\times\frac{1}{8}\times\frac{4}{3}\pi n^3=\frac{\pi}{3}\left(\frac{8mL^2E}{h^2}\right)^{3/2}
$$

**In the vacuum lab.** The balls now fill a corner of space. Press **Raise E** and drag the model to look at it from all sides.

[[sim:kspace m=3]]

Differentiate and divide by the volume L³:

$$
\rho_{3D}(E)=\frac{\pi}{2}\left(\frac{8m^*}{h^2}\right)^{3/2}E^{1/2}=\frac{1}{2\pi^2}\left(\frac{2m^*}{\hbar^2}\right)^{3/2}E^{1/2}
$$

In a band, E is measured from the band edge. This is Eq. 3.3: replace E by E − E_c in the conduction band, or E_v − E in the valence band.

> **SRK's tip:** The three counts to remember: 1D uses a **length** (half of a line), 2D a **quarter circle** and 3D an **eighth of a sphere**. That gives N ∝ E^½, E and E^(3/2), and after differentiating ρ ∝ E^(−½), constant and E^½.

## 2. Fermi energy in 3D

At T = 0 the states are full up to E_F. Setting N/L³ = n gives

$$
E_F=\frac{\hbar^2}{2m}\left(3\pi^2n\right)^{2/3},\qquad \rho(E_F)=\frac{3n}{2E_F}
$$

## 3. The thin film: between 2D and 3D

A thin film has a thickness t in the z direction and is large along x and y. Strictly it is a sheet, with a staircase density of states. To compare it with a solid, divide the 2D result by t to get states per unit **volume**:

$$
\rho_{film}(E)=\frac{m^*}{\pi\hbar^2\,t}\times(\text{number of sub-bands with }E_i\leq E)
$$

Now look at the top of a step, at E = E_i = i²h²/8m*t², where exactly i sub-bands are open. Put this E into the 3D formula:

$$
\rho_{3D}(E_i)=\frac{m^*}{\pi^2\hbar^3}\sqrt{2m^*E_i}=\frac{m^*}{\pi^2\hbar^3}\cdot\frac{i\pi\hbar}{t}=\frac{i\,m^*}{\pi\hbar^2t}
$$

It is exactly the film's value. **The corner of every step touches the 3D curve.** As t grows the steps become low and close together, and the staircase becomes the √E curve.

**Grow a film yourself.** In the glass jar, atoms leave a hot source and settle on a cold disc. Press **Grow** and watch the monitor: the levels move closer together, and the blue staircase of the film melts into the gold curve of the solid.

[[sim:filmdos]]

**Mechanics comparison.** Look at a staircase from far away and it looks like a smooth slope. A thick film is a staircase with very small steps.

So when is a film "thin"? When the gap between its sub-bands is larger than k_BT (26 meV at room temperature). For GaAs that means a few tens of nanometres or less. For a metal the electrons at E_F have a wavelength of about 0.5 nm, so a film must be only a few atoms thick.

## 4. Worked examples

### Example A: exercise 5 of Chapter 3, a piece of silicon

Silicon with m* = 1.08 m₀, size 100 × 100 × 10 nm, 100 meV above the conduction band edge. In 3D, for a free electron mass, ρ = 6.81 × 10²⁷ √E per eV per m³ (E in eV). So

$$
\rho=6.81\times10^{27}\times(1.08)^{3/2}\times\sqrt{0.1}=2.42\times10^{27}\ \text{eV}^{-1}\text{m}^{-3}
$$

The volume is 10⁻²² m³, so the number of states is **2.4 × 10⁵ per eV**.

### Example B: exercise 6 of Chapter 3, lithium

At E = 3.0 eV, taking the free electron mass, ρ = 6.81 × 10²⁷ × √3 = 1.18 × 10²⁸ per eV per m³ = **1.18 × 10²² per eV per cm³**. The energy is below E_F = 4.72 eV, so these states are full at T = 0.

### Example C: copper

With n = 8.5 × 10²⁸ electrons per m³, E_F = (ħ²/2m)(3π²n)^(2/3) = **7.05 eV**.

## 5. Summary

> **Summary:** In a 3D box the states lie in one eighth of a sphere, which gives ρ_3D = (1/2π²)(2m*/ħ²)^(3/2)√E per unit volume. A thin film is a 2D staircase. Divided by its thickness, the corners of its steps lie exactly on the 3D curve, so a thick film behaves as bulk.
