---
title: "The Rutherford Nuclear Atom"
date: 2026-12-27
order: 3
unit: 22
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.3 (opening). This note explains the ideas in my own words.

## 1. The model

In 1911 Rutherford explained the large angles. His atom has these features:

1. All the positive charge, Ze, and almost all the mass are packed in a tiny space at the centre, the **nucleus**. Its radius is only about 10⁻¹⁴ m, some 10⁴ times smaller than the atom.
2. The **electrons** move around the nucleus at distances up to about 10⁻¹⁰ m, held by the electric force. They carry the charge −Ze, so the atom is neutral.
3. The rest of the atom is **empty space**.

So most alphas pass far from any nucleus and go nearly straight on. A very few come close to one. There the field is enormous, and a single push can turn them back.

> **SRK's tip:** If the atom were as large as a football stadium, the nucleus would be a pea at the centre, and that pea would have 99.9 % of the weight.

## 2. The path of one alpha

The alpha (charge ze, energy K) and the nucleus (Ze) repel each other with the force zZe²/4πε₀r². The nucleus is heavy and stays almost at rest. The force always points away from it, so the path is a **hyperbola**.

The **impact parameter** b is the distance by which the alpha would miss the centre if there were no force. The mechanics of this path gives

$$
b=\frac{zZ}{2K}\,\frac{e^2}{4\pi\varepsilon_0}\,\cot\frac{\theta}{2}
$$

where θ is the angle by which the alpha is turned. A useful number is e²/4πε₀ = **1.44 MeV fm** = 1.44 eV nm.

[[sim:ruthorbit]]

## 3. Reading the formula

- **b = 0**: cot(θ/2) = 0, so θ = 180°. A head-on shot comes straight back.
- **b small**: large angle. **b large**: small angle.
- A larger Z turns the particle more, a larger K turns it less.
- All particles aimed at a ring of radius b come out on a **cone** of angle θ. Turn on the 3D ring in the panel.
- Particles with an impact parameter **less** than b are turned by **more** than θ.

**Mechanics comparison.** A comet that comes from far away and passes the Sun also moves on a hyperbola, because gravity is also a 1/r² force. Gravity pulls and the nucleus pushes, so the comet curves around the Sun while the alpha curves away from the nucleus. The equation of the path is the same.

## 4. A single push, not many

A gold foil of 1 μm has some 10⁴ layers of atoms. For θ > 90° at 8 MeV, b must be less than 14 fm. The area of a disc of 14 fm is 10⁸ times smaller than that of the atom. Even with 10⁴ atoms on the way, the chance of one such meeting is about 10⁻⁴, and the chance of two is about 10⁻⁸. So a large angle always comes from one single meeting.

(The exact counting of the particles turned by more than θ is not in our syllabus.)

## 5. What the model does not explain

By classical physics an electron in orbit is always accelerating, so it must give out radiation, lose energy and spiral into the nucleus in about 10⁻¹¹ s. The light would have all wavelengths, not sharp lines. Rutherford’s atom is right about the nucleus but says nothing about stability or spectra. Bohr repaired this two years later (Unit 24).

## 6. Worked examples

### Example A: turned by 90°

An 8 MeV alpha meets a gold nucleus. zZe²/4πε₀ = 2 × 79 × 1.44 = 227.5 MeV fm.

$$
b=\frac{227.5}{2\times8}\cot45^\circ=14.2\ \text{fm}
$$

### Example B: twice the energy

For the same angle b ∝ 1/K. At 16 MeV, b = 7.1 fm for 90°. A faster alpha must be aimed more exactly.

### Example C: find the angle

The same alpha has b = 50 fm. cot(θ/2) = 50/14.2 = 3.52, so θ/2 = 15.9° and θ = **32°**. The angle is still large although the alpha passes at seven nuclear radii.

## 7. Summary

> **Summary:** Rutherford’s atom has a tiny, heavy, positive nucleus of about 10⁻¹⁴ m, with electrons around it and empty space between. An alpha particle follows a hyperbola with b = (zZe²/8πε₀K) cot(θ/2). A small b gives a large angle. One close meeting explains why a few alphas come back.
