---
title: "Wave Packets"
date: 2026-12-27
order: 10
unit: 20
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.5. This note explains the ideas in my own words.

## 1. The problem

A wave with one wavelength, y = A cos kx, goes on for ever in both directions. It cannot describe a particle, which is **somewhere**. A particle that is known to be in a region Δx needs a wave that is large in that region and nearly zero outside. Such a group of waves is a **wave packet**.

How do we make one? By adding waves of different wavelengths. They must add up in one region and cancel everywhere else.

## 2. Two waves: beats

Add two waves with slightly different wave numbers k₁ and k₂:

$$
y=A\cos k_1x+A\cos k_2x=2A\cos\!\left(\frac{\Delta k}{2}x\right)\cos\!\left(\frac{k_1+k_2}{2}x\right)
$$

where Δk = k₁ − k₂. The second factor is a rapid wave with the average k. The first factor changes slowly. It is the **envelope**, and it makes humps. The sum is zero at places a distance 2π/Δk apart. This is the pattern we hear as beats.

But the humps repeat for ever, so this is not yet one packet.

[[sim:packbuild]]

## 3. Many waves

Add more waves with wavelengths in between. The big hump in the middle stays, and the other humps move farther away. To push them away for ever we need a **continuous** range of wave numbers. The sum becomes an integral:

$$
y(x)=\int A(k)\cos kx\,dk
$$

A(k) says how strongly each wave number is present.

**Equal amounts from k₀ − Δk/2 to k₀ + Δk/2.** The integral gives

$$
y=2A\,\frac{\sin(\Delta k\,x/2)}{x}\,\cos k_0x
$$

There is one large hump at x = 0 with small ripples on both sides.

**A bell-shaped (Gaussian) A(k)** of width Δk gives

$$
y\propto e^{-(\Delta k\,x)^2/2}\,\cos k_0x
$$

This has no ripples at all. It is the most compact packet there is.

## 4. The width of a packet

In every case the hump has a width that goes as 1/Δk. **A narrow packet needs a wide range of wavelengths.** For the Gaussian, with widths taken as standard deviations of the squared waves, the product is exactly

$$
\Delta x\,\Delta k=\frac12,\qquad\text{and}\qquad \Delta x\,\Delta k\ge\frac12\ \text{ for all shapes}
$$

Multiply by ħ and use p = ħk. You get Δx Δp ≥ ħ/2. So the uncertainty relation is nothing but the mathematics of adding waves.

> **SRK's tip:** Go from waves to quantum physics with one step: multiply by ħ. k becomes p, and ω becomes E.

**Mechanics comparison.** Ask a hundred people to clap, each in a slightly different steady rhythm, all starting together. At the start there is one loud clap. Soon the claps fall out of step and you hear only noise. If the rhythms are all nearly the same, the loud part lasts long. If they are very different, it is over at once. A wide range of rhythms gives a short burst.

## 5. Worked examples

### Example A: two waves

λ₁ = 9 and λ₂ = 11. k₁ = 0.698 and k₂ = 0.571, so Δk = 0.127. The envelope is zero every 2π/Δk = **49.5** units. (Quick way: λ₁λ₂/(λ₂ − λ₁) = 99/2.)

### Example B: an electron packet

An electron packet has Δx = 0.2 nm. The smallest range of wave numbers is Δk = 1/(2 × 0.2) = 2.5 nm⁻¹. The momentum spread is ħΔk = 2.6 × 10⁻²⁵ kg m/s.

### Example C: a light pulse

A pulse at 600 nm has Δx = 3 μm. Then Δk = 1/(2Δx) = 1.67 × 10⁵ m⁻¹ and Δλ = λ²Δk/2π = **9.5 nm** at least.

## 6. Summary

> **Summary:** A wave packet is a sum of waves with a range of wave numbers Δk. Two waves give beats that repeat. A continuous range gives one packet. The packet is narrow if Δk is wide: Δx Δk ≥ 1/2, and a Gaussian reaches the limit. With p = ħk this is Heisenberg’s relation.
