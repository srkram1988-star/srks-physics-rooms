---
title: "The Overdamped Oscillator"
date: 2026-12-29
order: 8
unit: 11
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.3. This note explains the ideas in my own words.

## 1. The solution

For γ > ω₀ both roots are real and negative. Call their sizes

$$
\gamma_1=\gamma+\sqrt{\gamma^2-\omega_0^2},\qquad\gamma_2=\gamma-\sqrt{\gamma^2-\omega_0^2}
$$

Then

$$
x=C_1e^{-\gamma_1t}+C_2e^{-\gamma_2t}
$$

There is **no sine and no cosine**. The body does not oscillate.

γ₁ is large: its term dies quickly. γ₂ is small: its term dies slowly. After a short time only the slow term is left. A useful check is

$$
\gamma_1\gamma_2=\omega_0^2,\qquad\gamma_1+\gamma_2=2\gamma
$$

[[sim:hmover]]

## 2. Released from rest

With x = x₀ and v = 0 at t = 0:

$$
x=\frac{x_0}{\gamma_1-\gamma_2}\left(\gamma_1e^{-\gamma_2t}-\gamma_2e^{-\gamma_1t}\right)
$$

At t = 0 this gives x₀. The slow term has the larger factor.

## 3. Three things that can happen

Start at a positive x₀ and choose the velocity:

1. **Released from rest, or pushed gently inwards:** it creeps back to the centre and never crosses it.
2. **Pushed outwards:** it first goes further out, turns once, and then creeps back.
3. **Pushed inwards hard,** with a speed larger than γ₁x₀: it crosses the centre **once**, turns on the other side, and creeps back.

It can never cross twice. The equation x = 0 means e^(−γ₁t)/e^(−γ₂t) = −C₂/C₁, and a falling exponential takes each value only once.

## 4. Physical significance

**Why does more damping make the return slower?** For very large b, inertia hardly matters. The spring force kx is balanced by the resistance b dx/dt all the time:

$$
b\frac{dx}{dt}\approx-kx\qquad\Rightarrow\qquad x\approx x_0e^{-(k/b)t}
$$

and in fact γ₂ ≈ ω₀²/2γ = k/b. The thicker the oil, the slower the body moves through it. The mass has dropped out.

> **SRK's tip:** “Overdamped” does not mean “dies fastest”. The fastest return without swinging is at **critical** damping. Above it, the slow term e^(−γ₂t) rules, and γ₂ gets smaller as b grows.

## 5. Worked examples

### Example A (after Exercise 11.17)

b = 0.3 kg/s and k = 0.4 N/m. Critical damping is at m = b²/4k = **0.056 kg**. For a smaller mass the motion is overdamped.

### Example B

ω₀ = 2 rad/s, γ = 2.5 s⁻¹. √(6.25 − 4) = 1.5, so γ₁ = 4 s⁻¹ and γ₂ = 1 s⁻¹. Released from rest at 6 cm: x = 2(4e^(−t) − e^(−4t)) cm. After 1 s it is at 2.91 cm. After 3 s it is at 0.40 cm, all of it from the slow term.

### Example C: does it cross?

The same body starts at 6 cm with v₀ = −40 cm/s. The limit is γ₁x₀ = 24 cm/s, so it **crosses**. C₁ = −(v₀ + γ₂x₀)/(γ₁ − γ₂) = 11.3 cm and C₂ = 6 − 11.3 = −5.3 cm. It crosses at t = ln(11.3/5.3)/3 = **0.25 s**.

## 6. Summary

> **Summary:** For γ > ω₀, x = C₁e^(−γ₁t) + C₂e^(−γ₂t) with γ₁,₂ = γ ± √(γ² − ω₀²). No oscillation, and at most one crossing of the centre. The slow term decides the late motion, with γ₂ ≈ k/b for heavy damping. More damping means a slower return.
