---
title: "Energy Flow along a String"
order: 12
unit: 20
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.6.1. This note explains the ideas in my own words.

## 1. The power passed on

Cut the string in thought at a point. The left part pulls the right part. The vertical part of this force is

$$
F_y=-F\sin\theta\approx-F\tan\theta=-F\frac{\partial y}{\partial x}
$$

The point moves with the velocity ∂y/∂t. The work per unit time is the **power**:

$$
P=-F\,\frac{\partial y}{\partial x}\,\frac{\partial y}{\partial t}
$$

## 2. Derivation for the transmitted wave

**Step 1.** y_t = A_t cos(k₂x − ωt). At x = 0: ∂y_t/∂x = k₂A_t sin ωt and ∂y_t/∂t = −ωA_t sin ωt.

**Step 2.**

$$
P=Fk_2\omega A_t^2\sin^2\omega t=\frac{F\omega^2}{v_2}A_t^2\sin^2\omega t
$$

**Step 3.** The average of sin² ωt over a period is ½:

$$
\boxed{\ \left\langle\frac{dE}{dt}\right\rangle_t=\frac{F\omega^2A_t^2}{2v_2}\ }
$$

Every travelling wave carries this power, with its own A and v. With F = ρv² it is the same as

$$
\langle P\rangle=\tfrac12\rho\omega^2A^2v=(\text{energy per length})\times(\text{speed})
$$

[[sim:waveenergy]]

## 3. The energy balance at the junction

On the left the incident wave brings energy and the reflected wave takes some back:

$$
\left\langle\frac{dE}{dt}\right\rangle_{\text{left}}=\frac{F\omega^2}{2v_1}\left(A_i^2-A_r^2\right)
$$

**Proof that both sides are equal.** Put in A_r and A_t:

$$
A_i^2-A_r^2=A_i^2\,\frac{(v_1+v_2)^2-(v_2-v_1)^2}{(v_1+v_2)^2}=A_i^2\,\frac{4v_1v_2}{(v_1+v_2)^2}
$$

$$
\frac{1}{v_1}\left(A_i^2-A_r^2\right)=A_i^2\,\frac{4v_2}{(v_1+v_2)^2}=\frac1{v_2}\left(\frac{2v_2}{v_1+v_2}\right)^2A_i^2=\frac{A_t^2}{v_2}
$$

No energy is lost at the junction. ∎ (In Problem 13.16(b) of the book the 2v₂ should be 2v₁.)

**The shares of the power** (often called R and T):

$$
R=\left(\frac{v_2-v_1}{v_1+v_2}\right)^2,\qquad T=\frac{4v_1v_2}{(v_1+v_2)^2},\qquad R+T=1
$$

[[sim:mwjunction]]

> **SRK's tip:** T is *not* (A_t/A_i)². The second string has another speed, so T = (v₁/v₂)(A_t/A_i)².

## 4. No flow in a standing wave

For y = A sin kx cos ωt, P = Fkω A² sin kx cos kx sin ωt cos ωt. Its average is zero. Energy only swings back and forth between a node and the next antinode. Two equal waves carry equal power in opposite directions.

## Worked examples

### Example A: power

ρ = 0.01 kg/m, v = 100 m/s, A = 2 mm, f = 100 Hz. ω = 628 rad/s. ⟨P⟩ = ½ × 0.01 × 628² × (0.002)² × 100 = **0.79 W**.

### Example B: the heavy second string

ρ₂ = 4ρ₁: v₂ = v₁/2. R = (1/3)² = **11.1 %**. T = 4 × ½/(3/2)² = **88.9 %**.

### Example C: glass

For light v₂/v₁ = 1/1.5. R = ((1 − 1.5)/(1 + 1.5))² = **4 %**. A window sends back 4 % at each face.

> **Summary:** ⟨P⟩ = Fω²A²/2v = ½ρω²A²v. At a junction R = ((v₂ − v₁)/(v₁ + v₂))², T = 4v₁v₂/(v₁ + v₂)², and R + T = 1. A standing wave carries no power on average.
