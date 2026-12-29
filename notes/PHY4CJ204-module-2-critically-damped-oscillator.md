---
title: "The Critically Damped Oscillator"
date: 2026-12-29
order: 9
unit: 11
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.3. This note explains the ideas in my own words.

## 1. The border case

At γ = ω₀, that is

$$
b_c=2\sqrt{mk}=2m\omega_0
$$

the two roots become one, p = −γ. The second solution is te^(−γt), as we saw in Unit 10:

$$
x=(C_1+C_2t)\,e^{-\gamma t},\qquad C_1=x_0,\qquad C_2=v_0+\gamma x_0
$$

[[sim:hmcrit]]

## 2. Why it is the best

Compare three oscillators with the same m and k, all released from rest:

- underdamped: reaches the centre soon, but runs past it and swings,
- overdamped: does not run past, but is slow,
- **critically damped: the quickest return that does not run past the centre.**

**Physical significance.** The envelope of an underdamped motion dies as e^(−γt), so more damping helps, until γ = ω₀. Beyond this the slow root γ₂ becomes smaller than ω₀. So the slowest part of the motion dies most quickly exactly at critical damping.

If a small overshoot is allowed, engineers choose b a little below b_c. A car with b = 0.7 b_c overshoots by only about 5 % and settles sooner.

> **SRK's tip:** Critical damping depends on the mass. A car that is critically damped when empty is **under**damped when full, because b_c = 2√(mk) has grown and b has not.

## 3. Can it cross the centre?

x = 0 needs C₁ + C₂t = 0. This has one solution at most. Released from rest, C₁ and C₂ have the same sign, so it never crosses. It crosses once only if it is pushed inwards faster than γx₀.

## 4. A blow at the centre

With x₀ = 0, x = v₀te^(−γt). It moves out, turns, and returns. v = 0 at

$$
t=\frac1\gamma,\qquad x_{max}=\frac{v_0}{e\,\gamma}
$$

## 5. Worked examples

### Example A (Problem 11.4)

m = 5 kg, k = 200 N/m, struck at the centre with v₀ = 10 m/s. γ = ω₀ = 6.32 s⁻¹. b = 2 × 5 × 6.32 = **63.2 kg/s**. The mass goes out to 10/(2.718 × 6.32) = **0.58 m** at t = 0.158 s.

### Example B: a bathroom scale (Problem 11.5)

A person of 70 kg pushes the plate down by 2 cm. k = 70 × 9.8/0.02 = 3.43 × 10⁴ N/m, ω₀ = √(g/s) = 22.1 rad/s, and b = 2 × 70 × 22.1 = **3.1 × 10³ kg/s**. A lighter person will find it overdamped, a heavier one underdamped.

### Example C: the damping force (IIT-JAM 2006)

x = x₀(1 + ω₀t)e^(−ω₀t) with ω₀ = 100 s⁻¹. v = −ω₀²x₀te^(−ω₀t). The damping force is largest where |v| is largest: d(te^(−ω₀t))/dt = 0 gives t = 1/ω₀ = **0.01 s**.

## 6. Summary

> **Summary:** For γ = ω₀, b = 2√(mk) and x = (C₁ + C₂t)e^(−γt). It returns as quickly as possible without running past the centre. It crosses at most once, and only after a strong push. Used for car springs, meters and scales.
