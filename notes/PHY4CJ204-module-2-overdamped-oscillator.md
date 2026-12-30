---
title: "The Overdamped Oscillator"
date: 2026-12-30
order: 9
unit: 11
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.3. This note explains the ideas in my own words.

## 1. Derivation of the solution

For γ > ω₀ the root in Eq. 11.13 is real. The book writes the two roots as p₁ = −γ₁ and p₂ = −γ₂:

$$
\gamma_1=\gamma+\sqrt{\gamma^2-\omega_0^2},\qquad\gamma_2=\gamma-\sqrt{\gamma^2-\omega_0^2}
$$

The root is smaller than γ, so γ₁ and γ₂ are both positive, and γ₁ > γ₂. Put them into Eq. 11.12:

$$
x(t)=C_1e^{-\gamma_1t}+C_2e^{-\gamma_2t}\tag{11.16}
$$

There is **no sine and no cosine**. The body does not oscillate.

The term with γ₁ dies quickly. The term with γ₂ dies slowly. After a short time only the slow term is left. A useful check: multiply and add the two roots.

$$
\gamma_1\gamma_2=\gamma^2-(\gamma^2-\omega_0^2)=\omega_0^2,\qquad\gamma_1+\gamma_2=2\gamma
$$

[[sim:hmover]]

## 2. Derivation: released from rest at x₀

**Step 1.** Eq. 11.16 at t = 0 gives

$$
x_0=C_1+C_2\quad\Rightarrow\quad C_1=x_0-C_2
$$

**Step 2.** The velocity is ẋ = −γ₁C₁e^(−γ₁t) − γ₂C₂e^(−γ₂t). At t = 0 it is zero:

$$
-\gamma_1C_1-\gamma_2C_2=0\quad\Rightarrow\quad C_2=-\frac{\gamma_1}{\gamma_2}C_1
$$

**Step 3.** Put this into step 1: C₁ = x₀ + (γ₁/γ₂)C₁. Solve for C₁:

$$
C_1\left(\frac{\gamma_2-\gamma_1}{\gamma_2}\right)=x_0\quad\Rightarrow\quad C_1=-\frac{\gamma_2}{\gamma_1-\gamma_2}\,x_0
$$

$$
C_2=x_0-C_1=\frac{\gamma_1}{\gamma_1-\gamma_2}\,x_0
$$

**Step 4.** The motion is

$$
x(t)=\frac{x_0}{\gamma_1-\gamma_2}\left(-\gamma_2e^{-\gamma_1t}+\gamma_1e^{-\gamma_2t}\right)
$$

At t = 0 the bracket is γ₁ − γ₂, so x = x₀. The slow term has the larger factor.

**For any start** x₀, v₀ the same two steps give

$$
C_1=-\frac{v_0+\gamma_2x_0}{\gamma_1-\gamma_2},\qquad C_2=\frac{v_0+\gamma_1x_0}{\gamma_1-\gamma_2}
$$

With x₀ = 0 this is the second Exercise 11.14 of the book: C₁ = v₀/(γ₂ − γ₁) and C₂ = −C₁.

## 3. Three things that can happen

Start at a positive x₀ and choose the velocity:

1. **Released from rest, or pushed gently inwards:** it creeps back to the centre and never crosses it.
2. **Pushed outwards:** it first goes further out, turns once, and then creeps back.
3. **Pushed inwards hard,** with a speed larger than γ₁x₀: it crosses the centre **once**, turns on the other side, and creeps back.

It can never cross twice. The equation x = 0 means e^(−γ₁t)/e^(−γ₂t) = −C₂/C₁, and a falling exponential takes each value only once.

## 4. Why does more damping make the return slower?

For γ much larger than ω₀, use √(1 − s) ≈ 1 − s/2 with s = ω₀²/γ²:

$$
\gamma_2=\gamma-\gamma\sqrt{1-\frac{\omega_0^2}{\gamma^2}}\approx\frac{\omega_0^2}{2\gamma}=\frac{k/m}{b/m}=\frac kb
$$

**Physical significance.** For very large b, inertia hardly matters. The spring force is balanced by the resistance all the time, bẋ ≈ −kx, and this gives x ≈ x₀e^(−kt/b). The thicker the oil, the slower the body moves through it. The mass has dropped out.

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
