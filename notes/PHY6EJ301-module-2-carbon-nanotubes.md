---
title: "Carbon Nanotubes: Structure and Chiral Vector"
date: 2026-12-27
order: 5
unit: 8
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 11.2.2 and 11.2.2.1 (Eqs. 11.1 to 11.9, Figs. 11.2 to 11.5). This note explains the ideas in my own words.

## 1. What is a carbon nanotube?

A carbon nanotube (CNT) can be pictured as a graphite sheet **rolled into a cylinder**. Its ends are usually closed by half fullerenes, called **caps**, with six pentagons in each cap. S. Iijima saw nanotubes in 1991 with an electron microscope, in soot made for fullerene work.

- **Single-wall tube (SWCNT):** one cylinder, diameter about 1 to 2 nm.
- **Multi-wall tube (MWCNT):** several cylinders one inside another, 0.334 nm apart, outer diameter about 2 to 25 nm. These form most easily.

The length can be micrometres or more, so a nanotube is a **1D** material. The atoms are sp² bonded as in graphite, with a little strain from the bending. Tubes of other materials (ZnO, TiO₂, MoS₂) are also known.

## 2. The chiral vector

There are many ways to roll a sheet. To name them, mark each hexagon by two whole numbers (a, b), counted along two lattice vectors **x** and **y** which are 60° apart. If d is the distance between neighbouring atoms (0.142 nm), each has length √3 d. The **chiral vector** is

$$
\mathbf R=a\,\mathbf x+b\,\mathbf y,\qquad|\mathbf x|=|\mathbf y|=\sqrt3\,d
$$

Roll the sheet so that the start and the end of **R** meet. Then |**R**| is the circumference of the tube.

[[sim:cntroll]]

## 3. The diameter

Because the angle between **x** and **y** is 60°, **x·y** = 3d² cos 60° = 3d²/2. So

$$
|\mathbf R|^2=3d^2\left(a^2+ab+b^2\right)
$$

$$
D=\frac{|\mathbf R|}{\pi}=\frac{\sqrt3\,d}{\pi}\sqrt{a^2+ab+b^2}
$$

With d = 0.142 nm this is **D = 0.0783 √(a² + ab + b²) nm**.

## 4. The chiral angle

θ is the angle between **R** and **x**. From **R·x** = |**R**||**x**| cos θ,

$$
\cos\theta=\frac{2a+b}{2\sqrt{a^2+ab+b^2}}
$$

θ runs from 0° to 30°. The tube (b, a) is only the mirror image of (a, b), so we always take a ≥ b.

> **SRK's tip:** Two whole numbers (a, b) fix everything about a single-wall tube: diameter, angle, type, and even whether it conducts.

**Mechanics comparison.** Roll a sheet of ruled paper into a tube. If you roll it straight, the lines form closed rings. If you roll it at a slant, the lines climb round the tube like the thread of a screw. The chiral angle is the slant.

## 5. Strength

The strong sp² bonds run along the tube. Young's modulus is about 1 TPa (steel: 0.2 TPa) while the density is only about one sixth that of steel. So nanotubes are used in light, strong composites.

## 6. Worked examples

### Example A: the (10, 10) tube

$$
D=0.0783\sqrt{100+100+100}=1.36\ \text{nm},\qquad\cos\theta=\frac{30}{2\sqrt{300}}=0.866,\ \ \theta=30^\circ
$$

### Example B: the (6, 5) tube

a² + ab + b² = 36 + 30 + 25 = 91. D = 0.0783 × 9.54 = **0.747 nm**, and cos θ = 17/(2 × 9.54) = 0.891, so θ = **27.0°**.

### Example C: walls of a multi-wall tube

Inner diameter 2.0 nm, outer diameter 10.0 nm. Each extra wall adds 2 × 0.334 nm to the diameter, so the number of extra walls is 8.0/0.668 ≈ 12, which makes **13 walls**.

## 7. Summary

> **Summary:** A nanotube is a rolled graphene sheet with fullerene caps. The chiral vector R = ax + by is its circumference. D = (√3 d/π)√(a² + ab + b²) and cos θ = (2a + b)/2√(a² + ab + b²), with 0 ≤ θ ≤ 30°. Single-wall tubes are 1 to 2 nm wide. In multi-wall tubes the walls are 0.334 nm apart.
