---
title: "Bioinspired Materials: the Lotus Effect"
date: 2026-12-27
order: 11
unit: 9
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 11.9 and 11.9.1 (Fig. 11.35). This note explains the ideas in my own words.

## 1. Learning from nature

Plants and animals are built from the bottom up: molecules join into nanostructures, and these assemble into larger ones. Clean lotus leaves, geckos on a ceiling and the colours of a peacock feather all come from such structures. A **bioinspired material** copies the idea.

## 2. The lotus leaf

A lotus grows in muddy water, but its leaves stay clean. Under the microscope the leaf shows **bumps some micrometres in size, covered with nanometre-sized wax structures**. Two things work together:

- the **wax** repels water;
- the **double roughness** keeps air under the drop, so the drop touches only the tips.

The water pulls itself into a ball. The ball rolls off at the smallest tilt and **picks up dust on its way**. This self-cleaning is the **lotus effect**.

[[sim:lotus]]

## 3. Contact angle

The **contact angle** θ is the angle between the solid surface and the surface of the liquid, measured **through the liquid**.

| Contact angle | Surface |
|---|---|
| less than 20° | superhydrophilic |
| 20° to 90° | hydrophilic (water loving) |
| 90° to 150° | hydrophobic (water hating) |
| more than 150° | superhydrophobic |

The outer limits are not sharp and may differ by 5° to 10° from book to book.

## 4. The mechanics of the edge

The three formulas in this section are not in the book, but they explain its Fig. 11.35. At the edge of the drop three surface tensions pull: solid–air γ_SA, solid–liquid γ_SL and liquid–air γ. Balance the forces along the surface:

$$
\cos\theta=\frac{\gamma_{SA}-\gamma_{SL}}{\gamma}\qquad\text{(Young)}
$$

On a **rough** surface there are two cases.

$$
\cos\theta^*=r\cos\theta\qquad\text{(Wenzel: water fills the gaps)}
$$

$$
\cos\theta^*=f(\cos\theta+1)-1\qquad\text{(Cassie: air stays in the gaps)}
$$

Here r is the true area divided by the flat area, and f is the fraction of the drop's base that touches solid.

> **SRK's tip:** Roughness **exaggerates**. It makes a hydrophobic surface more hydrophobic, and a hydrophilic surface more hydrophilic. Even the best smooth wax reaches only about 120°. To pass 150° you need roughness **with trapped air**.

**Mechanics comparison.** A ball on a bed of nails touches only the tips, so there is little friction and it rolls easily. The same ball pressed into mud touches everywhere and stays.

## 5. The petal effect

A drop on a rose petal is also nearly round, yet it **does not fall even when the flower is turned upside down**. The petal has bumps about 16 μm wide and 7 μm high with folds about 730 nm wide. Water enters the wide gaps between the bumps and holds on, while air stays only in the fine folds. So a large contact angle alone does not mean self-cleaning: the drop must also roll off easily.

## 6. Uses

Self-cleaning glass, paint and cloth, raincoats, windscreens and solar panels. In some coatings the surface can be switched between hydrophobic and hydrophilic by an electric field, UV light or X-rays.

## 7. Worked examples

### Example A: from wax to lotus

Smooth wax has θ = 105°, cos θ = −0.259. The drop touches solid on 5 % of its base:

$$
\cos\theta^*=0.05\,(1-0.259)-1=-0.963,\qquad\theta^*=164^\circ
$$

An ordinary wax has become superhydrophobic.

### Example B: a rough hydrophilic surface

θ = 60° and r = 1.5: cos θ* = 0.75, θ* = **41°**. The water spreads more.

### Example C: Young's equation

With γ = 72 mN/m, γ_SA = 25 mN/m and γ_SL = 43.6 mN/m, cos θ = −18.6/72 = −0.258 and θ = **105°**.

## 8. Summary

> **Summary:** The lotus leaf stays clean because of wax on micrometre bumps with nanometre structures. Air trapped under the drop raises the contact angle above 150°, so drops roll off and carry the dust away. Hydrophilic means θ < 90°, hydrophobic θ > 90°. Rose petals also give round drops, but hold them: the petal effect.
