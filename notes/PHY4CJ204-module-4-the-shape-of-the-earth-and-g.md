---
title: "The Bulge of the Earth and the Variation of g"
order: 6
unit: 24
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.4. This note explains the ideas in my own words.

## 1. A particle on a perfect sphere (Exercise 15.3)

Put a particle on a perfectly smooth, spherical, rotating Earth, at rest. The forces in the rotating frame are:

- gravity mg toward the centre,
- the normal force N, perpendicular to the surface,
- the centrifugal force mΩ²R sin λ, away from the axis.

Split the centrifugal force. Its **perpendicular** part mΩ²R sin²λ is balanced by a smaller N. Its **parallel** part mΩ²R sin λ cos λ points **toward the equator**, and nothing balances it.

So the particle slides to the equator, in both hemispheres.

## 2. The bulge

The young Earth was soft. Its matter moved toward the equator until no unbalanced force was left. That is when the surface is everywhere perpendicular to **g_e**. So the Earth became an **oblate spheroid**: the radius at the equator is 6378 km and at the poles 6357 km, a difference of 21 km.

On the bulged Earth there is a small slope that leads "down" to the pole. Its effect just cancels the parallel part of the centrifugal force.

> A plumb line does not point to the centre of the Earth. But it *is* perpendicular to the surface of the Earth, for example of still water. So it does define the local vertical.

## 3. The size of g

The vertical part of the centrifugal force lowers the weight:

$$
g_e\approx g-\Omega^2R\sin^2\lambda=g-\Omega^2R\cos^2(\text{latitude})
$$

- Poles (λ = 0): g_e = g.
- Equator (λ = 90°): g_e = g − 0.034 m/s².

The measured values are 9.832 m/s² at the poles and 9.780 m/s² at the equator. The difference of 0.052 is larger than 0.034. The rest comes from the bulge: at the equator you are farther from the centre.

[[sim:plumb]]

> **SRK's tip:** A spring balance shows less at the equator. A beam balance shows the same, because the weights on the other side get lighter too.

## 4. Exact size of g_e for a sphere

$$
g_e=\sqrt{(g-\Omega^2R\sin^2\lambda)^2+(\Omega^2R\sin\lambda\cos\lambda)^2}
$$

The second square is tiny, about 10⁻⁶ of the first, so the short formula is good enough.

## Worked examples

### Example A: weight at the poles and at the equator

A 70 kg person on a spring balance (sphere): pole 70 × 9.83 = 688.1 N, equator 688.1 − 70 × 0.0339 = **685.7 N**. Only 2.4 N less.

### Example B: a pendulum clock

P ∝ 1/√g_e. From the pole to the equator g falls by 0.052/9.83 = 0.53 %, so P grows by 0.26 %. The clock loses 86400 × 0.0026 = **about 4 minutes a day**. Richer saw this in Cayenne in 1672.

### Example C: a faster planet

Jupiter: day 9.93 h, R = 7.15 × 10⁷ m, g = 24.8 m/s². Ω = 1.76 × 10⁻⁴ rad/s, Ω²R = **2.2 m/s²**, 9 % of g. So Jupiter looks flattened even in a small telescope.

> **Summary:** The part of the centrifugal force along the ground pulls toward the equator and has made the Earth an oblate spheroid. The vertical part lowers g: g_e ≈ g − Ω²R sin²λ.
