---
title: "Forced Motion without Damping"
date: 2026-12-29
order: 12
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.4. This note explains the ideas in my own words.

## 1. The equation

Let the force be F₀ sin ω_d t and leave out the damping:

$$
\frac{d^2x}{dt^2}+\omega_0^2x=\frac{F_0}{m}\sin\omega_dt
$$

There is no term with dx/dt, so a sine alone will do. Try x_p = B sin ω_d t. Then (ω₀² − ω_d²)B = F₀/m:

$$
x_p=\frac{F_0/m}{\omega_0^2-\omega_d^2}\,\sin\omega_dt
$$

and the full solution is x = A cos(ω₀t + φ) + x_p.

[[sim:hmdriven0]]

## 2. Reading the formula

| driving | the factor B | what you see |
|---|---|---|
| very slow, ω_d ≪ ω₀ | F₀/k | the mass follows the force like a slow stretch |
| a little below ω₀ | large, positive | large, in step with the force |
| a little above ω₀ | large, negative | large, opposite to the force |
| very fast, ω_d ≫ ω₀ | −F₀/mω_d² | almost no motion |

**Physical significance.** When the force is slow, the *spring* decides (B ≈ F₀/k). When it is fast, the *mass* decides, since the body has no time to move before the force turns round. In between both nearly cancel, and a small force has a large effect.

The minus sign above ω₀ means a phase jump of 180°. Hold a stone on a rubber band and move your hand up and down. Slowly: the stone follows. Quickly: the stone goes up when your hand goes down.

## 3. Beats

Without damping the free motion never dies. If the mass starts from rest,

$$
x=\frac{F_0/m}{\omega_0^2-\omega_d^2}\left(\sin\omega_dt-\frac{\omega_d}{\omega_0}\sin\omega_0t\right)
$$

Two sines of nearly the same frequency get in and out of step. The motion swells and dies down again and again, with the period 2π/|ω₀ − ω_d|. These are **beats**.

## 4. Exactly at resonance

At ω_d = ω₀ the formula has zero below the line. This does not mean that the amplitude is infinite at once. It means that the trial function is already a free motion, so we must multiply by t. For a start from rest:

$$
x=\frac{F_0}{2m\omega_0}\left(\frac{\sin\omega_0t}{\omega_0}-t\cos\omega_0t\right)
$$

**The amplitude grows in proportion to the time.** Each swing adds the same length. In a real body one of three things then happens: damping stops the growth, the spring no longer obeys Hooke's law, or something breaks.

> **SRK's tip:** This is a favourite JRF question (CSIR-NET, June 2019). For a force A cos ω₀t the growing part is (A/2mω₀) t sin ω₀t. It grows as **t**, not as t² and not exponentially. The energy grows as t².

## 5. Worked examples

### Example A

m = 0.5 kg, k = 10 N/m, F₀ = 0.10 N. ω₀ = 4.47 rad/s, F₀/k = 1.0 cm. At ω_d = 4 rad/s: B = 0.2/(20 − 16) = **5 cm**. At ω_d = 6 rad/s: B = 0.2/(20 − 36) = **−1.25 cm**, opposite to the force.

### Example B: which frequency?

The same oscillator should move with an amplitude of 5 cm. |20 − ω_d²| = 0.2/0.05 = 4, so ω_d = **4.0 rad/s or 4.9 rad/s**.

### Example C: growth

At resonance with F₀ = 0.10 N the amplitude grows by F₀/2mω₀ = 0.10/(2 × 0.5 × 4.47) = **2.2 cm each second**.

## 6. Summary

> **Summary:** Without damping the driven part is (F₀/m) sin ω_d t/(ω₀² − ω_d²). It is in step below ω₀ and opposite above it. Near ω₀ there are beats. At ω₀ the amplitude grows in proportion to t, without limit.
