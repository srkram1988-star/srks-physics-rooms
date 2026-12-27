---
title: "Ampère's Law"
date: 2026-12-27
order: 8
unit: 12
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.3.3 (Eqs. 5.56–5.60, Examples 5.7–5.10, Probs. 5.14–5.16). This note explains the ideas in my own words.

## 1. Two forms of the same law

The differential form is

$$
\nabla\times\mathbf{B}=\mu_0\mathbf{J}
$$

Integrate over any surface S bounded by a loop and use Stokes' theorem:

$$
\oint\mathbf{B}\cdot d\mathbf{l}=\int(\nabla\times\mathbf{B})\cdot d\mathbf{a}=\mu_0\int\mathbf{J}\cdot d\mathbf{a}
\quad\Longrightarrow\quad
\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0I_{\text{enc}}
$$

I_enc is the current through the surface, called the current **enclosed by the Amperian loop** (Fig. 5.31).

> **SRK's tip:** Right-hand rule for the signs: fingers along the direction you walk round the loop, thumb along the positive current.

Ampère's law plays the part of Gauss's law:

- Electrostatics: Coulomb → Gauss.
- Magnetostatics: Biot–Savart → Ampère.

It is always true for steady currents, but it is **useful** only when symmetry lets you pull B out of the integral. Then it is by far the fastest method.

## 2. The recipe

1. Use symmetry to find the **direction** of **B** (the hard part).
2. Choose an Amperian loop along which B is constant or zero.
3. Write ∮**B** · d**l** = (B)(length) and set it equal to μ₀I_enc.

[[sim:ampereapps]]

## 3. Example 5.7: a long straight wire

B circles the wire and is the same all round a circle of radius s:

$$
B(2\pi s)=\mu_0I\quad\Longrightarrow\quad B=\frac{\mu_0I}{2\pi s}
$$

This is the result of Ex. 5.5, obtained in one line.

## 4. Example 5.8: an infinite sheet of current

Take **K** = K x̂ in the xy plane. B is perpendicular to **K** (Biot–Savart), and it has no z component: reversing the current would reverse B_z, yet flipping the current is the same as turning the sheet over. So **B** is along ∓ŷ. A rectangular loop of width l straddling the sheet gives 2Bl = μ₀Kl:

$$
\mathbf{B}=\begin{cases}-\dfrac{\mu_0}{2}K\,\hat{\mathbf{y}}, & z>0\\[2mm] +\dfrac{\mu_0}{2}K\,\hat{\mathbf{y}}, & z<0\end{cases}
$$

Like the E field of a charged sheet, it does not depend on the distance.

## 5. Example 5.9: a long solenoid

n turns per unit length, current I, radius R. Symmetry rules out radial and circumferential parts, so **B** is along the axis.

- **Loop 1** (both long sides outside, at a and b): [B(a) − B(b)]L = 0, so B outside is the same at all distances. It must vanish far away, so **B = 0 outside**.
- **Loop 2** (one side inside): BL = μ₀nIL.

$$
\mathbf{B}=\begin{cases}\mu_0nI\,\hat{\mathbf{z}}, & \text{inside}\\ 0, & \text{outside}\end{cases}
$$

The field inside is **uniform**: the solenoid is the magnetic counterpart of the parallel-plate capacitor.

## 6. Example 5.10: a toroid

For a coil wound round a doughnut, the symmetry argument of Ex. 5.10 shows that **B** is circumferential. A circle of radius s inside the coil encloses NI:

$$
\mathbf{B}=\begin{cases}\dfrac{\mu_0NI}{2\pi s}\,\hat{\boldsymbol{\phi}}, & \text{inside the coil}\\[2mm] 0, & \text{outside the coil}\end{cases}
$$

A circle outside the coil encloses as much current going up as coming down, so I_enc = 0.

The four shapes that Ampère's law can handle are infinite lines, infinite planes, infinite solenoids and toroids.

### Physical meaning

Ampère's law ties the circulation of **B** round any loop to the current through it. With symmetry, the circulation is just B times the length of the loop.

**Mechanics comparison.** Gauss's law for gravity, ∮**g** · d**a** = −4πGM_enc, gives g outside a planet as GM/r² in one line, because the symmetry tells you g is radial and constant over a sphere. Ampère's law does the same job for B, with a loop in place of the closed surface.

## 7. Worked examples

### Example A: a thick wire (Prob. 5.14 style)

A current I spreads uniformly over a wire of radius a. Outside, B = μ₀I/(2πs). Inside, a circle of radius s encloses I(s²/a²):

$$
B(2\pi s)=\mu_0I\frac{s^2}{a^2}\quad\Longrightarrow\quad B=\frac{\mu_0Is}{2\pi a^2}\quad(s<a)
$$

B grows linearly from zero at the axis to its largest value μ₀I/(2πa) at the surface. If instead J ∝ s (Prob. 5.14b), I_enc = I s³/a³ and B = μ₀Is²/(2πa³) inside.

### Example B: a solenoid in numbers

n = 1000 turns/m, I = 2 A: B = μ₀nI = (4π × 10⁻⁷)(1000)(2) = 2.5 mT, the same everywhere inside.

### Example C: a thick slab (Prob. 5.15)

A slab from z = −a to +a carries **J** = J x̂. A rectangular loop from −z to +z gives 2Bl = μ₀J(2z)l, so B = μ₀Jz inside, and B = μ₀Ja outside, along ∓ŷ above and below.

> **SRK's tip:** Ampère's law is always true, but it gives B only when symmetry fixes the direction of B and keeps it constant along the loop. For a finite wire or a single loop, go back to Biot–Savart.

## 8. Summary

> **Summary:** ∇ × **B** = μ₀**J**, or ∮**B** · d**l** = μ₀I_enc. With symmetry: wire μ₀I/(2πs); sheet μ₀K/2; solenoid μ₀nI inside and 0 outside; toroid μ₀NI/(2πs) inside and 0 outside.
