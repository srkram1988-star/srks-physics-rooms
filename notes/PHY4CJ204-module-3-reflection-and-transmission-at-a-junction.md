---
title: "Reflection and Transmission at a Junction"
order: 11
unit: 20
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.6.1. This note explains the ideas in my own words.

## 1. Two strings

A string of density ρ₁ is joined at x = 0 to a string of density ρ₂. The tension F is the same in both. An incident wave comes from the left. At the junction it splits into a **reflected** and a **transmitted** wave:

$$
\begin{aligned}
y_i&=A_i\cos(k_1x-\omega t)\\
y_r&=A_r\cos(k_1x+\omega t)\\
y_t&=A_t\cos(k_2x-\omega t)
\end{aligned}\tag{13.8}
$$

**Why the same ω?** The frequency is fixed by the hand that shakes the string. The junction goes up and down as often as the wave tells it to. The *speed* is fixed by the medium. So k = ω/v and λ change at the junction, and ω does not.

Light that goes from air into glass does just the same.

## 2. The boundary conditions

1. **y is continuous:** the strings are tied together. (y_i + y_r = y_t at x = 0.)
2. **∂y/∂x is continuous:** the tension is the same on both sides. A corner at the massless knot would give a finite force on zero mass.

## 3. Derivation

**Step 1.** Continuity of y at x = 0, where all cosines are cos ωt:

$$
A_i+A_r=A_t\,
$$

**Step 2.** Continuity of the slope. ∂y_i/∂x = −k₁A_i sin(−ωt) = k₁A_i sin ωt, ∂y_r/∂x = −k₁A_r sin ωt, ∂y_t/∂x = k₂A_t sin ωt. So

$$
k_1(A_i-A_r)=k_2A_t\,
$$

**Step 3.** k = ω/v:

$$
\frac1{v_1}(A_i-A_r)=\frac1{v_2}A_t
$$

**Step 4.** Put in A_t = A_i + A_r and multiply by v₁v₂: v₂(A_i − A_r) = v₁(A_i + A_r). Collect:

$$
\boxed{\ \frac{A_r}{A_i}=\frac{v_2-v_1}{v_1+v_2}\ }
$$

**Step 5.** Add 1:

$$
\boxed{\ \frac{A_t}{A_i}=\frac{2v_2}{v_1+v_2}\ }
$$

[[sim:mwjunction]]

## 4. What it means

| Case | v₂ | A_r/A_i | A_t/A_i |
| --- | --- | --- | --- |
| Second string heavier | v₂ < v₁ | negative: the reflected wave is upside down | smaller than 1 |
| Nailed down (ρ₂ = ∞) | 0 | −1 | 0 |
| Same string | v₁ | 0: no reflection | 1 |
| Second string lighter | v₂ > v₁ | positive: not turned over | larger than 1 |
| Free end (ρ₂ → 0) | ∞ | +1 | 2 |

> **SRK's tip:** A_t may be larger than A_i. This does not break the conservation of energy, because a light string carries less energy for the same amplitude. The next note proves it.

(In the Summary of its chapter the book prints the ratio as (v₁ − v₂)/(v₁ + v₂). The sign in the derivation above is the right one: a heavier second string turns the wave upside down.)

## Worked examples

### Example A: four times heavier

ρ₂ = 4ρ₁, so v₂ = v₁/2. A_r/A_i = (½ − 1)/(3/2) = **−1/3**. A_t/A_i = 1/(3/2) = **2/3**. Check: 1 − 1/3 = 2/3. ✓

### Example B: nine times lighter

ρ₂ = ρ₁/9, so v₂ = 3v₁. A_r/A_i = 2/4 = **1/2**. A_t/A_i = 6/4 = **3/2**.

### Example C: find the density

A quarter of the amplitude comes back, turned over: (v₂ − v₁)/(v₂ + v₁) = −1/4. So v₂ = 0.6v₁, and ρ₂/ρ₁ = 1/0.36 = **2.78**.

> **Summary:** y and ∂y/∂x are continuous at the junction, and ω is the same. A_r/A_i = (v₂ − v₁)/(v₂ + v₁) and A_t/A_i = 2v₂/(v₁ + v₂).
