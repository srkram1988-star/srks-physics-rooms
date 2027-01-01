---
title: "Potential Energy and the Virial Theorem"
order: 4
unit: 2
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.3 (Worked Example 10.2, Exercises 10.1 and 10.2) and section 9.4. This note explains the ideas in my own words.

## 1. Potential energy from the force

A central force is conservative: it is the negative gradient of a potential energy that depends on r only.

$$
\mathbf F=-\nabla V=-\frac{dV}{dr}\hat{\mathbf r},\qquad V(r)=-\int_{r_0}^{r}f(r')\,dr'
$$

r₀ is the place where we choose V = 0.

**Gravitational potential energy (Calicut April 2026).** It is the work that an outside agent does to bring m slowly from infinity to r. Take V = 0 at r₀ = ∞:

$$
V(r)=-\int_{\infty}^{r}\left(-\frac{GMm}{r'^2}\right)dr'
=GMm\left[-\frac1{r'}\right]_{\infty}^{r}=-\frac{GMm}{r}
$$

**Check:** −dV/dr = −GMm/r². It is the force again. The minus sign means that the body is bound: work must be done to take it away.

| Force f(r) | V = 0 at | V(r) |
| --- | --- | --- |
| −GMm/r² | ∞ | −GMm/r |
| q₁q₂/4πε₀r² | ∞ | q₁q₂/4πε₀r |
| −kr | 0 | ½kr² |
| −k/r³ | ∞ | −k/2r² |

> **SRK's tip:** Near the ground V = mgh. It is the same formula: −GMm/(R + h) + GMm/R ≈ GMmh/R² = mgh for h ≪ R.

## 2. The virial theorem

The **time average** of a quantity over one period τ is ⟨T⟩ = (1/τ)∫₀^τ T dt. For a periodic orbit in the potential energy V = kr^(n+1) the averages of T and V are tied together.

**Step 1.** Take G = **p** · **r**. After one period **p** and **r** are the same as before, so G(τ) = G(0) and the average of dG/dt is zero:

$$
\left\langle\frac{dG}{dt}\right\rangle=\frac1\tau\int_0^\tau\frac{dG}{dt}dt=\frac1\tau\left[G(\tau)-G(0)\right]=0
$$

**Step 2.** Work out dG/dt:

$$
\frac{dG}{dt}=\mathbf p\cdot\dot{\mathbf r}+\dot{\mathbf p}\cdot\mathbf r=mv^2+\mathbf F\cdot\mathbf r=2T-r\frac{dV}{dr}
$$

**Step 3.** For V = krⁿ⁺¹: r dV/dr = (n + 1)krⁿ⁺¹ = (n + 1)V. So 2⟨T⟩ − (n + 1)⟨V⟩ = 0, and

$$
\boxed{\ \langle T\rangle=\frac{n+1}{2}\langle V\rangle\ }
$$

**Gravitation:** V ∝ r⁻¹, so n = −2:

$$
\langle T\rangle=-\tfrac12\langle V\rangle,\qquad E=\langle T\rangle+\langle V\rangle=\tfrac12\langle V\rangle=-\langle T\rangle
$$

**Spring:** V ∝ r², so n = 1 and ⟨T⟩ = ⟨V⟩.

**Physical significance.** When a satellite loses energy in the upper air, E becomes more negative, and so ⟨T⟩ = −E becomes *larger*. The satellite sinks and goes faster.

## Worked examples

### Example A: the Lennard-Jones force (Exercise 10.1)

Take V = a/r¹² − b/r⁶ with positive a and b. F = −dV/dr = 12a/r¹³ − 6b/r⁷. It is zero at r⁶ = 2a/b, so r = **(2a/b)^(1/6)**. Nearer it repels, farther away it attracts.

### Example B: CSIR-NET December 2017

V = ar⁶. Here n + 1 = 6, so ⟨T⟩ = 3⟨V⟩. T/E = 3V/(3V + V) = **3/4**.

### Example C: a satellite

A 1000 kg satellite is in a circle of radius 7000 km (GM = 3.99 × 10¹⁴ m³/s²). V = −5.70 × 10¹⁰ J, T = **2.85 × 10¹⁰ J**, E = **−2.85 × 10¹⁰ J**.

> **Summary:** V(r) = −∫f dr. For gravitation V = −GMm/r. For V ∝ rⁿ⁺¹, ⟨T⟩ = ½(n + 1)⟨V⟩. So for a planet ⟨T⟩ = −½⟨V⟩ and E = −⟨T⟩.
