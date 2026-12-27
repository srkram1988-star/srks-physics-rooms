---
title: "Potential Box: a Trapped Particle in 3D (Nanodot)"
date: 2026-12-27
order: 10
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(d) (Eqs. 5.73 – 5.76, Figs. 5.22 and 5.23, exercise 18). This note explains the ideas in my own words.

## 1. Trapped in all three directions

A **nanodot**, or **quantum dot**, is a crystal so small that its electrons are trapped along x, y and z. Model it as a cube of side L with walls that cannot be crossed. Inside, V = 0 and

$$
-\frac{\hbar^2}{2m}\left(\frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}+\frac{\partial^2\psi}{\partial z^2}\right)=E\psi
$$

Try ψ = X(x) Y(y) Z(z). The equation splits into three separate infinite-well problems, one for each direction. We already know the answers. The wave functions multiply and the energies add:

$$
\psi=\left(\frac{2}{L}\right)^{3/2}\sin\frac{n_x\pi x}{L}\,\sin\frac{n_y\pi y}{L}\,\sin\frac{n_z\pi z}{L}
$$

$$
E=\frac{h^2}{8mL^2}\left(n_x^2+n_y^2+n_z^2\right),\qquad n_x,n_y,n_z=1,2,3,\ldots
$$

If the sides are different,

$$
E=\frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2}+\frac{n_y^2}{L_y^2}+\frac{n_z^2}{L_z^2}\right)
$$

[[sim:nanodot]]

**Mechanics comparison.** Each direction is like its own guitar string. The three strings vibrate independently, and the total energy is the sum of the three.

## 2. Degeneracy

Write E₀ = h²/8mL². The lowest state is (1,1,1), with energy 3E₀. The next energy, 6E₀, belongs to **three** different states: (2,1,1), (1,2,1) and (1,1,2). Different states with the same energy are called **degenerate**, and the number of them is the **degeneracy**.

| E / E₀ | States (n_x, n_y, n_z) | Degeneracy |
|---|---|---|
| 3 | (1,1,1) | 1 |
| 6 | (2,1,1) and permutations | 3 |
| 9 | (2,2,1) and permutations | 3 |
| 11 | (3,1,1) and permutations | 3 |
| 12 | (2,2,2) | 1 |
| 14 | (1,2,3) and permutations | 6 |

Degeneracy comes from **symmetry**: x, y and z are alike in a cube. Make the sides unequal and the shared levels split. Try "Unequal sides" in the panel.

> **SRK's tip:** To find a degeneracy, write E/E₀ as a sum of three squares and count the arrangements: all different gives 6, two equal gives 3, all equal gives 1. Watch for accidents: 27 = 25 + 1 + 1 = 9 + 9 + 9, so its degeneracy is 3 + 1 = **4**. Spin doubles every count.

## 3. Real nanodots

A silicon nanoparticle 15 nm across is shown in Fig. 5.23 of the book. In the electron microscope the rows of atoms are visible, so it is a small piece of real crystal. Its electrons have separate levels like those above, and that is why quantum dots are called **artificial atoms**. In a real dot the walls are not infinitely high and the shape is not a cube, so the numbers change a little.

## 4. Worked examples

### Example A: exercise 18, a GaAs cube of side 7.0 nm

With m* = 0.067 m₀,

$$
E_0=\frac{0.376}{0.067\times7^2}=0.1145\ \text{eV}
$$

The lowest three levels are 3E₀ = **0.344 eV**, 6E₀ = **0.687 eV** and 9E₀ = **1.03 eV**.

### Example B: exercise 18, unequal sides 10 nm × 8 nm × 12 nm

Now h²/8m* = 5.61 eV nm² and E = 5.61(n_x²/100 + n_y²/64 + n_z²/144).

- (1,1,1): **0.183 eV**
- (1,1,2): **0.300 eV**. The longest side gives the cheapest step.
- (2,1,1): **0.351 eV**

No two of these are equal: the degeneracy has gone.

## 5. Summary

> **Summary:** In a cube, E = (h²/8mL²)(n_x² + n_y² + n_z²) and the wave function is a product of three sines. The ground state energy is 3h²/8mL². Symmetry makes many levels degenerate, and unequal sides split them. A nanodot has separate levels like an atom, and we choose them by choosing its size.
