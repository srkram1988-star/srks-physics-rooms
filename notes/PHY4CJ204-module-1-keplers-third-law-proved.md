---
title: "Kepler’s Third Law Proved"
order: 15
unit: 8
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.9. This note explains the ideas in my own words.

## 1. The law

*The square of the period is proportional to the cube of the semimajor axis:* τ² = Ka³.

## 2. Derivation

**Step 1.** Integrate the areal velocity over one whole period:

$$
\oint dS=\frac{l}{2m}\oint dt\quad\Rightarrow\quad S=\frac{l}{2m}\tau
$$

**Step 2.** S is the area of the ellipse, Eq. 10.24:

$$
\frac{l}{2m}\tau=\pi a^2(1-e^2)^{1/2}
$$

**Step 3.** Square both sides:

$$
\frac{l^2}{4m^2}\tau^2=\pi^2a^4(1-e^2)
$$

**Step 4.** From Eq. 10.25, 1 − e² = l²/GMm²a. Put it in:

$$
\frac{l^2}{4m^2}\tau^2=\pi^2a^4\cdot\frac{l^2}{GMm^2a}
$$

**Step 5.** l² and m² cancel:

$$
\boxed{\ \tau^2=\frac{4\pi^2}{GM}a^3\ }
$$

The constant contains only the mass of the Sun. So τ²/a³ is the same for all planets. ∎

[[sim:kepler3]]

## 3. A check for circles (Exercise 10.17)

GMm/r² = mv²/r with v = 2πr/τ gives GM/r = 4π²r²/τ², so τ² = 4π²r³/GM. ✓ In an exam this short proof is for circles only. Say so, or give the full proof.

## 4. A small correction

The Sun is not exactly at rest. Sun and planet go round their centre of mass. With the reduced mass the result is

$$
\tau^2=\frac{4\pi^2}{G(M+m)}a^3
$$

Even for Jupiter, m/M is only 0.001. For double stars it is important. In solar masses, years and AU: a³ = τ²(M₁ + M₂).

> **SRK's tip:** The third law is a balance to weigh a star or a planet. Find τ and a of anything that goes round it, and you know M = 4π²a³/Gτ².

## 5. Worked Example 10.4: the period from the two extreme speeds

The speed of a planet goes between v₁ (smallest) and v₂ (largest). Given a and e, find τ.

**Step 1.** v₁r_a = v₂r_p and r_a + r_p = 2a give r_a = 2av₂/(v₁ + v₂).

**Step 2.** l = mv₁r_a = 2mav₁v₂/(v₁ + v₂).

**Step 3.** τ = πab·2m/l = πb(v₁ + v₂)/v₁v₂, with b = a(1 − e²)^(1/2):

$$
\tau=\pi a(1-e^2)^{1/2}\,\frac{v_1+v_2}{v_1v_2}
$$

## Worked examples

### Example A: IIT-JAM 2020

P₁ moves between R and 3R, P₂ between 2R and 4R. a₁ = 2R, a₂ = 3R. T₂/T₁ = (3/2)^(3/2) = **(3/2)√(3/2)** = 1.84. The masses do not matter.

### Example B: Exercise 10.18, Halley's comet

r_p = 8.81 × 10¹⁰ m, e = 0.967. a = r_p/(1 − e) = 2.67 × 10¹² m = 17.8 AU. τ = 17.8^(3/2) = **75.4 years**.

### Example C: a geostationary satellite

τ = 86 164 s. a³ = GMτ²/4π² = 3.99 × 10¹⁴ × (86 164)²/39.48, so a = **4.22 × 10⁷ m** from the centre of the Earth.

### Example D: IIT-JAM 2018

Body of 1 kg, a = 1000 m, b = 100 m, l = 100 kg m²/s. τ = 2mπab/l = 2π × 10⁵/100 = 6283 s = **1.75 hours**.

> **Summary:** S = (l/2m)τ with S = πab and a(1 − e²) = l²/GMm² gives τ² = (4π²/GM)a³. The period depends on a only, not on e or m.
