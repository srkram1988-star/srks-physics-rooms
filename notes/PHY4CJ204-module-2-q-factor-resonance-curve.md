---
title: "The Q Factor and the Resonance Curve"
date: 2026-12-29
order: 15
unit: 13
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.5, on the Q factor. This note explains the ideas in my own words.

## 1. How sharp is a resonance?

A fine wine glass answers to one note only. A cardboard box answers a little to every note. We need one number for this difference. It is the **quality factor**, Q.

The energy of an oscillator goes as A², so we draw A² against the driving frequency. Let Δω be the full width of the peak **at half its height**. Then

$$
Q=\frac{\omega_0}{\Delta\omega}=\frac{\text{frequency of the peak}}{\text{width of the peak}}
$$

Q is a pure number. High Q means a narrow, sharp peak.

[[sim:hmq]]

## 2. Q from m, k and b

Near ω₀ we may write ω₀² − ω_d² = (ω₀ − ω_d)(ω₀ + ω_d) ≈ 2ω₀(ω₀ − ω_d). Then

$$
A^2\approx\frac{(F_0/2m\omega_0)^2}{(\omega_0-\omega_d)^2+\gamma^2}
$$

This is half of its largest value when |ω₀ − ω_d| = γ. So the full width is

$$
\Delta\omega=2\gamma=\frac bm,\qquad Q=\frac{\omega_0}{2\gamma}=\frac{m\omega_0}{b}=\frac{\sqrt{mk}}{b}
$$

> **SRK's tip:** At half height of the **A²** curve, the amplitude A itself is 1/√2 = 0.71 of its top, not one half. In sound and electronics the same points are called the −3 dB points.

## 3. What Q tells

- **Sharpness:** Δω = ω₀/Q.
- **Height:** at resonance A = F₀/(bω₀) = Q·(F₀/k). The oscillator multiplies the static stretch by Q.
- **Kind of damping:** Q > ½ underdamped, Q = ½ critical, Q < ½ overdamped.
- **Slowness:** a system with a high Q needs about Q/π swings to build up, or to die away to 1/e in amplitude.

**Physical significance (asked in Calicut, April 2026).** Q measures how good an oscillator is: how sharply it chooses its frequency, and how little energy it loses in each swing. **These two go together.** A body that loses its energy quickly rings only for a short time, and a short tone has no exact frequency.

| oscillator | Q, roughly |
|---|---|
| car suspension | 1 |
| guitar string | some 100 to 1000 |
| tuning fork | 1000 |
| quartz crystal in a watch | 10⁴ to 10⁵ |

High Q is not always better. A clock and a radio need a high Q. A loudspeaker and a car need a low one.

## 4. Worked examples

### Example A

m = 0.5 kg, k = 200 N/m, b = 0.2 kg/s. ω₀ = 20 rad/s. Q = 0.5 × 20/0.2 = **50**, and Δω = b/m = **0.4 rad/s**.

### Example B: from a measured curve

A glass answers best at 500 Hz. A² is half as large at 495 Hz and at 505 Hz. Q = 500/10 = **50**.

### Example C

How far does Q change if the damping is doubled? Q goes as 1/b, so it is **halved**, and the peak becomes twice as wide. The top of the A curve is half as high, that of the A² curve a quarter.

## 5. Summary

> **Summary:** Q = ω₀/Δω, where Δω is the full width at half height of the A² curve. Q = ω₀/2γ = mω₀/b, and Δω = b/m. High Q: sharp and high peak, slow to start and to stop. Critical damping is Q = ½.
