---
title: "Resonance"
date: 2026-12-30
order: 15
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, sections 11.4.4 and 11.4.5. This note explains the ideas in my own words.

## 1. What is resonance?

**Resonance** is the large response of an oscillator when it is driven at, or very near, its natural frequency. We now look at the amplitude of the last note as a function of ω_d:

$$
A(\omega_d)=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega_d^2)^2+4\gamma^2\omega_d^2}}
$$

[[sim:hmres]]

In the panel an engine shakes thirteen steel reeds. Each reed has its own natural frequency. Only the one that fits the engine swings widely. So the reeds tell us how fast the engine runs. Such meters were really used in power stations.

## 2. Derivation: where exactly is the peak?

Write the amplitude of Eq. 11.27 as A = F₀/√N, with

$$
N=m^2(\omega_0^2-\omega_d^2)^2+\omega_d^2b^2
$$

A is largest where N is smallest. Differentiate N with respect to ω_d and set the result to zero:

$$
\frac{dN}{d\omega_d}=-4m^2\omega_d(\omega_0^2-\omega_d^2)+2\omega_db^2=0
$$

Divide by 2ω_d:

$$
\omega_0^2-\omega_d^2=\frac{b^2}{2m^2}\tag{11.28}
$$

The driving frequency with the largest amplitude is called the **resonant frequency** ω′:

$$
\omega'=\sqrt{\omega_0^2-\frac{b^2}{2m^2}}=\sqrt{\omega_0^2-2\gamma^2}
$$

**The largest amplitude.** Put ω₀² − ω′² = 2γ² and b = 2mγ into N:

$$
\begin{aligned}
N&=m^2(4\gamma^4)+4m^2\gamma^2(\omega_0^2-2\gamma^2)\\
&=4m^2\gamma^2(\omega_0^2-\gamma^2)
\end{aligned}
$$

$$
A_{max}=\frac{F_0}{2m\gamma\sqrt{\omega_0^2-\gamma^2}}=\frac{F_0}{b\,\omega_1}
$$

**Three frequencies.** ω′ is neither the frequency of the undamped oscillator nor that of the damped oscillator. Keep them in order:

$$
\sqrt{\omega_0^2-2\gamma^2}\;<\;\sqrt{\omega_0^2-\gamma^2}\;<\;\omega_0
$$

| what | frequency |
|---|---|
| free damped oscillation | ω₁ = √(ω₀² − γ²) |
| largest **amplitude** | ω′ = √(ω₀² − 2γ²) |
| largest **velocity and power**, and δ = 90° | ω₀ |

For light damping all three are nearly the same. If γ > ω₀/√2, ω′ would be imaginary: there is no peak at all. The amplitude only falls as ω_d grows.

> **SRK's tip:** “The amplitude peaks a little **below** ω₀” is a common JRF statement (IIT-JAM 2016). “The power peaks **at** ω₀” is another. Both are right.

## 3. The effect of damping

- Less damping: the peak is **higher** and **narrower**.
- More damping: the peak is lower, wider, and moves to lower frequency.
- Far from resonance the damping hardly matters.

**Physical significance.** At resonance only the damping limits the motion. This is why engineers cannot ignore even a weak rhythmic force. It is also why they put dampers into tall buildings and bridges.

## 4. Resonance around us

**Useful:** pushing a swing, the sound box of a violin, tuning a radio, a microwave oven's cavity, magnetic resonance pictures in hospitals.

**Dangerous:** soldiers break step on a bridge. A washing machine shakes as it slows down and passes its resonance. The London Millennium Bridge swayed under walking people in 2000 and had to be fitted with dampers.

The fall of the Tacoma Narrows bridge in 1940 is often called resonance. It was a more complicated effect: the moving bridge itself made the wind push in step.

## 5. Worked examples

### Example A: the peak

m = 1 kg, k = 100 N/m, b = 4 kg/s, F₀ = 2 N. ω₀ = 10, γ = 2. ω′ = √(100 − 8) = **9.59 rad/s**. A_max = 2/(2 × 1 × 2 × √96) = **5.1 cm**. Static: F₀/k = 2 cm.

### Example B: a bad road

A car of 900 kg has springs with k = 36 000 N/m in all. f₀ = (1/2π)√40 = 1.01 Hz. The road has bumps 8 m apart. Resonance: v = f₀d = 8.05 m/s = **29 km/h**.

### Example C: when does the peak vanish?

ω₀² = 2γ² means b²/2m² = k/m, so b = √(2mk). This is 0.71 of the critical value. A car with such shock absorbers has no resonance peak on any road.

## 6. Summary

> **Summary:** The amplitude is largest at ω′ = √(ω₀² − 2γ²), a little below ω₀. The power is largest at ω₀. Small damping gives a high, narrow peak. For γ > ω₀/√2 there is no peak.
