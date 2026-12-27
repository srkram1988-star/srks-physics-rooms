---
title: "Fullerenes"
date: 2026-12-27
order: 4
unit: 8
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 11.2.1 and Box 11.1 (Fig. 11.1). This note explains the ideas in my own words.

## 1. Discovery and name

In 1985 H. W. Kroto, R. E. Smalley and R. F. Curl fired a laser at graphite in helium gas and studied the clusters with a mass spectrometer. They wanted to copy molecules found in space. Again and again the strongest signal came from a cluster of exactly **60 carbon atoms**.

What shape has 60 equal corners? They remembered the domes of the architect **Buckminster Fuller**, made of pentagons and hexagons, and named the molecule after him. They received the Nobel Prize in Chemistry in 1996. Later Krätschmer and Huffman found a simple way to make fullerenes in large amounts.

## 2. Structure of C₆₀

- 60 atoms, all on the surface of a nearly spherical cage.
- **12 pentagons and 20 hexagons**, the pattern of a football.
- No two pentagons touch. This keeps the strain small and makes C₆₀ the most stable fullerene.
- Diameter about **0.7 nm**, so it is a 0D material.
- Each atom has three neighbours (sp², slightly bent).

[[sim:fullerene]]

Other members of the family are C₇₀, C₇₆, C₇₈ and larger ones. Clusters with fewer than 60 atoms are seen in mass spectrometers, but they are not stable enough to collect.

## 3. Why always 12 pentagons?

This follows from **Euler's rule** for a closed cage with V corners, E edges and F faces:

$$
V-E+F=2\,
$$

Every atom has three bonds and every bond joins two atoms, so E = 3V/2. Let there be p pentagons and h hexagons. Counting edges round the faces, each edge is counted twice: 5p + 6h = 2E = 3V. Put F = p + h and eliminate:

$$
p=12,\qquad h=\frac{V}{2}-10
$$

> **SRK's tip:** Hexagons alone make a flat sheet and can never close. Every closed carbon cage needs **exactly 12 pentagons**. Only the number of hexagons changes: V/2 − 10.

**Mechanics comparison.** Try to cover a ball with flat hexagonal tiles: they will not bend round it. Remove one side from a tile, making it a pentagon, and the surface there is pulled into a cone. Twelve such points close the surface.

## 4. The crystal

C₆₀ molecules stack like balls into a **face centred cubic (FCC)** crystal with cube side 1.42 nm. It is a **molecular crystal**: strong bonds inside each ball, weak van der Waals forces between balls. So it is soft.

## 5. Uses

- Atoms or ions can be trapped inside the cage, and chemical groups can be attached outside. With its small size this makes C₆₀ a candidate for carrying drugs.
- It accepts electrons easily, so it is used in organic solar cells.
- Work on fullerenes led directly to the discovery of carbon nanotubes.

## 6. Worked examples

### Example A: C₇₀

h = 70/2 − 10 = **25 hexagons**, with 12 pentagons. Bonds: 3 × 70/2 = 105. Check: 70 − 105 + 37 = 2.

### Example B: density of the crystal

An FCC cell holds 4 molecules, that is 240 atoms:

$$
\rho=\frac{4\times720\times1.66\times10^{-24}\ \text{g}}{(1.42\times10^{-7}\ \text{cm})^3}=1.67\ \text{g/cm}^3
$$

The nearest molecules are a/√2 = 1.42/1.414 = **1.00 nm** apart, centre to centre. The cage is 0.71 nm wide, so a space of about 0.3 nm is left, close to the layer distance in graphite.

## 7. Summary

> **Summary:** Fullerenes are closed cages of carbon. C₆₀, found in 1985, has 12 pentagons and 20 hexagons, a diameter of 0.7 nm and no touching pentagons. Euler's rule gives p = 12 and h = V/2 − 10 for every fullerene. The molecules form a soft FCC crystal held by van der Waals forces.
