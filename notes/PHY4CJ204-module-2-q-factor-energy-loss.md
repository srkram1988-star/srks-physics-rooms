---
title: "The Q Factor and the Loss of Energy"
date: 2026-12-29
order: 16
unit: 13
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.5, on the Q factor, and Problem 11.16. This note explains the ideas in my own words.

## 1. The energy of a free, lightly damped oscillator

The amplitude falls as e^(−γt). The energy goes as the square of the amplitude:

$$
E(t)=E_0\,e^{-2\gamma t}
$$

One period is T ≈ 2π/ω₀. After it the energy is

$$
\frac{E(t+T)}{E(t)}=e^{-2\gamma T}=e^{-2\pi/Q},\qquad Q=\frac{\omega_0}{2\gamma}
$$

**In every period the energy is multiplied by the same number**, and this number depends only on Q.

[[sim:hmring]]

> **SRK's tip:** e^(−2γT) is the part of the energy that is **left** after one period. The part that is **lost** is 1 − e^(−2γT). The book uses the word “loss” for the first number. Read it with care.

## 2. Another definition of Q

For large Q, e^(−2π/Q) ≈ 1 − 2π/Q. So the energy lost in one period is ΔE ≈ 2πE/Q, and

$$
Q=2\pi\,\frac{\text{energy stored}}{\text{energy lost in one period}}=\frac{\text{energy stored}}{\text{energy lost in one radian}}
$$

This definition is the more general one. It can be used for any oscillator, even one without a spring: a cavity full of microwaves, or the vibrating Earth after an earthquake.

## 3. Two ways, one number

| | driven oscillator | free oscillator |
|---|---|---|
| you measure | width of the peak Δω | time to die away |
| you find | Q = ω₀/Δω | Q = ω₀/2γ |

**Physical significance.** Tap a glass and listen how long it rings. You then know how sharp its resonance is, without ever drawing the curve. The time for the energy to fall to 1/e is τ = 1/2γ = 1/Δω, so

$$
\tau\,\Delta\omega=1
$$

**A long ring means a narrow peak.** You will meet the same relation in atomic physics. A level that lives long gives a sharp spectral line.

## 4. Counting swings

- Energy to 1/e: **Q/2π** swings.
- Amplitude to 1/e: **Q/π** swings.

## 5. Worked examples

### Example A

Q = 50. In one swing the energy keeps e^(−2π/50) = 0.882, so **11.8 %** is lost. After 10 swings e^(−20π/50) = 0.285, so 28.5 % is left. The amplitude is then √0.285 = 53 % of the start.

### Example B: a tuning fork

A fork of 440 Hz loses half its energy in 5 s. 2γ × 5 = ln 2 gives γ = 0.0693 s⁻¹. Q = 2π × 440/(2 × 0.0693) = **2.0 × 10⁴**.

### Example C: a guess for a swing

A child's swing with a period of 3 s falls to 1/e of its amplitude in 60 s, that is 20 swings. Q/π = 20, so Q is about **63**.

## 6. Summary

> **Summary:** E = E₀e^(−2γt). In each period the energy is multiplied by e^(−2π/Q). For large Q, Q = 2π × (energy stored)/(energy lost in a period). Energy falls to 1/e in Q/2π swings, amplitude in Q/π swings. Long ringing and a narrow peak are the same thing.
