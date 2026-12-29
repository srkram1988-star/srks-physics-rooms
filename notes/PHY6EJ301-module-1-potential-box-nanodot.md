---
title: "Potential Box: a Trapped Particle in 3D (Nanodot)"
date: 2026-12-27
order: 10
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, sections 5.3.6(d) (Eqs. 5.73 – 5.76, Figs. 5.22 and 5.23, exercise 18), 7.3 (scanning electron microscope) and 7.4.1 (high resolution TEM). This note explains the ideas in my own words.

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

Follow the four steps above the picture first. The model on the lab bench is the dot, enlarged many million times. Its golden balls and grey rods are the **silicon crystal**. Each atom is joined to four neighbours, 0.235 nm away, and the pattern repeats every 0.543 nm. A 7 nm cube holds about 17 thousand atoms, so the panel draws only a few, much enlarged. The atoms enter the formula through the effective mass m*. Choose **GaAs** or **InSb** to see a crystal of two kinds of atoms and a lighter electron.

The colour of the cloud shows the strength of the probability |ψ|². It is zero at the walls and largest, dark blue, in the middle of each clump. Along x there are n_x clumps, along y n_y and along z n_z. Between two clumps there is a plane where the electron is never found. It is the red line on the monitor. Choose **Slice through the cloud** to see it in the model.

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

Degeneracy comes from **symmetry**: x, y and z are alike in a cube. Make the sides unequal and the shared levels split. Choose **Rectangular box** in the panel. You can also tap a level in the panel to see its cloud.

> **SRK's tip:** To find a degeneracy, write E/E₀ as a sum of three squares and count the arrangements: all different gives 6, two equal gives 3, all equal gives 1. Watch for accidents: 27 = 25 + 1 + 1 = 9 + 9 + 9, so its degeneracy is 3 + 1 = **4**. Spin doubles every count.

## 3. A real nanodot: the silicon nanoparticle of Fig. 5.23

Particles from a fraction of a nanometre to a few tens of nanometres across trap their electrons and holes along all three directions. A silicon nanoparticle is a good example. Fig. 5.23 of the book shows such particles, about **15 nm** across, in two different electron microscopes.

In the model below the dot is a **rectangular box** of silicon with sides L_x, L_y and L_z, like the potential box of Eq. 5.76. You can change each side. Choose **Round** to get the shape in the book's figure.

[[sim:nanomicro]]

Try these:

1. **FESEM:** press **Scan**. The narrow beam visits the surface point by point and the picture grows line by line. Raise the zoom to find the dot.
2. **HRTEM:** choose the second view. The stripes are planes of atoms. Tilt the crystal by a few degrees and they fade.
3. Set the crystal direction to **Along [110]** and zoom in. Several sets of planes cross, and the picture turns into a pattern of dots.
4. **Inside:** choose the third view. Here the box is cut open. You see the silicon atoms at their true spacing, and the blue cloud shows where the electron is likely to be, in the same colours as in the first panel. Choose the state (2, 1, 1) and see two clouds along x.
5. Make one side shorter. The levels move up, most of all those with a large n along that side. Make all three sides equal and the levels (2,1,1), (1,2,1) and (1,1,2) join.

### What the figure tells us

| | Fig. 5.23(a), FESEM | Fig. 5.23(b), HRTEM |
|---|---|---|
| What we see | A film made of large grains, and one tiny bright particle at the arrow | One dark, round particle filled with fine parallel stripes |
| Scale bar | 100 nm | 5 nm |
| What we learn | The particle is there, it is round, and it is about 15 nm across | It is a **crystal**. The stripes are planes of atoms in regular order |
| What we cannot see | Its atoms | The surface and the third dimension. It is a flat shadow |

The stripes appear only where the planes stand almost **parallel to the beam**. In silicon the widest spaced planes are the {111} planes:

$$
d_{111}=\frac{a}{\sqrt{1^2+1^2+1^2}}=\frac{0.543\ \text{nm}}{\sqrt3}=0.314\ \text{nm}
$$

### The electrons inside

The surface of the particle acts as the wall of the box. So the energy levels are separate, and their formula is similar to Eq. 5.76. It needs small changes, because the particle is round, its walls are not infinitely high, and the electron moves with the effective mass m*. This is why nanodots are called **artificial atoms**.

Size matters. At 15 nm the steps are only about 20 meV, which is less than the thermal energy at room temperature (26 meV), so the levels are blurred. At 4 nm the steps are 14 times larger and the levels are clear.

## 4. FESEM and HRTEM compared

**FESEM** is Field Emission Scanning Electron Microscopy. A strong electric field pulls electrons out of a very sharp tip, and lenses focus them to a tiny spot that scans the surface. A detector counts the **secondary electrons** knocked out at each point.

**HRTEM** is High Resolution Transmission Electron Microscopy. A wide beam of fast electrons passes **through** a very thin sample. The direct wave and the waves diffracted by the crystal planes meet again and interfere, and this makes the stripes. It is called **phase contrast**.

### Real images

| FESEM | HRTEM, same powder | HRTEM, one silicon crystal |
|---|---|---|
| ![FESEM image of a powder of silicon and silicon carbide nanoparticles, scale bar 500 nm](img/fesem-si-sic-nanoparticles.jpg) | ![HRTEM image of the same powder with planes 0.306 nm apart in silicon, scale bar 5 nm](img/hrtem-si-sic-nanoparticles.jpg) | ![HRTEM image of a silicon nanocrystal with (111) planes 0.31 nm apart, scale bar 2 nm](img/hrtem-silicon-nanocrystal.jpg) |
| Many round particles in clusters. We see shape and surface. | Planes 0.306 nm apart in Si and 0.241 nm apart in SiC | The (111) planes, 0.31 nm apart |

The first two images show the same powder, a mixture of Si and SiC particles. Look at the scale bars: 500 nm, 5 nm and 2 nm.

*Image credits, cropped from the originals, licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):* first and second, Yu, Naik, Lim and Yoon, Nanoscale Research Letters 12, 606 (2017), Fig. 3, [article](https://doi.org/10.1186/s11671-017-2370-8). Third, Tarasenka and co-workers, Beilstein Journal of Nanotechnology 16, 1533 (2025), Fig. 4(d), [article](https://doi.org/10.3762/bjnano.16.108).

### The differences

| | FESEM | HRTEM |
|---|---|---|
| Electrons used | Secondary electrons from the surface | Electrons that pass through the sample |
| Beam | Narrow spot that scans | Wide beam that covers the whole area |
| Picture made | Point by point | All points at once |
| Usual voltage | About 1 to 30 kV | About 200 to 300 kV |
| Resolution | About 1 nm | Better than 0.2 nm |
| Shows | Shape, size and surface, with a 3D look | Planes of atoms, crystal defects, spacing d |
| Picture is | A view of the surface | A flat projection |
| Sample | Can be thick. An insulator needs a thin metal coat or a low voltage | Must be very thin, well below 100 nm |
| Preparation | Easy | Slow and difficult |
| Area seen | Large | Very small, so it may not represent the whole sample |

> **SRK's tip:** **FESEM looks at the particle. HRTEM looks through it.** To know the shape and size, use FESEM. To prove that it is a crystal, use HRTEM.

## 5. Worked examples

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

### Example C: planes in a 15 nm silicon particle

- Number of {111} planes across it: 15 / 0.314 ≈ **48**
- Volume: πD³/6 = 1767 nm³. One cell of side 0.543 nm holds 8 atoms, which gives 50 atoms per nm³.
- Number of atoms: 1767 × 50 ≈ **88 000**

An HRTEM image 25 nm wide would therefore show about 48 stripes across the particle. In a FESEM image with a resolution of 1 nm the stripes, 0.31 nm apart, cannot be seen.

### Example D: a rectangular silicon dot, 15 nm × 12 nm × 10 nm

Take m* = 0.26 m₀ as an estimate for an electron in silicon. Then h²/8m* = 376/0.26 = 1446 meV nm² and

$$
E=1446\left(\frac{n_x^2}{225}+\frac{n_y^2}{144}+\frac{n_z^2}{100}\right)\ \text{meV}
$$

| State | Energy |
|---|---|
| (1,1,1) | 6.4 + 10.0 + 14.5 = **31 meV** |
| (2,1,1) | **50 meV** |
| (1,2,1) | **61 meV** |
| (1,1,2) | **74 meV** |

In a cube the last three would be equal. The longest side, L_x, gives the smallest step, 19 meV. This is less than the thermal energy of 26 meV. A cube of side 4 nm has E₀ = 90 meV and a step of **0.27 eV**, about ten times the thermal energy.

## 6. Summary

> **Summary:** In a cube, E = (h²/8mL²)(n_x² + n_y² + n_z²) and the wave function is a product of three sines. The ground state energy is 3h²/8mL². Symmetry makes many levels degenerate, and unequal sides split them. A nanodot has separate levels like an atom, and we choose them by choosing its size. FESEM shows the shape and size of a nanoparticle, and HRTEM shows its planes of atoms.
