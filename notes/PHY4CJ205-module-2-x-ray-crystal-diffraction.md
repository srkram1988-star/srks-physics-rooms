---
title: "Crystal Diffraction of X Rays"
date: 2027-01-01
order: 3
unit: 10
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.1 (crystal diffraction of X rays). This note explains the ideas in my own words.

## 1. A crystal as a grating

X rays have wavelengths near 0.1 nm. In a crystal the atoms stand in perfect order, also about 0.1 to 0.5 nm apart. In 1912 Max von Laue saw that a crystal must act on X rays as a grating acts on light. The experiment showed bright spots, and two things were proved at once: **X rays are waves**, and **crystals are regular rows of atoms**.

## 2. Bragg’s law

W. L. Bragg found a simple picture. The atoms lie in parallel **planes**, a distance d apart. Each plane reflects a small part of the X rays like a weak mirror, at an angle equal to the angle of incidence. We get a strong beam only if the waves from **all** planes add up.

[[sim:ptbragg]]

### Derivation

Let the rays make the angle θ **with the planes**. Compare the rays from two neighbouring planes. Draw the two perpendiculars from the atom in the upper plane to the lower ray. The lower ray travels an extra distance d sin θ on the way in and the same again on the way out:

$$
\text{path difference}=2d\sin\theta
$$

The two are in step if this is a whole number of wavelengths:

$$
\boxed{2d\sin\theta=n\lambda,\qquad n=1,2,3,\dots}
$$

This is **Bragg’s law**. n is the order of the reflection.

> **SRK's tip:** θ in Bragg’s law is measured from the **plane**, not from the normal as in optics. The detector stands at **2θ** from the direct beam.

### What to notice

- sin θ cannot be larger than 1, so Bragg reflection needs λ < 2d. Visible light cannot do it.
- The same crystal has many sets of planes with different d, in different directions. Each set has its own peaks. Measuring all of them gives the whole structure.

## 3. Three ways to do the experiment

### Bragg spectrometer

X rays of one wavelength fall on a single crystal. The crystal is turned and the detector follows at 2θ. Peaks appear at the Bragg angles. With a known crystal one finds λ, with a known λ one finds d.

### Laue pattern

X rays with a **wide range** of wavelengths fall on a single crystal that stands still. Each set of planes picks out the wavelength that fits Bragg’s law and sends it to one spot on the film. The pattern of spots shows the symmetry of the crystal.

### Powder pattern

X rays of **one** wavelength fall on a powder, millions of small crystals in all directions. Some of them always stand at the right angle. Each set of planes gives a **cone**, and on the film a **ring**.

| Method | X rays | Sample | Picture |
|---|---|---|---|
| Laue | many wavelengths | single crystal | spots |
| Powder | one wavelength | powder | rings |

## 4. Physical significance

With this tool people have found the structure of metals, minerals, proteins and DNA. For us there is one more point. The **same** X rays that show interference here will behave like particles in the Compton effect (Unit 13).

## 5. Worked examples

### Example A: first-order peak of NaCl

A single crystal of table salt (d = 0.282 nm) is irradiated with X rays of 0.250 nm. At what angle is the first Bragg peak?

$$
\sin\theta=\frac{n\lambda}{2d}=\frac{0.250}{2(0.282)}=0.443\quad\Rightarrow\quad \theta=26.3^\circ
$$

For n = 2, sin θ = 0.887 and θ = **62.4°**. For n = 3 the sine would be larger than 1, so there is no third order.

### Example B: finding λ

A crystal with d = 0.347 nm gives the first peak at 34.0°. λ = 2(0.347) sin 34.0° = **0.388 nm**.

### Example C: how sharp is the instrument?

An analyser is set at 15.15° for λ = 0.149 nm and accepts a range Δθ = 0.015° = 2.62 × 10⁻⁴ rad. From λ = 2d sin θ, Δλ = λ cot θ Δθ = 0.149 × 3.69 × 2.62 × 10⁻⁴ = **1.4 × 10⁻⁴ nm**.

## 6. Summary

> **Summary:** Planes of atoms reflect X rays strongly only when 2d sin θ = nλ, with θ measured from the plane. The Laue method gives spots from a single crystal, the powder method gives rings. Crystal diffraction shows that X rays are waves and measures the distances between atoms.
