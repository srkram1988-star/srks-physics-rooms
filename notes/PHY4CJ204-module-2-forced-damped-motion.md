---
title: "Forced Motion with Damping"
date: 2026-12-29
order: 13
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.5. This note explains the ideas in my own words.

## 1. The solution

Now the real case: spring, resistance and a sine force,

$$
\frac{d^2x}{dt^2}+2\gamma\frac{dx}{dt}+\omega_0^2x=\frac{F_0}{m}\sin\omega_dt
$$

Use Trick 2 with e^(iω_d t). The complex amplitude is

$$
X=\frac{F_0/m}{\omega_0^2-\omega_d^2+2i\gamma\omega_d}
$$

Its size gives the amplitude and its angle gives the lag. Taking the imaginary part:

$$
x_p=A\sin(\omega_dt-\delta),\qquad A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega_d^2)^2+4\gamma^2\omega_d^2}},\qquad\tan\delta=\frac{2\gamma\omega_d}{\omega_0^2-\omega_d^2}
$$

The full motion is x = x_g + x_p, and x_g dies out as e^(−γt).

[[sim:hmdriven]]

## 2. What the steady state looks like

- It has the frequency of the **force**, ω_d.
- Its amplitude is **fixed**. The energy given by the force in each swing is equal to the energy lost.
- It **lags** behind the force by the angle δ, between 0° and 180°.
- It does **not** depend on how the motion was started.

## 3. The lag

| ω_d | δ | reason |
|---|---|---|
| far below ω₀ | near 0° | the spring decides: x follows F |
| **at ω₀** | **exactly 90°** | F is along the velocity |
| far above ω₀ | near 180° | the mass decides: x is opposite to F |

**Physical significance.** At ω₀ the spring force and the mass times acceleration cancel at every moment. The outside force has only the resistance to overcome: F = b dx/dt. So it points along the velocity all the time and gives as much energy as it can.

> **SRK's tip:** Take care with tan δ. Above ω₀ it is negative, and a calculator gives an angle between −90° and 0. Add 180°. At ω₀ exactly, δ is 90°. The rule is that sin δ is always positive. In the book's Worked Example 11.5 the arctangent needs the same care.

## 4. Power

The average power given by the force is equal to the average loss:

$$
\langle P\rangle=\tfrac12b\,\omega_d^2A^2=\tfrac12F_0\,\omega_dA\sin\delta
$$

It is largest at ω_d = ω₀ exactly, where it is F₀²/2b.

## 5. Worked examples

### Example A

m = 0.5 kg, k = 10 N/m, b = 0.4 kg/s, F₀ = 0.14 N. ω₀² = 20 s⁻², γ = 0.4 s⁻¹, F₀/m = 0.28 m/s².

- At ω_d = 2 rad/s: √(16² + 1.6²) = 16.1, so A = **1.7 cm**, δ = arctan(1.6/16) = **5.7°**.
- At ω_d = ω₀ = 4.47 rad/s: A = 0.28/(2 × 0.4 × 4.47) = **7.8 cm**, δ = **90°**.
- At ω_d = 8 rad/s: ω₀² − ω_d² = −44, 2γω_d = 6.4. A = 0.28/44.5 = **0.63 cm**. tan δ = −0.145, so δ = 180° − 8.3° = **171.7°**.

### Example B: how long does the start last?

In the same oscillator x_g falls as e^(−0.4t). After 5/γ = **12.5 s** it is below 1 %.

### Example C: amplitude at resonance

At ω_d = ω₀, A = F₀/(bω₀). With m = 1 kg, k = 100 N/m, b = 0.5 kg/s and F₀ = 1 N: A = 1/(0.5 × 10) = **0.2 m**. The static stretch would be only 1 cm.

## 6. Summary

> **Summary:** After the transient has died, x = A sin(ω_d t − δ) with A = (F₀/m)/√((ω₀² − ω_d²)² + 4γ²ω_d²). The lag δ goes from 0° through 90° at ω₀ to 180°. At ω₀ the force is along the velocity and gives the most power.
