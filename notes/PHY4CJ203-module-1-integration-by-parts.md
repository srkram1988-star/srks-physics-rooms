---
title: "Integration by Parts"
date: 2026-12-13
order: 20
unit: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.6 (Eqs. 1.58 to 1.61, Example 1.12). This note explains the ideas in my own words.

## 1. In one variable

Integration by parts comes from the product rule for derivatives:

$$
\frac{d}{dx}(fg)=f\frac{dg}{dx}+g\frac{df}{dx}
$$

Integrate both sides from a to b. By the fundamental theorem of calculus, the left side is just f g evaluated at the ends:

$$
fg\Big|_a^b=\int_a^b f\frac{dg}{dx}\,dx+\int_a^b g\frac{df}{dx}\,dx
$$

Rearranging,

$$
\int_a^b f\frac{dg}{dx}\,dx=-\int_a^b g\frac{df}{dx}\,dx+fg\Big|_a^b
$$

Use it when you must integrate **one function (f) times the derivative of another (g)**. It lets you **move the derivative from g onto f**, at the cost of a **minus sign** and a **boundary term** (f g at the end points).

> **SRK's tip:** Choose f to be the factor that gets simpler when differentiated (like x or t), and dg/dx to be the factor you can easily integrate (like e⁻ˣ or cos x).

## 2. In three dimensions

The same trick works with the vector product rules and the vector fundamental theorems. For example, product rule (iii) is ∇ · (f A) = f (∇ · A) + A · (∇f). Integrate over a volume and use the divergence theorem on the left side:

$$
\int_{\mathcal V}f(\nabla\cdot\mathbf{A})\,d\tau=-\int_{\mathcal V}\mathbf{A}\cdot(\nabla f)\,d\tau+\oint_{\mathcal S}f\,\mathbf{A}\cdot d\mathbf{a}
$$

Again the derivative has moved from A (where it was a divergence) to f (where it becomes a gradient), at the cost of a minus sign and a boundary term, which is now a surface integral. Two more versions (Griffiths Problem 1.36) are

$$
\int_{\mathcal S}f(\nabla\times\mathbf{A})\cdot d\mathbf{a}=\int_{\mathcal S}\big[\mathbf{A}\times(\nabla f)\big]\cdot d\mathbf{a}+\oint_{\mathcal P}f\,\mathbf{A}\cdot d\mathbf{l}
$$

$$
\int_{\mathcal V}\mathbf{B}\cdot(\nabla\times\mathbf{A})\,d\tau=\int_{\mathcal V}\mathbf{A}\cdot(\nabla\times\mathbf{B})\,d\tau+\oint_{\mathcal S}(\mathbf{A}\times\mathbf{B})\cdot d\mathbf{a}
$$

Integration by parts turns out to be one of the most powerful tools in vector calculus, and we will use it again and again.

## 3. Worked examples

### Example A (Griffiths Example 1.12)

Evaluate ∫₀^∞ x e⁻ˣ dx. Write e⁻ˣ = d(−e⁻ˣ)/dx, so f = x, g = −e⁻ˣ and df/dx = 1:

$$
\int_0^\infty x e^{-x}\,dx=\int_0^\infty e^{-x}\,dx-x e^{-x}\Big|_0^\infty=\left[-e^{-x}\right]_0^\infty-0=1
$$

### Example B (mechanics): the impulse of a rising and dying force

A short push on a trolley rises and then dies away: F(t) = F₀ (t/τ) e^(−t/τ), starting from t = 0. The impulse (change of momentum) is

$$
J=\int_0^\infty F\,dt=\frac{F_0}{\tau}\int_0^\infty t\,e^{-t/\tau}\,dt
$$

By parts with f = t and dg/dt = e^(−t/τ) (so g = −τ e^(−t/τ)):

$$
\int_0^\infty t\,e^{-t/\tau}\,dt=\tau\int_0^\infty e^{-t/\tau}\,dt-\tau t\,e^{-t/\tau}\Big|_0^\infty=\tau^2-0=\tau^2
$$

So J = F₀ τ. A trolley of mass m starting from rest ends with speed v = F₀τ/m.

### Example C (mechanics): work done by a force that changes with position

A spring-like force grows and then weakens with stretch: F(x) = −k x e^(−x/a). The work it does as the mass moves out from x = 0 to very large x is

$$
W=-k\int_0^\infty x\,e^{-x/a}\,dx=-k a^2
$$

using the same integral as in Example B (with t → x and τ → a).

> **Summary:** ∫ f (dg/dx) dx = −∫ g (df/dx) dx + f g |boundary. The derivative is moved from one factor to the other, at the cost of a minus sign and a boundary term. In 3D the boundary term becomes a surface or line integral.
