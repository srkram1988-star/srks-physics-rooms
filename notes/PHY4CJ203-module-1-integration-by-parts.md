---
title: "Integration by Parts"
date: 2026-12-13
order: 20
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.6 (Eqs. 1.58 to 1.61, Example 1.12). This note explains the ideas in my own words.

## 1. In one variable

Integration by parts comes from the product rule for derivatives:

$$
d(f g)/dx = f (dg/dx) + g (df/dx)
$$

Integrate both sides from a to b. By the fundamental theorem of calculus, the left side is just f g evaluated at the ends:

$$
f g |ₐᵇ = ∫ₐᵇ f (dg/dx) dx + ∫ₐᵇ g (df/dx) dx
$$

Rearranging,

$$
∫ₐᵇ f (dg/dx) dx = −∫ₐᵇ g (df/dx) dx + f g |ₐᵇ
$$

Use it when you must integrate **one function (f) times the derivative of another (g)**. It lets you **move the derivative from g onto f**, at the cost of a **minus sign** and a **boundary term** (f g at the end points).

> **SRK's tip:** Choose f to be the factor that gets simpler when differentiated (like x or t), and dg/dx to be the factor you can easily integrate (like e⁻ˣ or cos x).

## 2. In three dimensions

The same trick works with the vector product rules and the vector fundamental theorems. For example, product rule (iii) is ∇ · (f A) = f (∇ · A) + A · (∇f). Integrate over a volume and use the divergence theorem on the left side:

$$
∫_V f (∇ · A) dτ = −∫_V A · (∇f) dτ + ∮_S f A · da
$$

Again the derivative has moved from A (where it was a divergence) to f (where it becomes a gradient), at the cost of a minus sign and a boundary term, which is now a surface integral. Two more versions (Griffiths Problem 1.36) are

$$
∫_S f (∇ × A) · da = ∫_S [A × (∇f)] · da + ∮_P f A · dl
$$

$$
∫_V B · (∇ × A) dτ = ∫_V A · (∇ × B) dτ + ∮_S (A × B) · da
$$

Integration by parts turns out to be one of the most powerful tools in vector calculus, and we will use it again and again.

## 3. Worked examples

### Example A (Griffiths Example 1.12)

Evaluate ∫₀^∞ x e⁻ˣ dx. Write e⁻ˣ = d(−e⁻ˣ)/dx, so f = x, g = −e⁻ˣ and df/dx = 1:

$$
∫₀^∞ x e⁻ˣ dx = ∫₀^∞ e⁻ˣ dx − x e⁻ˣ |₀^∞ = [−e⁻ˣ]₀^∞ − 0 = 1
$$

### Example B (mechanics): the impulse of a rising and dying force

A short push on a trolley rises and then dies away: F(t) = F₀ (t/τ) e^(−t/τ), starting from t = 0. The impulse (change of momentum) is

$$
J = ∫₀^∞ F dt = (F₀/τ) ∫₀^∞ t e^(−t/τ) dt
$$

By parts with f = t and dg/dt = e^(−t/τ) (so g = −τ e^(−t/τ)):

$$
∫₀^∞ t e^(−t/τ) dt = τ ∫₀^∞ e^(−t/τ) dt − τ t e^(−t/τ) |₀^∞ = τ² − 0 = τ²
$$

So J = F₀ τ. A trolley of mass m starting from rest ends with speed v = F₀τ/m.

### Example C (mechanics): work done by a force that changes with position

A spring-like force grows and then weakens with stretch: F(x) = −k x e^(−x/a). The work it does as the mass moves out from x = 0 to very large x is

$$
W = −k ∫₀^∞ x e^(−x/a) dx = −k a²
$$

using the same integral as in Example B (with t → x and τ → a).

> **Summary:** ∫ f (dg/dx) dx = −∫ g (df/dx) dx + f g |boundary. The derivative is moved from one factor to the other, at the cost of a minus sign and a boundary term. In 3D the boundary term becomes a surface or line integral.
