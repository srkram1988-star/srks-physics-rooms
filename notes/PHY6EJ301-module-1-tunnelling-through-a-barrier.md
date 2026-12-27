---
title: "Tunnelling through a Barrier"
date: 2026-12-27
order: 9
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(c) (Eqs. 5.70 – 5.72, Figs. 5.20 and 5.21). This note explains the ideas in my own words.

## 1. A step that ends

Let the potential step stop after a distance d:

$$
V=V_0\ \ (0<x<d),\qquad V=0\ \ \text{elsewhere}
$$

A particle with E < V₀ comes from the left. Inside the barrier its wave dies away, but it has not reached zero at x = d. From there on it is again an ordinary wave. The particle has got through a wall it did not have the energy to climb. This is **tunnelling**.

[[sim:qbarrier m=bar]]

**Mechanics comparison.** A ball rolled up a hill that is too high always rolls back. Tunnelling would mean that, once in a very long while, it is found on the far side, with the same energy as before and without having gone over the top.

## 2. The chance of getting through

With F the amplitude of the wave beyond the barrier, T = |F/A|². Matching ψ and dψ/dx at x = 0 and at x = d gives

$$
T=\left[1+\frac{V_0^2}{4E(V_0-E)}\sinh^2(k_3d)\right]^{-1},\qquad k_3=\frac{\sqrt{2m(V_0-E)}}{\hbar}
$$

For a thick barrier, k₃d ≫ 1, sinh(k₃d) is nearly ½e^{k₃d}, and

$$
T\approx\frac{16E(V_0-E)}{V_0^2}\,e^{-2k_3d}
$$

The exponential decides everything. T falls very quickly with

- the **width** d,
- the square root of the **missing energy** V₀ − E,
- the square root of the **mass** m (so electrons tunnel, and cricket balls do not).

> **SRK's tip:** For an electron, **k₃ = 5.12 √(V₀ − E) nm⁻¹** with the energy in eV. For V₀ − E = 4 eV, 2k₃ = 20.5 nm⁻¹: add 0.1 nm to the barrier and T falls to about one eighth.

## 3. The scanning tunnelling microscope (STM)

Bring a very sharp metal tip to within about a nanometre of a conducting surface. The gap is a barrier. Apply a small voltage and electrons tunnel across it. The current is

$$
I\propto e^{-2k_3d}
$$

Because it changes so strongly with d, almost all of the current flows through the last atom of the tip, to the surface atom just below. Move the tip across the surface and the current follows the bumps of the atoms.

[[sim:qbarrier m=stm]]

- It is **not** an optical microscope. There is no lens and no light, so the wavelength of light sets no limit.
- It works on **conductors and semiconductors** only, because a current must flow.
- The **sign of the voltage** decides which way the electrons tunnel.

## 4. Why nano devices care

When an insulating layer in a transistor is only a few atoms thick, electrons tunnel through it. The book calls this the "quantum leak". It sets one limit to making devices smaller, and it is also put to use in tunnel diodes and in the STM.

## 5. Worked examples

### Example A: how much does thickness matter?

An electron of 2 eV meets a barrier 5 eV high. V₀ − E = 3 eV, so k₃ = 5.12√3 = 8.87 nm⁻¹.

- d = 0.3 nm: k₃d = 2.66 and T = **0.019** (about 1 electron in 54)
- d = 0.6 nm: k₃d = 5.32 and T = **9.1 × 10⁻⁵** (about 1 in 11 000)

The barrier is twice as thick and T is 200 times smaller.

### Example B: sensitivity of an STM

The work function is 4.5 eV, so k₃ = 5.12√4.5 = 10.9 nm⁻¹. If the gap grows by 0.1 nm the current falls by e^{2 × 10.9 × 0.1} = e^{2.17} = **8.8 times**. A change of 0.01 nm still changes it by 24 %, which is easy to measure.

## 6. Summary

> **Summary:** A particle with E < V₀ can pass through a barrier of finite width. For a thick barrier T ≈ [16E(V₀ − E)/V₀²]e^(−2k₃d), with k₃ = √(2m(V₀ − E))/ħ. The strong dependence on d lets the STM see single atoms.
