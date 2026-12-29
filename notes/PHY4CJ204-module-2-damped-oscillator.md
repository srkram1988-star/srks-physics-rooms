---
title: "The Damped Harmonic Oscillator"
date: 2026-12-29
order: 6
unit: 11
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.3. This note explains the ideas in my own words.

## 1. Real oscillators stop

A swing left alone comes to rest. Air, friction and oil take its energy. The simplest and most useful assumption is that the resisting force is proportional to the velocity and opposite to it:

$$
F_{damping}=-b\,\frac{dx}{dt}
$$

b is the **damping constant**, in kg/s (the same as N s/m). This is good for slow motion in a liquid or in air. It is not right for dry friction, which has a constant size.

## 2. The equation

$$
m\frac{d^2x}{dt^2}+b\frac{dx}{dt}+kx=0\qquad\Rightarrow\qquad\frac{d^2x}{dt^2}+2\gamma\frac{dx}{dt}+\omega_0^2x=0
$$

with

$$
\gamma=\frac{b}{2m},\qquad\omega_0=\sqrt{\frac km}
$$

> **SRK's tip:** Look at how γ is defined before you use a formula from another book. Here, as in Hamill, **γ = b/2m**. Some books write γ = b/m, and then every γ changes to γ/2.

## 3. The roots decide

Put x = e^(pt):

$$
p^2+2\gamma p+\omega_0^2=0\qquad\Rightarrow\qquad p=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}
$$

Everything depends on the sign under the root:

| condition | in m, k, b | roots | motion |
|---|---|---|---|
| γ < ω₀ | b² < 4mk | complex pair | **underdamped:** swings that die out |
| γ = ω₀ | b² = 4mk | one double root | **critically damped:** quickest return without swinging |
| γ > ω₀ | b² > 4mk | two real, negative | **overdamped:** slow creeping back |

[[sim:hmdamp]]

**Follow the roots in the panel.** Without damping they lie on the vertical axis at ±iω₀. As b grows they move to the left along a circle: the motion dies faster and oscillates more slowly. At b = 2√(mk) they meet on the horizontal axis. Then one goes further left and the other comes back towards zero. This second one is the reason why too much damping makes the return slow again.

**Physical significance.** γ and ω₀ are both rates. ω₀ tells how quickly the spring tries to bring the body through the centre. γ tells how quickly the resistance takes the motion away. The kind of motion depends only on which of the two wins.

## 4. Energy

$$
\frac{dE}{dt}=\frac{dx}{dt}\left(m\frac{d^2x}{dt^2}+kx\right)=-b\left(\frac{dx}{dt}\right)^2
$$

The energy never grows. It is lost as heat, most quickly where the speed is largest.

## 5. Where each kind is wanted

- **Underdamped:** a guitar string, a bell, a clock pendulum. We want them to go on.
- **Critically damped:** car suspension, the needle of a meter, a balance. We want them to settle at once.
- **Overdamped:** a door closer, a hatch that must sink gently.

## 6. Worked examples

### Example A

m = 5 kg, k = 200 N/m, b = 40 kg/s. γ = 4 s⁻¹, ω₀ = 6.32 rad/s. γ < ω₀: **underdamped**. Critical damping would need b = 2√(5 × 200) = **63.2 kg/s**.

### Example B

x″ + 5x′ + 4x = 0. γ = 2.5, ω₀ = 2: **overdamped**. The roots are −1 and −4, so x = C₁e^(−4t) + C₂e^(−t).

## 7. Summary

> **Summary:** With a resistance −b dx/dt the equation is x″ + 2γx′ + ω₀²x = 0, γ = b/2m. The roots are −γ ± √(γ² − ω₀²). γ < ω₀: underdamped. γ = ω₀: critical, b = 2√(mk). γ > ω₀: overdamped. The energy falls at the rate b(dx/dt)².
