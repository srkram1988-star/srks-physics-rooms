---
title: "The Damped Harmonic Oscillator"
date: 2026-12-30
order: 7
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

Newton's second law with the two forces −kx and −bẋ is mẍ = −kx − bẋ, or

$$
m\ddot x+b\dot x+kx=0\tag{11.6}
$$

**Why not from L = T − V alone?** The damping force has no potential energy. It must be added. If you use Lagrange's equation, it stands on the right side as the force −bẋ:

$$
\frac{d}{dt}(m\dot x)-(-kx)=-b\dot x
$$

which is Eq. 11.6 again.

## 3. Derivation: the roots decide

**Step 1.** Put x = e^(pt), ẋ = pe^(pt), ẍ = p²e^(pt):

$$
\displaystyle mp^2e^{pt}+bpe^{pt}+ke^{pt}=0
$$

**Step 2.** Divide by me^(pt). This is the auxiliary equation:

$$
p^2+\frac bm\,p+\frac km=0
$$

**Step 3.** Solve the quadratic equation:

$$
p=\frac12\left[-\frac bm\pm\sqrt{\frac{b^2}{m^2}-\frac{4k}m}\right]
$$

$$
p=-\frac b{2m}\pm\sqrt{\left(\frac b{2m}\right)^2-\frac km}\tag{11.11}
$$

**Step 4.** By Rules 1 and 2 the general solution is

$$
x(t)=C_1e^{p_1t}+C_2e^{p_2t}\tag{11.12}
$$

**Step 5.** Use the short names of the book. The natural frequency is ω₀, with ω₀² = k/m. The **damping coefficient** is γ = b/2m. Then

$$
p=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}\tag{11.13}
$$

> **SRK's tip:** Look at how γ is defined before you use a formula from another source. Here, as in the book, **γ = b/2m**. Some books write γ = b/m, and then every γ changes to γ/2.

**Step 6.** Look at the sign under the root.

- If (b/2m)² < k/m, the root is imaginary. e^(pt) contains e^(iω₁t) = cos ω₁t + i sin ω₁t, so the system **oscillates**.
- If (b/2m)² > k/m, the root is real. It is also smaller than b/2m, so both p are negative and x dies away **without** oscillating.
- If (b/2m)² = k/m, the root is zero and there is only one p.

| name | condition | roots | motion |
|---|---|---|---|
| **underdamped** | (b/2m)² < k/m, γ < ω₀ | complex pair | swings that die out |
| **critically damped** | (b/2m)² = k/m, γ = ω₀ | one double root | quickest return without swinging |
| **overdamped** | (b/2m)² > k/m, γ > ω₀ | two real, negative | slow creeping back |

[[sim:hmdamp]]

**Follow the roots in the panel.** Without damping they lie on the vertical axis at ±iω₀. As b grows they move to the left along a circle: the motion dies faster and oscillates more slowly. At b = 2√(mk) they meet on the horizontal axis. Then one goes further left and the other comes back towards zero. This second one is the reason why too much damping makes the return slow again.

**Physical significance.** γ and ω₀ are both rates. ω₀ tells how quickly the spring tries to bring the body through the centre. γ tells how quickly the resistance takes the motion away. The kind of motion depends only on which of the two wins.

## 4. Derivation of the energy loss

Differentiate E = ½mẋ² + ½kx²:

$$
\frac{dE}{dt}=m\dot x\ddot x+kx\dot x=\dot x\,(m\ddot x+kx)
$$

Eq. 11.6 says that the bracket is −bẋ. So

$$
\frac{dE}{dt}=-b\,\dot x^2
$$

This is never positive. The energy is lost as heat, most quickly where the speed is largest.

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
