---
title: "Applications of Gauss's Law"
date: 2026-12-27
order: 6
unit: 6
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.2.3 (Examples 2.3 – 2.6, Eq. 2.17, Problems 2.11 – 2.18). This note explains the ideas in my own words.

## 1. Gauss's law as a tool

Gauss's law, ∮E · da = Q_enc/ε₀, is **always true**. But it lets us **find E** only when symmetry allows us to pull |E| out of the integral. That needs a closed surface on which:

1. E is **perpendicular** to the surface (so E · da = |E| da), or parallel to it (so E · da = 0), and
2. |E| is the **same everywhere** on the parts where it is perpendicular.

Then ∮E · da = |E| × (area) and Gauss's law gives |E| in one line. Such a surface is called a **Gaussian surface**.

Only **three symmetries** make this work:

| Symmetry | Gaussian surface | ∮E · da |
|---|---|---|
| Spherical | concentric sphere, radius r | E · 4πr² |
| Cylindrical | coaxial cylinder, radius s, length l | E · 2πsl (the flat ends give nothing) |
| Plane | "pillbox" straddling the plane, lid area A | E · 2A (the sides give nothing) |

Cylinders and planes must strictly be infinite. In practice we use them for long cylinders and large plates, at points far from the edges.

> **SRK's tip:** Gauss's law is always true but not always useful. Without one of these three symmetries, you cannot take E out of the integral, and you must go back to Coulomb's law.

### Why must E be radial for a sphere?

Suppose E pointed "east" at the equator of a uniformly charged ball. But nothing in the problem picks out a north–south axis (nothing is spinning), so the same argument would make it point west, or north, or anywhere. The only direction a sphere singles out is **radial**.

[[sim:gaussapp]]

## 2. Example: a uniformly charged solid sphere (Griffiths Example 2.3, Problem 2.12)

A solid sphere of radius R carries total charge q spread uniformly.

**Outside (r > R).** Gaussian sphere of radius r: Q_enc = q, so

$$
|\mathbf{E}|\,4\pi r^2=\frac{q}{\epsilon_0}\quad\Rightarrow\quad\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{q}{r^2}\,\hat{\mathbf{r}}
$$

Exactly as if all the charge were at the centre.

**Inside (r < R).** Only the fraction (r/R)³ of the charge is enclosed:

$$
|\mathbf{E}|\,4\pi r^2=\frac{q}{\epsilon_0}\frac{r^3}{R^3}\quad\Rightarrow\quad\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{q}{R^3}\,r\,\hat{\mathbf{r}}
$$

E grows **linearly** from zero at the centre and is largest at the surface.

**Mechanics link.** The same result holds for gravity inside a uniform planet: g = GMr/R³. A tunnel dug straight through such a planet would make a dropped ball do simple harmonic motion, since its force is proportional to −r.

**A shell (Problem 2.11).** For a thin shell with charge on the surface only, Q_enc = 0 inside, so **E = 0 everywhere inside**, and outside it is again q/(4πε₀r²).

## 3. Example: a long cylinder with ρ = ks (Griffiths Example 2.4)

A long cylinder carries charge density ρ = ks, proportional to the distance s from the axis. Find E inside.

Gaussian surface: a coaxial cylinder of radius s and length l. The enclosed charge needs an integral, because ρ is not uniform:

$$
Q_{\text{enc}}=\int\rho\,d\tau=\int_0^{l}\!\!\int_0^{2\pi}\!\!\int_0^{s}(ks^{\prime})\,s^{\prime}\,ds^{\prime}\,d\phi\,dz=\frac{2}{3}\pi kl\,s^3
$$

By symmetry E points along ŝ. Only the curved side has flux: E · 2πsl. So

$$
|\mathbf{E}|\,2\pi sl=\frac{1}{\epsilon_0}\,\frac{2}{3}\pi kl s^3\quad\Rightarrow\quad\mathbf{E}=\frac{1}{3\epsilon_0}\,ks^2\,\hat{\mathbf{s}}
$$

The length l cancels, as it must.

**An infinite line charge (Problem 2.13).** The same surface around a line λ gives E · 2πsl = λl/ε₀, so E = λ/(2πε₀s), which agrees with Eq. 2.9 from Coulomb's law, with far less work.

## 4. Example: an infinite plane (Griffiths Example 2.5)

An infinite plane carries uniform surface charge σ. Use a pillbox of lid area A, with lids equal distances above and below the plane. Q_enc = σA. E points away from the plane on both sides, so each lid gives EA and the sides give nothing:

$$
2A|\mathbf{E}|=\frac{\sigma A}{\epsilon_0}\quad\Rightarrow\quad\mathbf{E}=\frac{\sigma}{2\epsilon_0}\,\hat{\mathbf{n}}
$$

where n̂ points away from the plane. Problem 2.6 got the same result from a long integral over a disk.

**Why doesn't it fall off with distance?** As you move away, each piece of the plane pulls more weakly, but **more of the plane comes into view**. For an infinite plane the two effects cancel exactly. So: a sphere's field falls as 1/r², a line's as 1/s, and a plane's does not fall at all.

## 5. Example: two parallel planes ±σ (Griffiths Example 2.6)

Two infinite planes carry +σ (left) and −σ (right). Each gives σ/2ε₀ on its own. The field of +σ points away from it; that of −σ points towards it. By superposition:

- **Between the planes** both fields point from + to −, so they add: E = σ/ε₀.
- **Outside** they point opposite ways and cancel: E = 0.

This is the idealised **parallel-plate capacitor**, which we meet again in section 2.5.4.

> **SRK's tip:** Symmetric pieces can be combined with superposition even when the whole arrangement is not symmetric: two planes, two cylinders, or a sphere next to a plane (see Problem 2.18, two overlapping spheres ±ρ, where the field in the overlap is uniform: E = ρd/(3ε₀), pointing from the positive centre towards the negative one).

## 6. Worked example with numbers

A ball of radius R = 10 cm holds q = 5 μC spread uniformly. Find E at r = 5 cm and at r = 20 cm.

$$
E(5\ \text{cm})=\frac{(8.99\times10^9)(5\times10^{-6})(0.05)}{(0.1)^3}=2.25\times10^{6}\ \text{N/C},\qquad
E(20\ \text{cm})=\frac{(8.99\times10^9)(5\times10^{-6})}{(0.2)^2}=1.12\times10^{6}\ \text{N/C}
$$

## 7. Summary

> **Summary:** With spherical, cylindrical or plane symmetry, choose a Gaussian sphere, coaxial cylinder or pillbox on which E is constant and perpendicular. Then E × area = Q_enc/ε₀. Results: a sphere acts like a point charge outside and E ∝ r inside (uniform ball); a line gives λ/(2πε₀s); a plane gives σ/2ε₀ at every distance; two planes ±σ give σ/ε₀ between and zero outside.
