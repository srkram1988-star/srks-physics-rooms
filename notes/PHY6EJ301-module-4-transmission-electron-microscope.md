---
title: "Transmission Electron Microscope (TEM)"
order: 5
unit: 18
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.3.2 (Figs. 7.8 and 7.9, Boxes 7.3 and 7.4). This note explains the ideas in my own words.

## 1. The idea

A TEM is built like a light microscope, with electrons in place of light and coils in place of glass. Electrons of more than 50 keV, often 100 to 300 keV, go **through** a very thin sample. Lenses make a large image on a fluorescent screen or a camera. Ernst Ruska built the first one with Knoll, passed the resolution of light in 1933, and received the Nobel Prize in 1986 (Box 7.3).

[[sim:ntem]]

**What to see.** Change from image to diffraction pattern. One crystal gives spots, many crystals give rings, amorphous particles give a halo.

## 2. The instrument (Fig. 7.8)

From top to bottom:

1. **Electron source**
2. **Condenser lens:** an even beam on the sample
3. **Sample,** at most about 300 nm thick and better below 100 nm
4. **Objective lens:** the most important one. It makes the first image
5. **Diffraction (intermediate) lens**
6. **Projector lens**
7. **Screen or camera**

The vacuum is $10^{-3}$ to $10^{-4}$ Pa or better.

How does a coil focus electrons? The magnetic field acts with $\mathbf F=-e\,\mathbf v\times\mathbf B$. It turns electrons which are off the axis and brings them back to the axis. The focal length changes with the current in the coil, so one microscope can change its lenses by turning a knob.

## 3. Image or diffraction pattern

The objective forms two things: the **diffraction pattern** in its back focal plane, and the **image** a little farther down. The next lens is set to look at one or the other.

**Image (real space):**

- thick places and heavy atoms scatter more and look **dark**;
- crystals at a Bragg angle look dark too;
- at high resolution (**HRTEM**) the rows of atoms are seen as lines.

**Diffraction (reciprocal space):** for planes a distance $d$ apart the spot or ring is at the distance $R$ from the centre. The angles are so small that $\sin\theta\approx\theta$. With $2d\theta=\lambda$ and $R=L\,(2\theta)$,

$$
R\,d=L\,\lambda
$$

$L$ is the **camera length**, and $L\lambda$ is called the camera constant.

| Sample | Pattern |
|---|---|
| one crystal | regular spots |
| many small crystals | rings |
| amorphous | broad halo (as SiO₂ in Fig. 7.9) |

> **SRK's tip:** In $Rd=L\lambda$ a **large** distance between planes gives a **small** ring. Ratios of the rings name the crystal: for fcc $R^2$ goes as 3 : 4 : 8 : 11.

## 4. Resolution

The wavelength at 100 kV is 0.0037 nm. But the best ordinary TEM resolves about 0.1 to 0.2 nm, because magnetic lenses have **spherical aberration**: rays far from the axis are bent too much. The book gives better than 0.5 nm.

## 5. Preparing the sample (Box 7.4)

- **Powders:** put a drop of the liquid with particles on a copper **grid** with a carbon film about 5 nm thick, and let it dry.
- **Metals:** thin them by a jet of chemical.
- **Hard solids:** thin them by a beam of ions (**ion milling**).
- **Soft and biological matter:** cut slices with an **ultramicrotome**.

| | SEM | TEM |
|---|---|---|
| Electrons | come back from the surface | go through |
| Energy | 1–30 keV | 50–300 keV |
| Sample | any thickness | below 300 nm |
| Shows | surface | inside, atoms, crystal structure |
| Resolution | a few nm | about 0.2 nm |

**Mechanics comparison.** SEM is like feeling a stone with the fingers. TEM is like holding a leaf against the sun: light comes through, and you see the veins inside. But the leaf must be thin.

## 6. Worked examples

### Example A: find the plane

At 100 kV ($\lambda=0.0037$ nm) and $L=800$ mm a ring has $R=12.6$ mm.

$$
d=\frac{L\lambda}{R}=\frac{800\times0.0037}{12.6}=0.235\ \text{nm}
$$

This is the (111) distance of gold (0.2355 nm).

### Example B: where is the next ring?

Gold (200) has $d=0.204$ nm: $R=2.96/0.204=$ **14.5 mm**.

### Example C: atoms in a particle

Gold has 59 atoms in 1 nm³. A 5 nm ball has the volume 65.4 nm³ and about **3900 atoms**. An image along a row shows about 5/0.204 ≈ 25 planes.

## 7. Summary

> **Summary:** In a TEM electrons of more than 50 keV pass through a sample thinner than 300 nm. Magnetic lenses give either an image (down to rows of atoms) or a diffraction pattern with $Rd=L\lambda$. Spots mean one crystal, rings many crystals, a halo no long order. Lens errors, not the wavelength, limit the resolution to about 0.1 to 0.5 nm. Samples must be thinned or put on a carbon-coated grid.
