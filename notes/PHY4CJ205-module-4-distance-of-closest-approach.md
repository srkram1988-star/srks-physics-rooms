---
title: "The Closest Approach of a Projectile to the Nucleus"
date: 2026-12-27
order: 5
unit: 22
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.3 (the closest approach of a projectile to the nucleus). This note explains the ideas in my own words.

## 1. The idea

An alpha that flies towards a nucleus slows down, because the nucleus repels it. Kinetic energy changes into electric potential energy. After the closest point the alpha speeds up again and leaves with the energy it had at the start. How near does it come?

## 2. Head-on collision (derivation)

Far away the total energy is only kinetic: E = K. At a distance r the potential energy is

$$
U=\frac{1}{4\pi\varepsilon_0}\frac{zZe^2}{r}
$$

In a head-on collision (b = 0) the alpha stops for a moment at the closest point, r = d. There its kinetic energy is zero, and all the energy is potential:

$$
K=\frac{1}{4\pi\varepsilon_0}\frac{zZe^2}{d}
$$

So

$$
d=\frac{1}{4\pi\varepsilon_0}\frac{zZe^2}{K}
$$

This is the **distance of closest approach**. It is smaller for a larger energy and larger for a larger nuclear charge.

[[sim:closest]]

## 3. When the shot is not head-on

If b is not zero, the alpha never stops. At the closest point r_min it moves sideways with speed v_min. Two laws hold.

Angular momentum about the nucleus: mvb = mv_min r_min, so v_min = vb/r_min.

Energy:

$$
K=\frac12mv_{min}^2+\frac{1}{4\pi\varepsilon_0}\frac{zZe^2}{r_{min}}=K\frac{b^2}{r_{min}^2}+K\frac{d}{r_{min}}
$$

This is a quadratic equation, r_min² − d r_min − b² = 0, with the solution

$$
r_{min}=\frac d2\left(1+\sqrt{1+\frac{4b^2}{d^2}}\right)
$$

For b = 0 it gives r_min = d. For any other b, r_min is larger than d. **So d is the smallest distance for a given energy.**

> **SRK's tip:** b² = r_min(r_min − d). This short form is the quickest to use. And remember d = 2b at θ = 90°.

**Mechanics comparison.** Roll a ball towards a hill. It climbs until its kinetic energy has become potential energy, stops, and rolls back. The distance d is the place where it stops. If you aim to one side, the ball goes round the shoulder of the hill, never stops, and never gets as high.

## 4. How we learned the size of the nucleus

The formula for scattering holds only while the alpha stays **outside** the nucleus. For gold and 8 MeV, d = 28 fm, but the gold nucleus has a radius of 7 fm. The alpha never touches it, so the formula works.

Use a lighter nucleus or a faster alpha and d becomes smaller. When the alpha reaches the nucleus, a new force acts, the strong nuclear force, and the counts leave Rutherford’s curve. The value of r_min at which this happens is the size of the nucleus.

Rutherford saw this first with light nuclei. For gold it needs about 27 MeV, which accelerators gave later. The results fit

$$
R\approx1.2\,A^{1/3}\ \text{fm}
$$

with A the mass number.

## 5. Worked examples

### Example A: gold

8 MeV alpha on gold: d = 227.5 MeV fm/8 MeV = **28 fm**. With 5 MeV alphas, d = 45 fm.

### Example B: 90° scattering

For θ = 90°, b = d/2 = 14.2 fm. Then r_min = (d/2)(1 + √2) = 14.2 × 2.414 = **34 fm**. The potential energy there is 8 × 28.4/34.3 = 6.6 MeV, and 1.4 MeV of kinetic energy is left.

### Example C: aluminium

8 MeV alpha on aluminium (Z = 13): d = 2 × 13 × 1.44/8 = **4.7 fm**. The nucleus has R = 1.2 × 27^(1/3) = 3.6 fm, and the alpha itself has a radius of about 1.9 fm. Together 5.5 fm: they touch, and Rutherford’s formula fails for head-on shots. (For such a light nucleus its recoil also matters.)

### Example D: energy needed to touch gold

d = 7.0 fm needs K = 227.5/7.0 = **33 MeV**. If we count the size of the alpha too, 7.0 + 1.9 = 8.9 fm, the energy is about 26 MeV.

## 6. Summary

> **Summary:** In a head-on collision all kinetic energy becomes potential energy at d = zZe²/4πε₀K. For impact parameter b, conservation of energy and of angular momentum give b² = r_min(r_min − d), so r_min > d. The scattering formula fails when r_min becomes equal to the size of the nucleus, and this tells us that size.
