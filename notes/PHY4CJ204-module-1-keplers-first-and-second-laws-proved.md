---
title: "Kepler’s First and Second Laws Proved"
order: 14
unit: 8
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.9. This note explains the ideas in my own words.

## 1. The first law

*The orbit of a planet is an ellipse with the Sun at one of the focal points.*

**Proof in one chain.** For a 10-mark answer write every step of the note "The Equation of the Orbit".

1. Newton's second law and the law of gravitation: m**r̈** = −(GMm/r²) r̂.
2. Radial part with l = mr²θ̇: r̈ − l²/m²r³ = −GM/r².
3. With u = 1/r: d²u/dθ² + u = GMm²/l².
4. Solution: r = (l²/GMm²)/(1 + e cos θ), with e = √(1 + 2El²/m(GMm)²).
5. A planet is bound: E < 0, so e < 1. This is the polar equation of an ellipse with the origin, the Sun, at a **focus**. ∎

Newton's result is more general than Kepler's law. A body with E ≥ 0, like some comets, moves on a parabola or a hyperbola.

## 2. The second law

*The radius vector of a planet sweeps out equal areas in equal times.*

**Step 1.** In the time dt the planet goes from **r** to **r** + **v**dt. The area swept out is a thin triangle. It is half of the parallelogram of **r** and **v**dt:

$$
dS=\tfrac12\left|\mathbf r\times\mathbf v\,dt\right|=\frac{dt}{2}\left|\mathbf r\times\mathbf v\right|
$$

**Step 2.** By definition |**r** × **v**| = l/m. So the **areal velocity** is

$$
\boxed{\ \frac{dS}{dt}=\frac{l}{2m}\ }
$$

**Step 3.** The force is central, so its torque is zero and l is constant. Therefore dS/dt is constant. ∎

In polar coordinates the same triangle is dS = ½r·r dθ, so dS/dt = ½r²θ̇ = l/2m.

[[sim:orbit]]

**Physical significance.** The second law is the conservation of angular momentum. It uses only that the force is central. It holds for a spring force too, where the first and third laws fail.

> **SRK's tip:** At perihelion and aphelion the area law is simply r₁v₁ = r₂v₂. Do not use it at other points without the sine of the angle.

## 3. Consequences

- v_p/v_a = r_a/r_p = (1 + e)/(1 − e).
- Winter in the northern half of the Earth is some days shorter than summer, because the Earth is near perihelion in January and moves faster.

## Worked examples

### Example A: IIT-JAM 2021

The closest distance is 300 times smaller than the farthest. v_c/v_f = r_f/r_c = **300**.

### Example B: CSIR-NET June 2023

The minor axis cuts the orbit of the Earth (e = 0.0167) into two halves. How much longer is the Earth in the far half? The two swept areas are ½πab ∓ eab (the triangle with base 2b and height ea has the area eab). The difference is 2eab, and the time is (2eab/πab)τ = (2e/π)τ = 0.01063 × 365 = **3.9 days**.

### Example C: areal velocity of the Earth

dS/dt ≈ ½ × 1.496 × 10¹¹ m × 2.98 × 10⁴ m/s = **2.23 × 10¹⁵ m²/s**.

> **Summary:** First law: the 1/r² force gives r = p/(1 + e cos θ), an ellipse for E < 0. Second law: dS/dt = ½|**r** × **v**| = l/2m, constant because the force has no torque.
