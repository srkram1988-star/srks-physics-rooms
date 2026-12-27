---
title: "Infinite Potential Well"
date: 2026-12-27
order: 7
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(a) (Eqs. 5.44 – 5.53, Figs. 5.15 and 5.16, exercises 17 and 21). This note explains the ideas in my own words.

This is the most useful problem in the module. The nanosheet, nanowire and nanodot are all built from it.

## 1. The problem

An electron is trapped between two walls it can never cross:

$$
U=0\ \ (0<x<L),\qquad U\to\infty\ \ (x\leq0,\ x\geq L)
$$

Outside, ψ = 0. Inside, the Schrödinger equation is

$$
\frac{d^2\psi}{dx^2}+k^2\psi=0,\qquad k=\frac{\sqrt{2mE}}{\hbar}
$$

with solution ψ = A sin kx + B cos kx.

## 2. Fitting the walls

ψ must be continuous, so it is zero at both walls.

- At x = 0: ψ = B = 0, so only the sine is left.
- At x = L: sin kL = 0, so **kL = nπ** with n = 1, 2, 3, …

(n = 0 would make ψ zero everywhere, which means no particle.) So

$$
E_n=\frac{\hbar^2k^2}{2m}=\frac{n^2h^2}{8mL^2}
$$

> **Check the book:** The text also sets dψ/dx = 0 at the walls. That is not a condition here. The slope of sin(nπx/L) is not zero at the walls; it is allowed to break because U becomes infinite there. Only ψ = 0 is needed.

## 3. The wave functions

The total probability must be 1. The average of sin² over whole half-waves is ½, so A²L/2 = 1:

$$
\psi_n(x)=\sqrt{\frac{2}{L}}\,\sin\frac{n\pi x}{L}
$$

[[sim:nanowell]]

**What to notice**

- **The energies are separate**, and grow as n²: E₁, 4E₁, 9E₁, …
- **The lowest energy is not zero.** This is the *zero-point energy*. At rest the electron would have Δp = 0 inside a finite Δx, and the uncertainty principle forbids that.
- **ψ_n has n − 1 nodes** inside the well. For n = 2 the electron is never found at the centre.
- **E ∝ 1/L².** Halve the well and every level becomes four times higher. This is the size effect.

**Mechanics comparison.** The shapes are those of a guitar string fixed at both ends: whole numbers of half-waves, λ = 2L/n. A bead sliding between two walls, in contrast, may have any speed and may be at rest.

## 4. A handy number

$$
\frac{h^2}{8m_0}=0.376\ \text{eV nm}^2\quad\Rightarrow\quad E_n=\frac{0.376\,n^2}{(m^*/m_0)\,L^2}\ \text{eV}\qquad(L\text{ in nm})
$$

In a crystal the electron moves as if it had a different mass, the **effective mass** m*. In GaAs m* = 0.067 m₀, so the levels are 15 times higher than for a free electron.

> **SRK's tip:** Learn **0.376 eV nm²**. Most numerical problems of this module need only this number, the effective mass and the size.

## 5. Two particles

If two particles that do not affect each other are in states n₁ and n₂, the wave function is the product

$$
\psi_{n_1n_2}(x_1,x_2)=\frac{2}{L}\,\sin\frac{n_1\pi x_1}{L}\,\sin\frac{n_2\pi x_2}{L}
$$

and the energies add. Electrons also obey Pauli's principle: at most two, with opposite spins, in each level n.

## 6. Worked examples

### Example A: exercise 17, a 10 nm GaAs well

$$
E_1=\frac{0.376}{0.067\times10^2}=0.0561\ \text{eV}
$$

So E₁ = **56.1 meV**, E₂ = 4E₁ = **224 meV**, E₃ = 9E₁ = **505 meV**.

### Example B: exercise 21, gaps between levels

$$
\frac{E_{n+1}-E_n}{E_n}=\frac{(n+1)^2-n^2}{n^2}=\frac{2n+1}{n^2}
$$

For large n this goes to zero: the steps become too small to notice and we are back to classical physics.

### Example C: where is the electron?

In the ground state the chance of finding it in the middle half of the well, from L/4 to 3L/4, is

$$
P=\int_{L/4}^{3L/4}\frac{2}{L}\sin^2\frac{\pi x}{L}\,dx=\frac{1}{2}+\frac{1}{\pi}=0.818
$$

A classical bead would give 0.5.

## 7. Summary

> **Summary:** ψ = 0 at both walls gives kL = nπ, so E_n = n²h²/8mL² and ψ_n = √(2/L) sin(nπx/L). The levels are separate, the lowest is not zero, and all of them rise as 1/L² when the well shrinks. In numbers, E₁ = 0.376/(m*L²) eV with L in nm.
