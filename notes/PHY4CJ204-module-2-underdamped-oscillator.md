---
title: "The Underdamped Oscillator"
date: 2026-12-30
order: 8
unit: 11
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.3. This note explains the ideas in my own words.

## 1. Derivation of the solution

**Step 1.** For γ < ω₀ the number under the root in Eq. 11.13 is negative. Take out −1:

$$
\sqrt{\gamma^2-\omega_0^2}=\sqrt{(-1)(\omega_0^2-\gamma^2)}=i\omega_1
$$

$$
\omega_1=\sqrt{\omega_0^2-\gamma^2}=\sqrt{\frac km-\frac{b^2}{4m^2}}
$$

ω₁ is a real number, and p = −γ ± iω₁.

**Step 2.** Put the two values into Eq. 11.12:

$$
\begin{aligned}
x&=C_1e^{(-\gamma+i\omega_1)t}+C_2e^{(-\gamma-i\omega_1)t}\\
&=e^{-\gamma t}\left(C_1e^{i\omega_1t}+C_2e^{-i\omega_1t}\right)
\end{aligned}
$$

**Step 3.** C₁ and C₂ are complex constants. Write them with two real constants A and θ:

$$
C_1=\tfrac12Ae^{i\theta},\qquad C_2=\tfrac12Ae^{-i\theta}\tag{11.14}
$$

This choice makes C₂ the conjugate of C₁, so x is real. Then

$$
x=e^{-\gamma t}\,\tfrac12A\left[e^{i(\omega_1t+\theta)}+e^{-i(\omega_1t+\theta)}\right]
$$

**Step 4.** The bracket is 2 cos(ω₁t + θ). So

$$
x(t)=A\,e^{-\gamma t}\cos(\omega_1t+\theta)\tag{11.15}
$$

It is a cosine whose amplitude gets smaller and smaller. The curves ±Ae^(−γt) are called the **envelope**.

[[sim:hmunder]]

## 2. What the formula says

**The motion is slower than without damping:** ω₁ < ω₀. For light damping the change is tiny. If γ is 10 % of ω₀, ω₁ is only 0.5 % smaller.

**It is not strictly periodic,** since no swing is like the one before. But it passes the centre at equal time intervals, so we may still speak of the period P₁ = 2π/ω₁.

**The ratio of successive peaks is always the same:**

$$
\frac{x_{n+1}}{x_n}=e^{-\gamma P_1}
$$

Its logarithm δ = γP₁ is the **logarithmic decrement**. From two peaks and a watch you can find γ, and so b.

**After the time 1/γ** the amplitude has fallen to 1/e = 37 % and the energy to 1/e² = 13.5 %.

> **SRK's tip:** The peaks of the curve do not touch the envelope exactly. They come a little earlier. For light damping you need not worry. The *ratio* of peaks is exact in any case.

## 3. Derivation: A and θ from the start

Differentiate Eq. 11.15 with the product rule:

$$
\dot x=-Ae^{-\gamma t}\left[\gamma\cos(\omega_1t+\theta)+\omega_1\sin(\omega_1t+\theta)\right]
$$

At t = 0, with x(0) = x₀ and ẋ(0) = v₀:

$$
\begin{aligned}
A\cos\theta&=x_0\\
-A(\gamma\cos\theta+\omega_1\sin\theta)&=v_0
\end{aligned}
$$

Put the first line into the second: −A sin θ = (v₀ + γx₀)/ω₁. Use cos(ω₁t + θ) = cos ω₁t cos θ − sin ω₁t sin θ:

$$
x=e^{-\gamma t}\left[x_0\cos\omega_1t+\frac{v_0+\gamma x_0}{\omega_1}\sin\omega_1t\right]
$$

**Released from rest at x₀ = 1 (Problem 11.3):** A cos θ = 1 and tan θ = −γ/ω₁. So A = √(1 + γ²/ω₁²) = ω₀/ω₁. Even when the mass is released from rest there is a sine term. Without it the starting velocity would be −γx₀, not zero.

## 4. Derivation: the ratio of successive swings

One period later the cosine has the same value, but the exponential has fallen:

$$
\frac{x(t+P_1)}{x(t)}=\frac{e^{-\gamma(t+P_1)}}{e^{-\gamma t}}=e^{-\gamma P_1},\qquad P_1=\frac{2\pi}{\omega_1}
$$

The time t has dropped out. So the ratio is the same for every pair of swings.

## 5. How many oscillations?

The amplitude falls to 1/e in the time 1/γ. In this time the number of oscillations is

$$
N=\frac{1/\gamma}{2\pi/\omega_1}=\frac{\omega_1}{2\pi\gamma}
$$

## 6. Worked examples

### Example A: Calicut April 2026 (Worked Example 11.3)

k = 2 N/m, m = 1 kg, b = 0.1 kg/s. γ = 0.05 s⁻¹, so the time is 1/γ = 20 s. ω₁ = √(2 − 0.0025) = 1.413 rad/s, and the period is 4.45 s. N = 20/4.45 = **4.5 oscillations**.

### Example B: finding b (after Problem 11.12)

A mass of 0.25 kg swings with a period of 5.0 s, and each swing is half as large as the one before. γ = (ln 2)/5.0 = **0.139 s⁻¹**, so b = 2mγ = **0.069 kg/s**.

### Example C: struck at the centre (IIT-JAM 2008)

x = Ae^(−γt) cos(ωt + α) with x(0) = 0 and v(0) = v₀. cos α = 0, so α is an odd multiple of π/2. v(0) = −Aω sin α = v₀, so |A| = **v₀/ω**.

## 7. Summary

> **Summary:** For γ < ω₀, x = Ae^(−γt) cos(ω₁t + θ) with ω₁ = √(ω₀² − γ²) < ω₀. The amplitude falls to 1/e in 1/γ, in N = ω₁/2πγ oscillations. Successive peaks have the constant ratio e^(−γP₁), which is used to measure γ.
