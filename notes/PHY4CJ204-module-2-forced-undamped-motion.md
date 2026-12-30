---
title: "Forced Motion without Damping"
date: 2026-12-30
order: 13
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.4. This note explains the ideas in my own words.

## 1. The equation

Let the driving force be F(t) = F₀ sin ω_d t, and leave out the damping. Then mẍ + kx = F₀ sin ω_d t. Divide by m:

$$
\ddot x+\omega_0^2x=\frac{F_0}m\sin\omega_dt\tag{11.19}
$$

## 2. Derivation of the solution

**Step 1: the complementary function.** Without the force this is the undamped oscillator:

$$
x_g=A\cos(\omega_0t+\theta_0)
$$

**Step 2: the complex equation.** The force is a sine, so use Trick 2. D² + ω₀² = (D − iω₀)(D + iω₀), and

$$
(D-i\omega_0)(D+i\omega_0)\,\xi=\frac{F_0}m\,e^{i\omega_dt}\tag{11.25}
$$

**Step 3: the trial.** By Trick 1, ξ_p = Ce^(iω_d t), if ω_d ≠ ω₀. Then ξ″ = −ω_d²Ce^(iω_d t). Put it in and divide by the exponential:

$$
-\omega_d^2C+\omega_0^2C=\frac{F_0}m\quad\Rightarrow\quad C=\frac{F_0/m}{\omega_0^2-\omega_d^2}
$$

**Step 4: the imaginary part.** C is real, so

$$
x_p=\operatorname{Im}\left[C\,e^{i\omega_dt}\right]=\frac{F_0/m}{\omega_0^2-\omega_d^2}\,\sin\omega_dt
$$

**Step 5: the general solution** (Rule 3):

$$
x(t)=A\cos(\omega_0t+\theta_0)+\frac{F_0/m}{\omega_0^2-\omega_d^2}\,\sin\omega_dt
$$

A and θ₀ come from the start. When ω_d comes closer and closer to ω₀, the second term gets larger and larger. This is **resonance**.

Below we call the factor in front of the sine B.

[[sim:hmdriven0]]

## 3. Reading the formula

| driving | the factor B | what you see |
|---|---|---|
| very slow, ω_d ≪ ω₀ | F₀/k | the mass follows the force like a slow stretch |
| a little below ω₀ | large, positive | large, in step with the force |
| a little above ω₀ | large, negative | large, opposite to the force |
| very fast, ω_d ≫ ω₀ | −F₀/mω_d² | almost no motion |

**Physical significance.** When the force is slow, the *spring* decides (B ≈ F₀/k). When it is fast, the *mass* decides, since the body has no time to move before the force turns round. In between both nearly cancel, and a small force has a large effect.

The minus sign above ω₀ means a phase jump of 180°. Hold a stone on a rubber band and move your hand up and down. Slowly: the stone follows. Quickly: the stone goes up when your hand goes down.

## 4. Derivation: a start from rest, and beats

Write the free part as C₁ cos ω₀t + C₂ sin ω₀t. The start is x(0) = 0 and ẋ(0) = 0.

- x(0) = C₁ = 0.
- ẋ(0) = ω₀C₂ + ω_dB = 0, so C₂ = −(ω_d/ω₀)B.

$$
x=\frac{F_0/m}{\omega_0^2-\omega_d^2}\left(\sin\omega_dt-\frac{\omega_d}{\omega_0}\sin\omega_0t\right)
$$

If ω_d is close to ω₀, the ratio ω_d/ω₀ is nearly 1. Use sin α − sin β = 2 sin ½(α − β) cos ½(α + β):

$$
x\approx2B\,\sin\left[\tfrac12(\omega_d-\omega_0)t\right]\cos\left[\tfrac12(\omega_d+\omega_0)t\right]
$$

The cosine is the fast oscillation. The sine in front of it changes slowly. The motion swells and dies down again and again, with the period 2π/|ω₀ − ω_d|. These are **beats**. They go on for ever, because without damping the free motion never dies.

## 5. Derivation: exactly at resonance

At ω_d = ω₀ the formula has zero below the line. The start from rest shows what really happens. Put ω_d = ω₀ + ε with a very small ε. Then

$$
\omega_0^2-\omega_d^2\approx-2\omega_0\varepsilon
$$

$$
\sin(\omega_0+\varepsilon)t\approx\sin\omega_0t+\varepsilon t\cos\omega_0t
$$

The bracket becomes

$$
\sin\omega_dt-\frac{\omega_d}{\omega_0}\sin\omega_0t\approx\varepsilon\left(t\cos\omega_0t-\frac{\sin\omega_0t}{\omega_0}\right)
$$

ε cancels, and

$$
x=\frac{F_0}{2m\omega_0}\left(\frac{\sin\omega_0t}{\omega_0}-t\cos\omega_0t\right)
$$

This agrees with the second line of Trick 1: at resonance the trial function must be multiplied by t.

**The amplitude is not infinite at once. It grows in proportion to the time.** Each swing adds the same length. In a real body one of three things then happens: damping stops the growth, the spring no longer obeys Hooke's law, or something breaks.

> **SRK's tip:** This is a favourite JRF question (CSIR-NET, June 2019). For a force A cos ω₀t the growing part is (A/2mω₀) t sin ω₀t. It grows as **t**, not as t² and not exponentially. The energy grows as t².

## 6. Worked examples

### Example A

m = 0.5 kg, k = 10 N/m, F₀ = 0.10 N. ω₀ = 4.47 rad/s, F₀/k = 1.0 cm. At ω_d = 4 rad/s: B = 0.2/(20 − 16) = **5 cm**. At ω_d = 6 rad/s: B = 0.2/(20 − 36) = **−1.25 cm**, opposite to the force.

### Example B: which frequency?

The same oscillator should move with an amplitude of 5 cm. |20 − ω_d²| = 0.2/0.05 = 4, so ω_d = **4.0 rad/s or 4.9 rad/s**.

### Example C: growth

At resonance with F₀ = 0.10 N the amplitude grows by F₀/2mω₀ = 0.10/(2 × 0.5 × 4.47) = **2.2 cm each second**.

## 7. Summary

> **Summary:** Without damping the driven part is (F₀/m) sin ω_d t/(ω₀² − ω_d²). It is in step below ω₀ and opposite above it. Near ω₀ there are beats. At ω₀ the amplitude grows in proportion to t, without limit.
