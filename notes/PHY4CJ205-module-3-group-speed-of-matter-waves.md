---
title: "The Group Speed of de Broglie Waves, and the Spreading of Packets"
date: 2026-12-27
order: 12
unit: 20
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.6 (second part). This note explains the ideas in my own words.

## 1. The test

De Broglie’s idea must pass a test. If a wave packet stands for a particle, the packet must move **with the particle**, at its speed v.

Use E = ħω and p = ħk. Then

$$
v_{group}=\frac{d\omega}{dk}=\frac{dE}{dp}
$$

For a free particle E = p²/2m, so dE/dp = p/m = v. The test is passed:

$$
v_{\text{group}}=v_{\text{particle}}
$$

It is also passed in relativity. From E² = p²c² + m²c⁴ we get dE/dp = pc²/E = v.

[[sim:wavepacket]]

## 2. The phase speed is not the particle speed

- With the kinetic energy only, v_phase = ω/k = E/p = (½mv²)/(mv) = **v/2**.
- With the total relativistic energy, v_phase = E/p = mγc²/mγv = **c²/v**, which is larger than c.

These differ, and both are allowed. The phase speed of a matter wave cannot be measured. Only the group speed can, and it is v in both cases. Note the neat result v_phase × v_group = c².

> **SRK's tip:** A phase speed larger than c breaks no law. No energy and no message travels with it. In the exam, write “v_group = v, always”, and then discuss the phase speed.

## 3. A packet spreads

A packet of width Δx₀ contains a spread of momenta Δp₀ ~ ħ/Δx₀. So it contains a spread of speeds

$$
\Delta v=\frac{\Delta p_0}{m}\sim\frac{\hbar}{m\,\Delta x_0}
$$

The fast parts run ahead and the slow parts lag behind. After a time t this adds an extra width Δv·t. The two widths add like the sides of a right-angled triangle:

$$
\Delta x(t)=\sqrt{(\Delta x_0)^2+\left(\frac{\hbar t}{m\,\Delta x_0}\right)^2}
$$

[[sim:spread]]

**Physical significance.** The narrower the packet is at the start, the faster it spreads, because a small Δx₀ needs a large Δp₀. Spreading does not mean that the particle gets bigger. It means that we know less and less about **where** it will be found.

(With the exact smallest product ħ/2 for a Gaussian packet, the second term has 2m in place of m. The book uses the estimate Δp₀ ~ ħ/Δx₀, and so do we.)

**Mechanics comparison.** A group of runners starts together. If all have nearly the same speed, they stay together for a long time. If their speeds are very different, the group is soon stretched over the whole track. A light pulse in vacuum is like a team in which everybody runs at exactly the same speed: it never spreads.

## 4. Worked examples

### Example A: an electron

An electron packet has Δx₀ = 0.5 nm. ħ/m = 1.158 × 10⁻⁴ m²/s, so Δv = 2.3 × 10⁵ m/s. It doubles its width when ħt/mΔx₀ = √3 Δx₀:

$$
t=\frac{\sqrt3\,m(\Delta x_0)^2}{\hbar}=\frac{1.732\times(5\times10^{-10})^2}{1.158\times10^{-4}}=3.7\ \text{fs}
$$

### Example B: a dust grain

A grain of 10⁻⁹ g (10⁻¹² kg) is located to 1 μm. ħ/m = 1.05 × 10⁻²² m²/s. The time to double is √3 × 10⁻¹²/1.05 × 10⁻²² = 1.6 × 10¹⁰ s, about **520 years**. Everyday things do not spread.

### Example C: phase speed of a fast electron

An electron moves at 0.6c. v_group = 0.6c and v_phase = c²/0.6c = **1.67c**.

## 5. Summary

> **Summary:** For matter waves v_group = dE/dp = v, the speed of the particle, in Newton’s mechanics and in relativity. The phase speed (v/2 or c²/v) has no direct meaning. A packet spreads because it contains many momenta, and the narrower it starts, the faster it spreads.
