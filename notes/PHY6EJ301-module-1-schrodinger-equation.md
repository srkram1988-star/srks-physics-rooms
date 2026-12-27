---
title: "The Schrödinger Equation"
date: 2026-12-27
order: 6
unit: 1
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.5 (Eqs. 5.35 – 5.43, Fig. 5.14, exercises 12 – 16). This note explains the ideas in my own words.

## 1. What the equation must do

We need an equation whose solutions are the waves of matter. It must

- agree with de Broglie: p = ħk and E = ħω;
- have the travelling wave e^{i(kx − ωt)} as the solution for a free particle;
- be **linear** in ψ, so that waves can be added to make packets and interference (exercise 12).

## 2. Building it from the energy

Start from kinetic energy + potential energy = total energy:

$$
\frac{p^2}{2m}+U=E\quad\Rightarrow\quad\frac{\hbar^2k^2}{2m}+U=\hbar\omega
$$

For the wave Ψ = e^{i(kx − ωt)}, differentiating twice in x brings down −k², and differentiating once in t brings down −iω:

$$
\frac{\partial^2\Psi}{\partial x^2}=-k^2\Psi,\qquad \frac{\partial\Psi}{\partial t}=-i\omega\Psi
$$

So we may replace ħ²k² by −ħ²∂²/∂x² and ħω by iħ∂/∂t. This gives the **time-dependent Schrödinger equation**:

$$
-\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2}+U\,\Psi=i\hbar\frac{\partial\Psi}{\partial t}
$$

This is a sensible guess, not a proof. We trust it because its results agree with experiment. In three dimensions ∂²/∂x² becomes ∇².

## 3. When U does not change with time

Try Ψ(x, t) = ψ(x) f(t). The equation splits into two parts. The time part is always the same:

$$
f(t)=e^{-iEt/\hbar}
$$

The space part is the **time-independent Schrödinger equation**:

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+U(x)\,\psi=E\,\psi
$$

Since |f(t)|² = 1, the probability |Ψ|² does not change with time. Such a state is called a **stationary state**.

## 4. What an acceptable ψ looks like

1. ψ must be **continuous** (no jumps).
2. dψ/dx must be continuous, except where U becomes infinite.
3. ψ must be **single-valued**: one point, one probability.
4. It must stay finite, so that it can be normalised.

These rules, and not the equation alone, are what make energy **quantised**. The equation has a solution for every E. Only for special values of E does that solution also fit the boundaries.

[[sim:shoot]]

> **SRK's tip:** Boundary conditions make the energy levels. A free particle has no boundaries, so it can have any energy. A trapped particle must fit its wave between walls, so its energies are separate. The same happens to a guitar string: the wave equation allows any frequency, and the fixed ends select a few.

## 5. Reading a potential graph (exercises 13 and 16)

Write the equation as

$$
\frac{d^2\psi}{dx^2}=-\frac{2m}{\hbar^2}(E-U)\,\psi
$$

- Where **E > U**, the curve always bends back towards the axis: ψ **oscillates**.
- Where **E < U**, it bends away from the axis: ψ grows or dies away **exponentially**.

So for any potential: below its lowest point there are no states; if E is trapped on both sides the levels are separate; if the particle can escape to infinity on either side, E can take any value.

## 6. Worked examples

### Example A: exercise 15, adding solutions

If Ψ₁ and Ψ₂ solve the equation, put A₁Ψ₁ + A₂Ψ₂ into it. Every term contains Ψ just once, so the left side is A₁(left side of Ψ₁) + A₂(left side of Ψ₂), and the same is true on the right. The sum is also a solution. This is why wave packets are allowed.

### Example B: when does the superposition change?

A particle is in an equal mixture of two states with energies E₁ and E₂. Its probability |Ψ|² contains cos[(E₂ − E₁)t/ħ], so it swings to and fro with period h/(E₂ − E₁). For E₂ − E₁ = 1 eV the period is 4.1 × 10⁻¹⁵ s.

## 7. Summary

> **Summary:** Replacing p by −iħ∂/∂x and E by iħ∂/∂t in p²/2m + U = E gives the Schrödinger equation. If U does not depend on time, Ψ = ψ(x)e^(−iEt/ħ) and −(ħ²/2m)ψ″ + Uψ = Eψ. ψ must be continuous, smooth, single-valued and finite. These conditions allow only certain energies for a trapped particle.
