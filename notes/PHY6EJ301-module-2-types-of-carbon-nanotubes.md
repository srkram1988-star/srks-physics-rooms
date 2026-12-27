---
title: "Types of Carbon Nanotubes"
date: 2026-12-27
order: 6
unit: 8
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 11.2.3 (Figs. 11.6 to 11.8, Table 11.1). This note explains the ideas in my own words.

## 1. Three types

| Type | (a, b) | θ | Edge pattern (cross-section) | Mirror image |
|---|---|---|---|---|
| **Zigzag** | (a, 0) | 0° | trans | same: achiral |
| **Armchair** | (a, a) | 30° | cis | same: achiral |
| **Helical** | (a, b), b ≠ 0, b ≠ a | between 0° and 30° | mixture of trans and cis | different: **chiral** |

The names zigzag and armchair come from the line of bonds you see when the tube is cut across. In a zigzag tube it goes up and down like a saw. In an armchair tube it looks like a row of armchairs.

[[sim:cnttypes]]

> **SRK's tip:** Look only at the numbers. A **zero** means zigzag. Two **equal** numbers mean armchair. Anything else is helical.

**Mechanics comparison.** Your left and right hands are mirror images, yet you cannot place one exactly over the other. That is what *chiral* means. A left-handed screw and a right-handed screw differ in the same way, and so do the two mirror forms of a helical tube. A plain ring looks the same in a mirror: achiral.

## 2. Metal or semiconductor?

This part is not in the listed section, but it is the most asked fact about nanotubes. The same carbon sheet gives a metal or a semiconductor, depending only on how it is rolled:

- If **a − b is a multiple of 3**, the tube is metallic. (Unless a = b, the bending opens a very tiny gap.)
- Otherwise it is a **semiconductor**, with gap

$$
E_g\approx\frac{2\gamma d}{D}\approx\frac{0.8\ \text{eV}}{D\ \text{in nm}}
$$

Here γ ≈ 2.8 eV measures how easily an electron hops between neighbouring atoms. A thinner tube has a larger gap, which is again a confinement effect: the electron wave must fit round the circumference.

So **every armchair tube is metallic**. A zigzag tube (a, 0) is metallic only when a is a multiple of 3. If all (a, b) are equally likely, about **one third** of the tubes are metallic and two thirds are semiconducting.

## 3. Multi-wall tubes and other shapes

In a multi-wall tube each wall has its own (a, b), and the walls are turned at random with respect to each other. Tubes also appear as ropes, springs, bamboo-like and conical shapes, depending on how they are made.

## 4. Uses

- Semiconducting tubes: transistors a few nanometres wide, gas sensors.
- Metallic tubes: fine wires that carry very large current densities.
- Sharp ends: emitters of electrons in a field, and tips for scanning microscopes.
- Tubes in plastic or metal: strong and light composites.

## 5. Worked examples

### Example A: classify

| Tube | Type | a − b | Conduction |
|---|---|---|---|
| (9, 0) | zigzag | 9 | metallic (tiny gap) |
| (10, 0) | zigzag | 10 | semiconductor |
| (7, 7) | armchair | 0 | metallic |
| (8, 4) | helical | 4 | semiconductor |

### Example B: gap of (10, 0)

D = 0.0783 × 10 = 0.783 nm, so E_g ≈ 0.8/0.783 = **1.02 eV**. A photon of this energy has λ = 1240/1.02 ≈ 1200 nm, in the near infrared.

### Example C: which zigzag tube is nearest to 1.0 nm?

a = 1.0/0.0783 = 12.8, so take **(13, 0)**, D = 1.02 nm. Since 13 is not a multiple of 3 it is a semiconductor.

## 6. Summary

> **Summary:** Zigzag (a, 0) has θ = 0°, armchair (a, a) has θ = 30°, and helical (a, b) lies between and is chiral. A tube is metallic if a − b is a multiple of 3, and otherwise a semiconductor with a gap of about 0.8 eV/D(nm). All armchair tubes are metallic.
