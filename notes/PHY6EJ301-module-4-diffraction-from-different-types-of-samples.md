---
title: "Diffraction from Different Types of Samples"
order: 9
unit: 20
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.5.4 (Fig. 7.24). This note explains the ideas in my own words.

## 1. Order makes peaks

Bragg's law was derived for very many regular planes. Real samples may have few planes, or none. The pattern then changes, and we can read the **order** of the atoms from it.

[[sim:nxrdkind]]

Go through the list from gas to crystal and watch the peaks grow out of the smooth curve.

## 2. The five kinds (Fig. 7.24)

| Sample | Order of the atoms | Pattern |
|---|---|---|
| **Monatomic gas** (He, Ar, Kr) | none | strong forward, falls smoothly, **no peaks** |
| **Liquid, amorphous solid** | only between neighbours (**short range**) | one or two **broad humps** |
| **Single crystal** | long range, one direction | **sharp spots** |
| **Polycrystal** | long range inside each grain, all directions | **sharp rings** |
| **Nanocrystals** | long range but only a few planes | **broad rings** |

### Gas

The atoms are far apart and at random. Their waves have no fixed phase, so the intensities simply add. What remains is the scattering of one atom, which is strongest in the forward direction.

### Liquid and amorphous solid

Atoms touch their neighbours, so the nearest distance is nearly the same everywhere. This one distance gives a broad hump. Farther away there is no order, so there are no more sharp peaks.

### Single crystal

With one wavelength and one position only a few sets of planes obey Bragg's law. Each gives a spot. Turn the crystal and other spots appear. The width of an ideal peak comes only from the instrument.

### Polycrystal or powder

Many small crystals lie in all directions. For every set of planes some crystals have the right angle θ. All their reflected beams make the same angle 2θ with the beam, so they lie on a **cone**. The cone cuts the screen in a **ring**. The grains have different sizes, and the width of the peak gives their average.

### Nanocrystals

Few planes mean that the cancelling beside the peak is not complete. The peak becomes **broad**. In the next note we turn this width into a size.

> **SRK's tip:** Say it in one line: **spots = one crystal, rings = many crystals, broad = small, halo = no order**. It is true for X-rays and for electrons in the TEM.

## 3. How to add the waves: Debye's formula

(This goes a little beyond the book and is used by the panel.) For atoms of one kind, all directions averaged,

$$
I(q)\propto N+2\sum_{i<j}\frac{\sin(q\,r_{ij})}{q\,r_{ij}},\qquad q=\frac{4\pi\sin\theta}{\lambda}
$$

Only the **distances** $r_{ij}$ between pairs of atoms matter. In a crystal the same distances come back many times and make peaks. In a gas there is no fixed distance and only the first term is left.

**Mechanics comparison.** Soldiers marching in step make a clear beat that is heard far away. A crowd walking makes only a steady noise. A small group marching in step makes a beat that is less clear. Gas, crystal and nanocrystal are the crowd, the army and the small group.

## 4. Naming a cubic crystal from its rings

From Bragg's law and $d=a/\sqrt{h^2+k^2+l^2}$,

$$
\sin^2\theta=\frac{\lambda^2}{4a^2}\,(h^2+k^2+l^2)
$$

So the values of $\sin^2\theta$ are in the ratio of whole numbers:

| Lattice | $h^2+k^2+l^2$ |
|---|---|
| simple cubic | 1, 2, 3, 4, 5, 6, 8 … |
| bcc | 2, 4, 6, 8, 10 … |
| fcc | 3, 4, 8, 11, 12 … |

## 5. Worked examples

### Example A: which lattice?

Peaks at $2\theta=43.4^\circ,\ 50.6^\circ,\ 74.3^\circ$.

$$
\sin^2\theta=0.137,\ 0.183,\ 0.365\ \Rightarrow\ 1:1.34:2.67=3:4:8
$$

The crystal is **fcc**. With Cu Kα, $a=\lambda\sqrt3/2\sin21.7^\circ=0.361$ nm: copper.

### Example B: distance from a hump

An amorphous metal has its hump at $2\theta=40^\circ$ with λ = 0.154 nm. For a random packing the nearest distance is about

$$
r\approx\frac{1.23\,\lambda}{2\sin\theta}=\frac{1.23\times0.154}{2\sin20^\circ}=0.28\ \text{nm}
$$

### Example C: radius of a ring

A flat screen stands 10 cm behind the powder. The ring of $2\theta=43.4^\circ$ has the radius $10\tan43.4^\circ=$ **9.5 cm**.

## 6. Summary

> **Summary:** The pattern shows the order of the atoms. A monatomic gas gives no peaks. Liquids and amorphous solids have short-range order and give one or two broad humps. A single crystal gives sharp spots, a polycrystal sharp rings, and nanocrystals broad rings because they have few planes. The ratio of the $\sin^2\theta$ values names a cubic lattice.
