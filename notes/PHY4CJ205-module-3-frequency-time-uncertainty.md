---
title: "Classical Waves: Frequency and Time"
date: 2026-12-27
order: 6
unit: 18
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.3 (second part). This note explains the ideas in my own words.

## 1. The same idea with a clock

Stand at one place and let the wave pass. Now measure with a clock in place of a ruler. If N waves pass in the time Δt, the period is T = Δt/N. The wave passes you for a time

$$
\Delta t\approx NT
$$

Judging the start and the end is uncertain by a part ε of one cycle, so ΔT ≈ εT/N. Multiply:

$$
\Delta t\,\Delta T\approx\varepsilon T^2
$$

## 2. From period to frequency

Since f = 1/T, a small change of T changes f by Δf = ΔT/T² (the size only). So

$$
\Delta f\,\Delta t\approx\varepsilon
$$

[[sim:wavemeasure m=t]]

With ω = 2πf this becomes Δω Δt ≈ 2πε. The best possible pulse has Δω Δt = 1/2.

## 3. Physical significance

**To know a frequency well, you must listen for a long time.** To measure f to 1 Hz you need roughly ε/1 Hz = 0.1 s. To measure it to 0.01 Hz you need about 10 s. No electronics can beat this, because the limit is in the signal.

In the other direction, a signal that lasts a short time contains a wide range of frequencies. That is why a radio crackles on every station when a switch sparks nearby, and why sending data fast needs a wide band.

> **SRK's tip:** Remember the pair of pairs. Position goes with wavelength (or k). Time goes with frequency (or ω). In the next unit h turns k into momentum and ω into energy.

**Mechanics comparison.** Two pendulums have periods of 2.00 s and 2.01 s. Watch one swing and you cannot tell them apart. Watch for 200 swings, and the slower one is a full swing behind. A small difference in frequency shows only after a long time.

## 4. Worked examples

### Example A: is the claim true?

A salesman offers a meter that measures the frequency of a steady signal **once every second** and claims an accuracy of 0.01 Hz. The meter has Δt = 1 s, so Δf ≈ ε/Δt = 0.1/1 = **0.1 Hz** at best. The claim is ten times too good. For 0.01 Hz the meter would have to count for about 10 s.

### Example B: a tuning fork

A tuning fork of 440 Hz sounds for 0.5 s. N = 220 cycles. Δf ≈ 0.1/0.5 = **0.2 Hz**, so the ear or a meter can know the note as 440.0 ± 0.2 Hz.

### Example C: a laser pulse

A pulse of 10 fs has Δf ≥ 1/(4πΔt) = 1/(4π × 10⁻¹⁴) = **8 × 10¹² Hz** even for the best shape. At 800 nm this spreads the wavelength by Δλ = λ²Δf/c = 17 nm. Very short pulses are never of one colour.

## 5. Summary

> **Summary:** For any wave Δf Δt ~ ε, with ε about 0.1. A good value of the frequency needs a long time. A short pulse contains many frequencies. In terms of ω, the product Δω Δt is never less than 1/2.
