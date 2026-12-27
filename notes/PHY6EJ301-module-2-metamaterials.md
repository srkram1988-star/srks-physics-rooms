---
title: "Metamaterials"
date: 2026-12-27
order: 10
unit: 9
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 11.8 (Figs. 11.33 and 11.34). This note explains the ideas in my own words.

## 1. Beyond natural materials

"Meta" means *beyond*. A **metamaterial** is an artificial structure of small units repeated regularly, with each unit **smaller than the wavelength**. The wave does not see the units one by one. It sees a smooth material with a permittivity ε and a permeability μ that we have designed. Such materials can do something no natural material does: bend light the "wrong" way. They are also called **negative index** or **left-handed** materials.

**Mechanics comparison.** Long sea waves pass through a field of thin poles as if the water there were a slightly different liquid. They respond to the average, not to each pole.

## 2. Negative refractive index

In general n² = ε_r μ_r. In 1967–68 V. Veselago showed that when **both** ε and μ are negative, we must take the negative root:

$$
n=-\sqrt{\epsilon_r\mu_r}\qquad(\epsilon_r<0\ \text{and}\ \mu_r<0)
$$

Snell's law still holds:

$$
\sin\theta_1=n\sin\theta_2
$$

With n negative, θ₂ is negative: the refracted ray lies on the **same side of the normal** as the incoming ray.

[[sim:metaref]]

| ε | μ | Name | What the wave does |
|---|---|---|---|
| + | + | ordinary material | travels, normal refraction |
| − | − | double negative (**DNG**) | travels, negative refraction |
| − | + | epsilon negative (**ENG**) | dies away inside |
| + | − | mu negative (**MNG**) | dies away inside |

> **SRK's tip:** One negative is a wall, two negatives are a window. With only one of ε, μ negative, n is imaginary and no wave travels. With both negative the wave travels again, but it bends the other way.

The book uses the name negative index for the ENG and MNG cases too. Strictly, these single-negative materials do not carry a travelling wave by themselves in a thick piece.

**Why "left-handed"?** In ordinary matter **E**, **H** and the direction of the wave **k** follow the right-hand rule. When ε and μ are both negative they follow the left hand: the crests move **towards** the source while the energy moves away from it.

## 3. How to get negative ε and μ

- **ε < 0** is easy. In a metal below its plasma frequency the free electrons move against the field. Gold is used because it does not oxidise and has ε < 0 over a wide range.
- **μ < 0** does not occur in nature at optical frequencies. It is made with **split-ring resonators** (Fig. 11.34): small metal rings with a gap. The ring is an inductance L and the gap a capacitance C, so it resonates at

$$
f_0=\frac{1}{2\pi\sqrt{LC}}
$$

Just above f₀ the currents in the ring oppose the magnetic field strongly enough to make μ negative.

**Mechanics comparison.** Push a swing slower than its natural frequency and it moves with your push. Push it a little faster than its natural frequency and it moves **against** your push. The ring does the same with the magnetic field.

The rings are drawn by electron or ion beams. For visible light they must be smaller than about 100 nm, which is why metamaterials belong to nanotechnology.

## 4. Uses

- **Superlens.** A flat slab with n = −1 brings rays from a point together again, with no curved surface. In theory it can show details smaller than the wavelength (J. B. Pendry, 2000).
- **Cloaking.** A shell of metamaterial guides the wave **round** an object, and the wave goes on as if nothing were there. This was shown with microwaves in 2006. (The book says the waves are completely reflected. A perfect mirror would be easy to detect; a cloak must send the waves round the object.)
- Band-pass filters, antennas and other photonic devices.

## 5. Worked examples

### Example A: which way?

Light meets a material with ε_r = −2 and μ_r = −1.125 at 45°. n = −√2.25 = −1.5. sin θ₂ = 0.707/(−1.5) = −0.471, so θ₂ = **−28.1°**: 28.1° from the normal, on the same side as the incoming ray.

### Example B: flat lens

A slab with n = −1 and thickness 6 cm has an object 2 cm in front. Inside, the rays meet 2 cm behind the first face. They meet again at 6 − 2 = **4 cm** behind the slab. In general, object distance + image distance = thickness.

### Example C: a split ring

L = 0.1 nH and C = 0.01 pF give f₀ = 1/(2π√(10⁻¹⁰ × 10⁻¹⁴)) = **1.6 × 10¹¹ Hz** = 160 GHz, λ = 1.9 mm. To work with visible light the ring must be thousands of times smaller.

## 6. Summary

> **Summary:** Metamaterials are artificial periodic structures finer than the wavelength. If ε and μ are both negative, n = −√(ε_r μ_r) and light refracts to the same side of the normal. Metals give ε < 0, and split-ring resonators give μ < 0 near f₀ = 1/2π√(LC). Uses: superlens, cloaking and filters.
