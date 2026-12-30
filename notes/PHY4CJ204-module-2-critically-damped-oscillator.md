---
title: "The Critically Damped Oscillator"
date: 2026-12-30
order: 10
unit: 11
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.3. This note explains the ideas in my own words.

## 1. Derivation of the solution

At critical damping the term under the root in Eq. 11.11 is zero:

$$
\left(\frac b{2m}\right)^2=\frac km
$$

The book gives this value of γ its own name:

$$
\gamma_c=\frac b{2m}=\sqrt{\frac km}=\omega_0,\qquad b_c=2\sqrt{mk}
$$

Now Eq. 11.13 gives only one value, p = −γ_c. For a double root the solution has the form of Eq. 11.9:

$$
x(t)=C_1e^{-\gamma_ct}+C_2\,t\,e^{-\gamma_ct}=(C_1+C_2t)\,e^{-\gamma_ct}
$$

**The constants (Problem 11.8).** At t = 0, x₀ = C₁. The velocity is

$$
\dot x=\left[C_2-\gamma_c(C_1+C_2t)\right]e^{-\gamma_ct}
$$

so v₀ = C₂ − γ_cC₁, and

$$
C_1=x_0,\qquad C_2=v_0+\gamma_cx_0
$$

[[sim:hmcrit]]

## 2. A second way: the limit of the underdamped case

This shows where the factor t comes from (Problem 11.11). Start with

$$
x=e^{-\gamma t}\left[x_0\cos\omega_1t+(v_0+\gamma x_0)\frac{\sin\omega_1t}{\omega_1}\right]
$$

As γ comes near ω₀, ω₁ goes to zero. Then cos ω₁t → 1 and (sin ω₁t)/ω₁ → t. What is left is

$$
x=\left[x_0+(v_0+\gamma x_0)\,t\right]e^{-\gamma t}
$$

exactly the critical solution. The swing has become so slow that its first quarter never ends.

## 3. Why it is the best

Compare three oscillators with the same m and k, all released from rest:

- underdamped: reaches the centre soon, but runs past it and swings,
- overdamped: does not run past, but is slow,
- **critically damped: the quickest return that does not run past the centre.**

**Physical significance.** The envelope of an underdamped motion dies as e^(−γt), so more damping helps, until γ = ω₀. Beyond this the slow root γ₂ becomes smaller than ω₀. So the slowest part of the motion dies most quickly exactly at critical damping.

If a small overshoot is allowed, engineers choose b a little below b_c. A car with b = 0.7 b_c overshoots by only about 5 % and settles sooner.

> **SRK's tip:** Critical damping depends on the mass. A car that is critically damped when empty is **under**damped when full, because b_c = 2√(mk) has grown and b has not.

## 4. Can it cross the centre?

x = 0 needs C₁ + C₂t = 0. This has one solution at most. Released from rest, C₁ and C₂ have the same sign, so it never crosses. It crosses once only if it is pushed inwards faster than γx₀.

## 5. Can an overdamped oscillator ever be quicker? (Problem 11.7)

Usually not, because of its slow term C₂e^(−γ₂t). But C₂ = (v₀ + γ₁x₀)/(γ₁ − γ₂) is zero for one special start, **v₀ = −γ₁x₀**. Then only the fast term is left, and since γ₁ > ω₀ the body returns more quickly than with critical damping.

## 6. Derivation: a blow at the centre

With x(0) = 0 and ẋ(0) = v₀ we get C₁ = 0 and C₂ = v₀ (Exercise 11.13):

$$
x=v_0\,t\,e^{-\gamma_ct}
$$

It moves out, turns, and returns. At the turning point ẋ = v₀(1 − γ_ct)e^(−γ_ct) = 0, so

$$
t=\frac1{\gamma_c},\qquad x_{max}=\frac{v_0}{e\,\gamma_c}
$$

This is also the largest compression of the railway bumper in Problem 11.6, where a rolling car hits the spring with the speed v₀.

## 7. Worked examples

### Example A (Problem 11.4)

m = 5 kg, k = 200 N/m, struck at the centre with v₀ = 10 m/s. γ = ω₀ = 6.32 s⁻¹. b = 2 × 5 × 6.32 = **63.2 kg/s**. The mass goes out to 10/(2.718 × 6.32) = **0.58 m** at t = 0.158 s.

### Example B: a bathroom scale (Problem 11.5)

A person of 70 kg pushes the plate down by 2 cm. k = 70 × 9.8/0.02 = 3.43 × 10⁴ N/m, ω₀ = √(g/s) = 22.1 rad/s, and b = 2 × 70 × 22.1 = **3.1 × 10³ kg/s**. A lighter person will find it overdamped, a heavier one underdamped.

### Example C: the damping force (IIT-JAM 2006)

x = x₀(1 + ω₀t)e^(−ω₀t) with ω₀ = 100 s⁻¹. v = −ω₀²x₀te^(−ω₀t). The damping force is largest where |v| is largest: d(te^(−ω₀t))/dt = 0 gives t = 1/ω₀ = **0.01 s**.

## 8. Summary

> **Summary:** For γ = ω₀, b = 2√(mk) and x = (C₁ + C₂t)e^(−γt). It returns as quickly as possible without running past the centre. It crosses at most once, and only after a strong push. Used for car springs, meters and scales.
