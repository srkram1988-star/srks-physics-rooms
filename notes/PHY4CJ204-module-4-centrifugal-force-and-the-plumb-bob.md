---
title: "Centrifugal Force and the Plumb Bob"
order: 5
unit: 24
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.4. This note explains the ideas in my own words.

## 1. The question

Does a plumb bob point to the centre of the Earth? Most people say yes. It would be true only if the Earth did not rotate. (Take the Earth as a sphere for now.)

## 2. Derivation

**Step 1.** The real forces on the bob are the tension and gravity: **F** = **T** + m**g**, where **g** points to the centre.

**Step 2.** Put them into Eq. 15.6:

$$
\mathbf T+m\mathbf g-2m\boldsymbol\Omega\times\mathbf v_r-m[\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)]=m\mathbf a_r
$$

**Step 3.** The bob is at rest in the rotating frame: **v_r** = 0 and **a_r** = 0. So

$$
\mathbf T+m\mathbf g=m[\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)]
$$

The right side is not along **g**. So **T** is not antiparallel to **g**: the string does not point to the centre.

**Step 4.** Put the centrifugal acceleration and **g** together:

$$
\boxed{\ \mathbf g_e=\mathbf g-\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)\ }
$$

Then **T** + m**g_e** = 0. The tension is opposite to the **effective** gravitational acceleration **g_e**.

In the northern hemisphere **g_e** points slightly *below* the centre of the Earth, in the southern hemisphere slightly above it.

[[sim:plumb]]

## 3. How large is the angle?

Let λ be the **colatitude** (the angle from the North Pole; latitude = 90° − λ). The bob is at the distance R sin λ from the axis, so the centrifugal acceleration is Ω²R sin λ, away from the axis.

**Step 1.** Split it: along the vertical (outward) Ω²R sin²λ, along the ground toward the equator Ω²R sin λ cos λ.

**Step 2.** The small angle δ between the string and the line to the centre is

$$
\tan\delta=\frac{\Omega^2R\sin\lambda\cos\lambda}{g-\Omega^2R\sin^2\lambda}\approx\frac{\Omega^2R}{2g}\sin2\lambda
$$

It is zero at the poles and at the equator, and largest at 45°.

**Numbers:** Ω²R = (7.292 × 10⁻⁵)² × 6.37 × 10⁶ = 0.0339 m/s². At 45°: δ = 0.0339/(2 × 9.8) = 1.73 × 10⁻³ rad = **0.10°**. On a 10 m string this is 1.7 cm.

> **SRK's tip:** In this chapter of Hamill λ is the *colatitude*. Many other books use λ for the latitude. Then sine and cosine change places. Always write "colatitude λ" in your answer.

## Worked examples

### Example A: the centrifugal force on you

60 kg at the equator: mΩ²R = 60 × 0.0339 = **2.0 N**. It is 0.35 % of the weight.

### Example B: Kerala

Latitude 11°, so λ = 79°. δ = 0.0339 × sin 79° cos 79°/9.8 = 6.5 × 10⁻⁴ rad = **0.037°**, toward the south.

### Example C: how fast for weightlessness?

At the equator Ω²R = g: Ω = √(9.8/6.37 × 10⁶) = 1.24 × 10⁻³ rad/s. The day would have **84 minutes**. It is the period of a satellite that grazes the ground.

> **Summary:** A plumb bob hangs along **g_e** = **g** − **Ω** × (**Ω** × **r**). It is off the line to the centre by δ ≈ (Ω²R/2g) sin 2λ, at most 0.1°.
