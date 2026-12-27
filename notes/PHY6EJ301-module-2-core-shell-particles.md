---
title: "Core–Shell Particles"
date: 2026-12-27
order: 9
unit: 9
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 11.7 to 11.7.3 (Fig. 11.32). This note explains the ideas in my own words.

## 1. What they are

A **core–shell particle** has a core of one material covered by a thin shell, nanometres thick, of another. The core may itself be a nanoparticle, or a larger ball some hundreds of nanometres wide. Fig. 11.32 of the book shows four kinds:

- shell particles **anchored** on the core by linking molecules;
- a **smooth coating** on the core;
- a very small particle **enclosed** in a dielectric ball;
- a **quantum bubble**: a hollow shell whose core has been removed.

Almost every pair is possible: metal, semiconductor, dielectric, dye or biomolecule.

[[sim:coreshell]]

**Mechanics comparison.** A steel pipe with a zinc coating has the strength of steel and the surface of zinc. A core–shell particle also joins the best of two materials. But here the shell can change the inside too, because the core is so small.

## 2. Why add a shell?

1. **Protection.** Silica shells stop particles from clumping. Silica is chemically inert and transparent.
2. **Brighter light.** Atoms on a bare surface have broken bonds that trap electrons and waste their energy as heat. Cover a CdSe dot with a material of **larger gap**: the electron and the hole are kept inside the core, away from the surface, and more of them give light.
3. **Tuning colour.** In a silica ball with a gold shell, the plasmon resonance moves from the visible to the infrared as the shell becomes thinner compared with the core.
4. **Two jobs in one.** An iron oxide core with a silica shell containing dye is both magnetic and luminous.
5. **Lower cost.** An expensive metal is used only as a thin skin on a cheap core.

> **SRK's tip:** The property depends on the **ratio of core to shell**, not only on the overall size. For more light from a dot, the shell must have the **larger** band gap.

## 3. How much is shell?

For core radius r and shell thickness t the shell takes the fraction

$$
f=1-\left(\frac{r}{r+t}\right)^3
$$

of the volume. A thin shell can still be a large share: with t = r/5 it is already 42 %.

## 4. How they are made

**Silica cores: the Stöber method.** TEOS, Si(OC₂H₅)₄, reacts with water in alcohol, with ammonia as catalyst (hydrolysis, then condensation). The result is silica balls of nearly equal size, from 50 nm to 1 μm, set by the amounts used.

**Adding the shell:**

- **Anchoring:** a two-ended molecule such as APS is fixed to the silica at one end, and its amine group at the other end holds the metal particles.
- **Growth on the core:** the shell material is made in the presence of the cores, which act as nuclei.
- **Layer by layer:** oppositely charged layers are added in turn.
- **Hollow particles:** the core is burnt out (calcination) or dissolved, for example silica in HF. The book describes SnO₂ bubbles made in this way.

**Choosing the pair:** the core must survive the coating process, the two materials must not mix, and their surface energies must be similar, so that the shell grows **on** the core and not as separate particles.

## 5. Worked examples

### Example A: gold saved

A silica ball of radius 50 nm has a 5 nm gold shell. Gold fills 1 − (50/55)³ = **24.9 %** of the volume. Compared with a solid gold ball of the same size, 75 % of the gold is saved.

### Example B: how many layers?

A CdSe dot of radius 2.0 nm gets a ZnS shell of two layers, each 0.31 nm thick. The radius becomes 2.62 nm. The shell is 1 − (2.0/2.62)³ = **56 %** of the volume, with only two layers.

### Example C: a hollow particle

Outer radius 60 nm, wall 10 nm. Empty share: (50/60)³ = 58 %. The average density is 42 % of the solid's. For silica (2.0 g/cm³) this is **0.84 g/cm³**, less than water.

## 6. Summary

> **Summary:** A core–shell particle is a core covered by a shell a few nanometres thick. The shell protects, brightens (if its gap is larger), tunes the plasmon colour, adds a second function and saves costly material. Silica cores are made by the Stöber method. Removing the core gives a hollow "quantum bubble". The shell fraction is 1 − (r/(r + t))³.
