---
title: "Physical Vapour Deposition with Consolidation"
order: 3
unit: 11
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 3.3.1 (Fig. 3.6). This note explains the ideas in my own words.

## 1. From vapour to powder to pellet

In the last note we wanted atoms to reach the substrate one by one. Now we want them to **meet on the way** and make particles. So we do two new things:

- put a little **inert gas** (He, Ne or Ar) in the chamber;
- hang a **cold finger** above the source, a metal tube filled with liquid nitrogen.

Hot metal atoms lose their energy by hitting the cold gas atoms. They slow down, the vapour becomes supersaturated, and atoms join into **clusters**. The warm gas rises and carries the clusters to the cold finger, where they collect as a fine powder.

[[sim:npvd]]

## 2. The parts of the instrument

| Part | Work |
|---|---|
| Hot source (W, Ta or Mo) | evaporates the metal |
| Inert gas | cools the atoms so that clusters form |
| Reactive gas (O₂, N₂, H₂), if wanted | makes an oxide, nitride or hydride |
| Cold finger (77 K) | collects the particles |
| Scraper | scrapes the powder off the finger |
| Funnel, piston and anvil | press the powder into a pellet |

All of this is done **without opening the chamber**, so the particles never touch air and their surfaces stay clean.

## 3. What controls the size?

Three things decide how many atoms an average cluster collects before it reaches the cold finger:

1. **Gas pressure.** More gas means more collisions and slower flight, so **larger** particles.
2. **Kind of gas.** A heavy gas cools and holds the vapour better. Helium gives the smallest particles, argon larger ones.
3. **Rate of evaporation.** More vapour means larger particles.

Near the source the clusters are less than about 5 nm wide. Farther away they have collided and grown, so the distance to the finger also matters.

> **SRK's tip:** For **small** particles use **low pressure, light gas, slow evaporation and a short path**. Each of these gives the atoms fewer chances to meet.

## 4. Consolidation

The powder is pressed at some MPa to some GPa between the **piston** and the **anvil**. The pellet has **70 to 90 %** of the density of the bulk metal. The rest is pores.

Consolidation is needed because a loose powder of a reactive metal burns or oxidises in air, and because most measurements (hardness, resistance) need a solid piece.

## 5. Example from the book: TiO₂

Titanium vapour is allowed to react with hydrogen, and TiH₂ particles about 12 nm wide are formed when the pressure of hydrogen is above 500 kPa. Letting oxygen in changes them to TiO₂ in the **rutile** form.

**Mechanics comparison.** Steam from a kettle is invisible at the mouth and turns to a white cloud some centimetres away. The steam has met cold air and its molecules have joined into droplets. The metal vapour does the same, and the cloud is made of metal particles.

## 6. Worked examples

### Example A: how crowded is the gas?

Helium at 500 Pa and 300 K, with atoms of effective diameter 0.26 nm:

$$
\lambda=\frac{kT}{\sqrt2\,\pi d^2p}=\frac{4.14\times10^{-21}}{\sqrt2\,\pi(0.26\times10^{-9})^2(500)}=2.8\times10^{-5}\ \text{m}=28\ \mu\text{m}
$$

On a path of 5 cm an atom meets the gas more than a thousand times. It is cooled long before it reaches the finger.

### Example B: density of the pellet

A copper pellet has a diameter of 10 mm, a thickness of 0.85 mm and a mass of 0.50 g. Its volume is 0.0668 cm³.

$$
\rho=\frac{0.50}{0.0668}=7.5\ \text{g/cm}^3,\qquad \frac{7.5}{8.96}=84\ \%
$$

So 16 % of the pellet is empty space.

### Example C: force of the press

To press a 10 mm pellet with 1 GPa:

$$
F=pA=10^9\times\pi(5\times10^{-3})^2=7.9\times10^4\ \text{N}
$$

This is the weight of about 8 tonnes.

## 7. Summary

> **Summary:** A metal is evaporated in a little inert gas. Collisions cool the vapour and clusters form. They collect on a cold finger at 77 K, are scraped off and pressed into a pellet without touching air. Lower pressure, lighter gas and slower evaporation give smaller particles. The pellet reaches 70 to 90 % of the bulk density. With a reactive gas one gets oxides, nitrides or hydrides.
