---
title: "Experimental Tests II: Moving Clocks"
date: 2027-01-01
order: 17
unit: 9
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.9 (time dilation, Doppler effect, twin paradox). This note explains the ideas in my own words.

## 1. Time dilation: particles as clocks

Unstable particles are good clocks. Their mean life at rest is the proper time.

### Muons from cosmic rays

Muons made high in the atmosphere reach the ground, although at rest they live only 2.2 μs (Unit 3).

[[sim:mrmuon]]

### Muons in a storage ring

At rest the life is 2.198 μs. Muons with the momentum p = 3094 MeV/c were kept in a ring and lived **64.37 μs**. Relativity predicts

$$
\gamma=\frac{E}{mc^2}=\sqrt{1+\left(\frac{pc}{mc^2}\right)^2}=\sqrt{1+\left(\frac{3094}{105.7}\right)^2}=29.3,\qquad \gamma\,(2.198\ \mu\text{s})=64.4\ \mu\text{s}
$$

The agreement is better than one part in a thousand. The muons come back to the same place again and again, so this is also a test of the **twin paradox**.

### Pions

At rest 26.0 ns, in flight at 0.913c 63.7 ns. γ = 2.45 gives 63.7 ns.

## 2. The Doppler effect: atoms as clocks

Ives and Stilwell (1938) sent fast hydrogen atoms down a tube. They photographed the light sent forward, the light sent backward (by way of a mirror) and the light of atoms at rest, all on one plate.

### What the theories predict

For λ = λ₀√((1 ∓ u/c)/(1 ± u/c)) expand for small u/c:

$$
\lambda_{\mp}\approx\lambda_0\left(1\mp\frac{u}{c}+\frac{u^2}{2c^2}\right)
$$

- **Classical:** the two lines lie at ±Δλ₁ = ±λ₀u/c, equally far on both sides of the line at rest.
- **Relativity:** both are moved a little more to the red, by

$$
\Delta\lambda_2=\tfrac12\lambda_0\left(\frac{u}{c}\right)^2
$$

so the middle of the two lines does not fall on the line at rest.

[[sim:mrives]]

For the blue hydrogen line (486 nm) and u/c = 4 × 10⁻³ the shift is only 3.9 × 10⁻³ nm. Ives and Stilwell measured it for several speeds, and the points lie on the curve of relativity. This extra shift is **time dilation**: the moving atom is a slow clock.

### Modern versions with lasers

| Atoms | Speed | Agreement |
|---|---|---|
| Hydrogen, 800 MeV | 0.84c | 3 × 10⁻⁴ |
| Neon | 0.0036c | 2 × 10⁻⁶ |
| Lithium | 0.064c | 2 × 10⁻⁷ |

> **SRK's tip:** The trick of Ives and Stilwell is to take the **mean** of the forward and the backward line. The large first-order shift cancels and the small relativistic shift is left.

## 3. Real clocks that travel

### Round the world by plane

In 1971 Hafele and Keating flew caesium atomic clocks round the world in ordinary passenger planes, once to the east and once to the west. On return they compared them with clocks that had stayed at home. The differences were about 10⁻⁷ s, as predicted within the errors. The effect of gravity on clocks (general relativity) has to be taken into account as well.

### In the space shuttle

A clock in a shuttle moving at 7712 m/s should lose

$$
\frac12\left(\frac{u}{c}\right)^2=\frac12\left(\frac{7712}{3.00\times10^8}\right)^2=3.3\times10^{-10}\ \text{s per second}
$$

that is 330 ps in every second. The measured value agrees.

### GPS

The satellites of the GPS move at about 3.9 km/s. Their clocks are corrected for relativity. Without the corrections the positions would soon be wrong by kilometres. So every mobile phone uses relativity.

## 4. Worked examples

### Example A: how much younger is an astronaut?

After 10 days (8.64 × 10⁵ s) in the shuttle the astronaut is younger by 3.3 × 10⁻¹⁰ × 8.64 × 10⁵ = **0.29 ms** (motion only).

### Example B: muons that reach the ground

Muons with γ = 20 are made 15 km up. For us they live 44 μs and the trip takes 50 μs. The fraction e^(−50/44) = **32 %** arrives. Without time dilation it would be e^(−50/2.2) ≈ 10⁻¹⁰.

### Example C: the line shift

For λ₀ = 486 nm and u/c = 3 × 10⁻³ the two lines lie at ±1.46 nm and their middle is shifted by ½(486)(9 × 10⁻⁶) = **2.2 × 10⁻³ nm**.

## 5. Summary

> **Summary:** Muons in a ring live 64.4 μs instead of 2.198 μs, pions at 0.913c 63.7 ns instead of 26.0 ns. Ives and Stilwell found the extra red shift ½λ₀(u/c)². Atomic clocks in planes and in the space shuttle lose time as predicted. Every test agrees with special relativity.
