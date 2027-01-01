---
title: "Energy Diagram: Turning Points and Types of Orbit"
order: 8
unit: 4
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.5. This note explains the ideas in my own words.

## 1. Where can the particle be?

From E = ½mṙ² + V_eff:

$$
\tfrac12m\dot r^2=E-V_{eff}\tag{10.11}
$$

$$
\dot r=\pm\sqrt{\frac2m\left(E-V_{eff}\right)}\tag{10.12}
$$

The left side of Eq. 10.11 cannot be negative. So the particle can be only where **E ≥ V_eff**. Where E = V_eff we have ṙ = 0: a **turning point**.

Draw the curve V_eff(r) and a horizontal line at the height E. The gap between the line and the curve is ½mṙ².

[[sim:effpot]]

## 2. The four cases

| Energy | Turning points | Motion | Orbit |
| --- | --- | --- | --- |
| E > 0 (E₁) | one, r₁ | comes from infinity, turns, goes back; ṙ ≠ 0 at infinity | hyperbola |
| E = 0 (E₀) | one, r₀ | the same, but ṙ = 0 at infinity | parabola |
| V_min < E < 0 (E₂) | two, r₂ and r₃ | bound between r₂ and r₃ | ellipse |
| E = V_min (E₃) | r is always r₄ | r constant, ṙ = 0 always | circle |

These four curves are the **conic sections**: cut a cone with a plane and you get them.

> **SRK's tip:** ṙ = 0 at a turning point does *not* mean that the planet stops. It still has the sideways velocity rθ̇ = l/mr. At the nearest point this is the largest velocity of the whole orbit.

## 3. Finding the turning points

Set ṙ = 0 in Eq. 10.9 and multiply by r²:

$$
Er^2+GMm\,r-\frac{l^2}{2m}=0
$$

**For E < 0** there are two positive roots. Their sum is −GMm/E and their product is −l²/2mE. The sum is r₂ + r₃ = 2a, so

$$
2a=-\frac{GMm}{E}\quad\Rightarrow\quad E=-\frac{GMm}{2a}
$$

**For E = 0** (Exercise 10.8): GMmr₀ = l²/2m, so

$$
r_0=\frac{l^2}{2GMm^2}
$$

It is half the radius of the circle with the same l.

## 4. Escape

To escape the particle needs E ≥ 0. At the distance r: ½mv² = GMm/r, so v_esc = √(2GM/r) = √2 × (speed in a circle). The direction of the velocity does not matter, as long as the path does not hit the body.

## Worked examples

### Example A: Problem 10.4

An asteroid is in a circle at 5 AU. v₀ = √(GM/r) = √(1.327 × 10²⁰/7.48 × 10¹¹) = **1.33 × 10⁴ m/s**. To leave the solar system it needs E = 0: its speed must be multiplied by **√2**.

### Example B: GATE 2018

At the closest approach R the speed satisfies v² = 2GM/R. E = ½mv² − GMm/R = 0: a **parabola**.

### Example C: both turning points

m = 1 kg, GMm = 4 N m², l = 2 kg m²/s, E = −1.5 J. −1.5r² + 4r − 2 = 0 gives r = **0.667 m and 2.0 m**. Their sum is 2.667 m = −GMm/E. ✓

> **Summary:** The particle moves where E ≥ V_eff and turns where E = V_eff. E > 0 hyperbola, E = 0 parabola, E < 0 ellipse, E = V_min circle. For an ellipse E = −GMm/2a.
