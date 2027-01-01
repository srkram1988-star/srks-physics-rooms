---
title: "Standing Waves: Boundary Conditions and Modes"
order: 6
unit: 18
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.3. This note explains the ideas in my own words.

## 1. The boundary conditions

The string is tied down at both ends:

$$
y(0,t)=0,\qquad y(L,t)=0\qquad\text{at all times}
$$

Start from the general solution, Eq. 13.2.

## 2. Derivation

**Step 1. The end x = 0.** cos 0 = 1 and sin 0 = 0:

$$
0=A(C\cos\omega t+D\sin\omega t)
$$

It must hold at all times, so **A = 0**. Left is y = B sin kx (C cos ωt + D sin ωt).

**Step 2. The end x = L.**

$$
0=B\sin(kL)\,(C\cos\omega t+D\sin\omega t)
$$

B = 0 would give y = 0 everywhere: the "trivial" solution, a string that does not move. So we need sin(kL) = 0:

$$
kL=n\pi,\qquad n=1,2,3,\dots
$$

n = 0 is left out, since k = 0 again gives y = 0.

**Step 3. The frequencies.** ω = kv, so only these are allowed:

$$
\omega_n=\frac{n\pi v}L=\frac{n\pi}L\sqrt{\frac F\rho},\qquad f_n=\frac{\omega_n}{2\pi}=\frac{nv}{2L}
$$

**Step 4. One mode.** With BC = A_n and BD = B_n:

$$
y(x,t)=\left(A_n\cos\omega_nt+B_n\sin\omega_nt\right)\sin\frac{n\pi x}L\tag{13.4}
$$

**Step 5. The general solution** is the sum of all modes:

$$
\boxed{\ y(x,t)=\sum_{n=1}^\infty\left(A_n\cos\omega_nt+B_n\sin\omega_nt\right)\sin\frac{n\pi x}L\ }\tag{13.5}
$$

[[sim:wave]]

## 3. The harmonics

| n | Name | λ | f | Nodes, with the ends |
| --- | --- | --- | --- | --- |
| 1 | first harmonic (fundamental) | 2L | f₁ | 2 |
| 2 | second harmonic | L | 2f₁ | 3 |
| 3 | third harmonic | 2L/3 | 3f₁ | 4 |
| n | n-th harmonic | 2L/n | nf₁ | n + 1 |

n is the number of loops. In one mode all points move in step: they pass through zero at the same time. Neighbouring loops move in opposite directions.

**Physical significance.** The wave equation allows every frequency. The *boundary conditions* pick out a list of them. The same happens to an electron in a box: the allowed energies of quantum mechanics come from boundary conditions too.

> **SRK's tip:** Count half waves. L = n(λ/2) gives λ, then f = v/λ. You never need to memorize f = nv/2L.

## 4. One fixed and one free end (Problem 13.13)

If the end at x = L is tied to a light ring on a smooth rod, the string there must be horizontal: ∂y/∂x = 0. Then cos(kL) = 0, and kL = π/2, 3π/2, … Only odd quarter waves fit: f = (2n − 1)v/4L.

## Worked examples

### Example A: Calicut April 2026

L = 6 m, mass 0.1 kg, F = 50 N. v = 54.8 m/s. λ₁ = **12 m**, f₁ = 54.8/12 = **4.56 Hz**.

### Example B: the third harmonic

v = 100 m/s, L = 0.5 m. f₁ = 100/(2 × 0.5) = 100 Hz, f₃ = **300 Hz**.

### Example C: a guitar

The string is 65 cm long and sounds 110 Hz. To get 146.8 Hz with the same tension, press it so that the free length is 65 × 110/146.8 = **48.7 cm**.

> **Summary:** y = 0 at both ends gives sin kL = 0. So k = nπ/L, ω_n = nπv/L and f_n = nv/2L. The general motion is a sum of modes, Eq. 13.5.
