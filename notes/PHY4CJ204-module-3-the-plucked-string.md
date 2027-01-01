---
title: "The Plucked String"
order: 7
unit: 18
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.3 (Worked Example 13.1). This note explains the ideas in my own words.

## 1. The problem

A string of length L is pulled up at its midpoint by b and then released. Find y(x, t).

The general solution is Eq. 13.5. We must find A_n and B_n from the start:

- at t = 0 the string has the shape of two straight lines;
- at t = 0 it is at rest: ∂y/∂t = 0 everywhere.

## 2. Derivation

**Step 1. At rest.** Differentiate Eq. 13.5 by t and put t = 0:

$$
\left.\frac{\partial y}{\partial t}\right|_{t=0}=\sum_{n=1}^\infty B_n\omega_n\sin\frac{n\pi x}L=0
$$

It is zero for all x only if every **B_n = 0**. So

$$
y(x,t)=\sum_{n=1}^\infty A_n\sin\frac{n\pi x}L\cos\omega_nt
$$

**Step 2. The shape.** At t = 0 all cosines are 1:

$$
y(x,0)=\sum_{n=1}^\infty A_n\sin\frac{n\pi x}L
$$

This is a Fourier sine series of the starting shape. So the A_n are its Fourier coefficients. From the earlier note (Eq. 13.6):

$$
A_n=\frac{8b}{n^2\pi^2}\sin\frac{n\pi}2
$$

**Step 3. The result.**

$$
\boxed{\ y(x,t)=\sum_{n\ \text{odd}}\frac{8b}{n^2\pi^2}\sin\frac{n\pi}2\,\cos\omega_nt\,\sin\frac{n\pi x}L\ }
$$

[[sim:mwpluck]]

## 3. What you see and hear

- The string does not simply swing as a triangle that gets flatter. The corner splits in two, and the two corners run to the ends, with a flat piece between them.
- All frequencies are whole multiples of f₁. So the whole shape comes back after 1/f₁.
- The even harmonics are missing, because they have a node in the middle, just where the string was pulled.
- A₃ is only 1/9 of A₁, and its energy is 1/9 of that of the first mode, because the energy goes as n²A_n².

> **SRK's tip:** *Where* you pluck decides the tone. If the string is plucked at the distance d from one end, every harmonic with a node at d is missing. Near the bridge more high harmonics appear, and the tone is sharper.

## 4. Plucked anywhere

If the string is pulled up by h at x = d, the same integral gives

$$
A_n=\frac{2hL^2}{n^2\pi^2d(L-d)}\sin\frac{n\pi d}L
$$

With d = L/2 it is the result above.

## 5. A given start velocity (Problem 13.18)

If the string starts with the shape u(x) and the velocity w(x):

$$
A_n=\frac2L\int_0^Lu(x)\sin\frac{n\pi x}L\,dx,\qquad B_n=\frac2{L\omega_n}\int_0^Lw(x)\sin\frac{n\pi x}L\,dx
$$

## Worked examples

### Example A: Problem 13.5

L = 1 m, mass 50 g, F = 50 N, b = 2 cm. v = √(50/0.05) = 31.6 m/s, f₁ = 15.8 Hz. A₁ = 8 × 2/π² = **1.62 cm**, A₃ = **−0.18 cm**, A₅ = **+0.065 cm**.

### Example B: Problem 13.4

y(x, 0) = A sin(πx/L), released from rest. It is already one mode: **y = A sin(πx/L) cos(πvt/L)**.

### Example C: a missing harmonic

A string is plucked at one third of its length. sin(nπ/3) = 0 for n = 3, 6, 9, … The **third, sixth, ninth** harmonics are missing.

> **Summary:** Released from rest: all B_n = 0. The A_n are the Fourier coefficients of the starting shape. Plucked in the middle: A_n = (8b/n²π²) sin(nπ/2), only odd n.
