---
title: "Self-Assembly of Nanoparticles Using Organic Molecules"
order: 14
unit: 15
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 6.3.1 (Fig. 6.3). This note explains the ideas in my own words.

## 1. Molecules with two ends

Nanoparticles do not stick well to a clean plate in an ordered way. So an **organic molecule** is used as glue. A good molecule has two parts at its ends (**functional groups**): one likes the substrate, the other likes the particle.

| Group | Likes |
|---|---|
| thiol, –SH | Au, Ag, Cu, CdS |
| carboxylic acid, –COOH (–COO⁻) | oxide surfaces such as Al₂O₃ on aluminium |
| amine, –NH₂ | Au, some oxides |
| silane, –Si(OR)₃ | glass, SiO₂ |

If the two ends are equal (both –SH) the molecule is a **dithiol**.

[[sim:nlink]]

## 2. Two ways to make a layer (Fig. 6.3)

### Way 1: linker on the substrate

1. Dip the plate in a solution of the linker. One end binds to the plate and the molecules stand side by side: a **self-assembled monolayer (SAM)**.
2. Dip it in the sol of nanoparticles. The particles bind to the free ends.
3. Wash. Only bound particles stay: **one layer**.

Repeat the steps and you build a second layer, a third, and so on.

Examples in the book:

- **CdS** on **aluminium**, with molecules which hold the oxide of Al by –COO⁻ and the particle by sulphur;
- CdS or gold on metals through **dithiols**;
- **Silver** on oxidised aluminium through 4-carboxythiophenol: –COOH holds the oxide, –SH holds the silver.

### Way 2: coated particles and a drying drop

Cover each particle completely with long molecules (**capping**), for example gold, silver or palladium with thiols. Put a drop on a flat plate and let it dry slowly. The particles come close, the coats touch, and the weak attraction between the metal cores pulls them into a **hexagonal layer**, if all particles have the same size.

> **SRK's tip:** In way 1 the **substrate** orders the particles, and they land at random places. In way 2 the **particles** order themselves, like oranges in a box. For good order the sizes must agree within about 5 to 7 %.

## 3. The spacing

The chain works as a spacer. A carbon chain with $n$ carbon atoms is about $0.127\,n$ nm long, plus the sulphur end. If the coats of neighbours mesh into each other, the distance between centres is about

$$
a\approx d+\ell
$$

with $d$ the core and $\ell$ the chain length. A hexagonal layer holds

$$
\frac{N}{A}=\frac{2}{\sqrt3\,a^2}
$$

particles on unit area. So we can **choose the distance between dots by choosing the molecule**. The distance decides how electrons tunnel from dot to dot.

The attraction between two equal balls of diameter $d$ with a small gap $s$ is

$$
U\approx-\frac{A_H\,d}{24\,s}
$$

where $A_H$ is the Hamaker constant. Short chains: strong attraction, particles clump for ever. Long chains: weak attraction, order is possible.

**Mechanics comparison.** Tennis balls in a tray pack in a hexagon. Cover each ball with long fur and they still pack, but the centres are farther apart. The fur is the organic coat.

## 4. Random landing

In way 1 a particle that lands stays where it is, and no other can land on it. Mathematics shows that such a random layer stops growing when **54.7 %** of the area is covered. A perfect hexagonal layer covers **90.7 %**.

## 5. Uses

Sensors, single-electron devices, light-emitting layers, magnetic memory, and model systems to study how dots act on each other.

## 6. Worked examples

### Example A: number of particles in a drop-cast layer

Gold cores of 5 nm with a chain of 10 carbon atoms: $\ell=1.5$ nm, $a=6.5$ nm.

$$
\frac NA=\frac{2}{1.732\times6.5^2}=0.0273\ \text{per nm}^2=2.7\times10^{12}\ \text{per cm}^2
$$

### Example B: linked layer

The same cores (5 nm) landing at random: $0.547/(\pi\times2.5^2)=0.0279$ per nm². The number is about the same, but without order.

### Example C: thiols on one particle

Each thiol takes 0.214 nm² of gold. A 5 nm ball has the area $\pi d^2=78.5$ nm². So it carries about **370 thiols**.

## 7. Summary

> **Summary:** Organic molecules with suitable end groups (–SH, –COOH, –NH₂) hold nanoparticles on a surface. A linker layer catches one layer of particles, which land at random (about 55 % coverage). Particles capped with thiols order themselves into a hexagon when a drop dries slowly. The chain length sets the distance between particles, $a\approx d+\ell$.
