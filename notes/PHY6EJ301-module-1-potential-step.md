---
title: "Potential Step"
date: 2026-12-27
order: 8
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(b) (Eqs. 5.54 – 5.69, Figs. 5.17 – 5.19, exercise 20). This note explains the ideas in my own words.

Electrons in devices often cross from one material into another, where the potential energy is different. The simplest model is a sudden step:

$$
V=0\ \ (x<0,\ \text{region I}),\qquad V=V_0\ \ (x\geq0,\ \text{region II})
$$

A ball rolling towards a step has a simple rule: with enough energy it always goes on, without it it always turns back. The electron wave does neither.

[[sim:qstep]]

## 1. Case I: E > V₀

The wave number changes at the step:

$$
k_1=\frac{\sqrt{2mE}}{\hbar},\qquad k_2=\frac{\sqrt{2m(E-V_0)}}{\hbar}
$$

$$
\psi_I=Ae^{ik_1x}+Be^{-ik_1x},\qquad \psi_{II}=Ce^{ik_2x}
$$

A is the incoming wave, B the reflected wave and C the transmitted wave. Nothing comes in from the right, so there is no e^{−ik₂x} in region II.

At x = 0 both ψ and dψ/dx must be continuous:

$$
A+B=C,\qquad k_1(A-B)=k_2C
$$

$$
\frac{B}{A}=\frac{k_1-k_2}{k_1+k_2},\qquad\frac{C}{A}=\frac{2k_1}{k_1+k_2}
$$

The chances of reflection and transmission are

$$
R=\left(\frac{k_1-k_2}{k_1+k_2}\right)^2,\qquad T=\frac{k_2}{k_1}\left|\frac{C}{A}\right|^2=\frac{4k_1k_2}{(k_1+k_2)^2}
$$

The factor k₂/k₁ in T is there because what counts is the *flow* of particles, and flow = density × speed. You can check that **R + T = 1**.

> **SRK's tip:** Some electrons are reflected **even though E > V₀**. No ball does this. Light does: a glass window reflects about 4 % of the light, and the formula for R is the same, with k in place of the refractive index.

Note also that |C| > |A|, because k₁ > k₂. The electrons move more slowly in region II, so they are more crowded there. The number crossing per second is still smaller than the number arriving.

## 2. Case II: E < V₀

Now E − V₀ is negative, and the solution in region II is an exponential, not a wave:

$$
\psi_{II}=C\,e^{-k_3x},\qquad k_3=\frac{\sqrt{2m(V_0-E)}}{\hbar}
$$

(The growing part e^{+k₃x} is dropped, because the probability cannot grow without limit.) The boundary conditions give

$$
\frac{B}{A}=\frac{k_1-ik_3}{k_1+ik_3}\quad\Rightarrow\quad R=1
$$

Every electron comes back. Yet ψ is **not zero** inside the step. The probability there is

$$
|\psi_{II}|^2=\frac{4E}{V_0}|A|^2\,e^{-2k_3x}
$$

so the electron can be found a short distance into a region where, by classical physics, its kinetic energy would be negative. It enters to a depth of about 1/k₃, usually a tenth of a nanometre or so.

If the forbidden region is thin, the wave can come out on the other side. That is tunnelling, the next note.

## 3. Ripples

In region I the incoming and reflected waves add to a **standing wave**. These ripples have been seen directly. In the famous "quantum corral" (Fig. 5.19), a ring of iron atoms on copper reflects the surface electrons, and a scanning tunnelling microscope shows the rings of the standing wave inside.

## 4. Worked examples

### Example A: E = 4 eV, V₀ = 3 eV

k is proportional to the square root of the kinetic energy: k₁ ∝ √4 = 2 and k₂ ∝ √1 = 1. So

$$
R=\left(\frac{2-1}{2+1}\right)^2=\frac{1}{9}=11\%,\qquad T=\frac{8}{9}=89\%
$$

### Example B: how deep does it go?

For V₀ − E = 1 eV, k₃ = √(2m × 1 eV)/ħ = 5.12 nm⁻¹, so 1/k₃ = **0.195 nm**. The probability falls to 1/e at half this depth, 1/(2k₃) = 0.098 nm.

### Example C: exercise 20, two steps

A particle of energy 9V₀ meets V = 8V₀ (x < 0), then 0 (0 < x < a), then 5V₀ (x > a). The wave numbers are as √1 : √9 : √4 = 1 : 3 : 2. Matching ψ and its slope at both steps gives

$$
T=\frac{4k_1k_2^2k_3}{k_2^2(k_1+k_3)^2\cos^2k_2a+(k_2^2+k_1k_3)^2\sin^2k_2a}=\frac{72}{81+40\sin^2k_2a}
$$

T lies between 72/121 = 0.60 and 72/81 = 0.89, depending on the width a.

## 5. Summary

> **Summary:** At a step the wave is partly reflected even when E > V₀: R = [(k₁ − k₂)/(k₁ + k₂)]², T = 4k₁k₂/(k₁ + k₂)², and R + T = 1. When E < V₀, R = 1, but the wave enters the forbidden region and dies away as e^(−k₃x).
