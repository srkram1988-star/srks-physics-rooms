---
title: "Evaporation in Vacuum"
order: 2
unit: 11
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 3.3 (Eq. 3.1, Fig. 3.5). This note explains the ideas in my own words.

## 1. The idea

Heat a solid in vacuum until its atoms leave the surface. Let them travel in straight lines and land on a cool plate, the **substrate**. A few atoms make islands. More atoms make a thin film. If a little gas is present the atoms meet in the gas and make nanoparticles (next note).

Three steps, one after another:

1. **Evaporation** at the hot source.
2. **Transport** through the vacuum.
3. **Condensation** on the cold substrate.

[[sim:nevap]]

## 2. How fast do atoms leave?

Think of a solid in a closed box with its own vapour. Atoms leave the surface and atoms return. At equilibrium the two numbers are equal, and the vapour has the **equilibrium vapour pressure** $p^*$.

From the kinetic theory of gases, the number of atoms of mass $m$ that hit unit area in one second at pressure $p$ is

$$
\Phi=\frac{p}{\sqrt{2\pi mkT}}
$$

At equilibrium the same number must leave. The number that leaves depends only on the hot surface. So when the pressure of the vapour over the surface is $p$ and not $p^*$, the net number of atoms that leave an area $A$ in one second is

$$
\frac{dN}{dt}=\frac{A\,\alpha\,(p^*-p)}{\sqrt{2\pi mkT}}
$$

This is the **Hertz–Knudsen equation**, Eq. 3.1 of the book. The number $\alpha$, between 0 and 1, is the **evaporation coefficient**. It is 1 for a clean metal surface. In a good vacuum $p\approx0$ and the rate is the greatest possible.

The pressure $p^*$ rises very steeply with temperature:

$$
p^*\propto e^{-L/kT}
$$

with $L$ the energy needed to free one atom. This is why the temperature control is the speed control.

> **SRK's tip:** The factor $\sqrt T$ in the Hertz–Knudsen equation hardly matters. All the strong dependence on temperature hides inside $p^*$.

## 3. Why vacuum?

Two reasons:

- **Straight paths.** The mean free path of the gas molecules must be larger than the distance from source to substrate:

$$
\lambda=\frac{kT}{\sqrt2\,\pi d^2p}
$$

- **Clean film.** Hot metal burns in air, and gas would be buried in the film.

The book says that a vapour pressure of about $10^{-1}$ Pa of the metal is needed to get a useful rate.

## 4. How to heat

| Method | How | Remark |
|---|---|---|
| **Resistance heating** | the metal lies in a hot W, Ta or Mo filament, canoe or basket (Fig. 3.5) | simple; the holder may join the metal or melt |
| **Electron beam** | a beam of electrons hits only the middle of the metal | the rest stays cold, so the crucible does not dirty the film |
| **Laser** | pulses of light | see the note on ablation |

Some solids (Ti, Mo, Fe, Si) give enough vapour **before they melt**: they **sublime**. Others (Au, Ag) must be melted first.

**Alloys are difficult.** The part with the higher vapour pressure leaves first, so the film does not have the composition of the source.

**Mechanics comparison.** The atoms are like stones thrown inside an empty hall: each goes straight to the wall. Put a crowd in the hall (gas) and no stone gets far. The mean free path tells how crowded the hall is.

## 5. Worked examples

### Example A: gold

Gold at 1646 K has $p^*=1$ Pa. The mass of an atom is $m=197\times1.66\times10^{-27}=3.27\times10^{-25}$ kg.

$$
\Phi=\frac{1}{\sqrt{2\pi(3.27\times10^{-25})(1.38\times10^{-23})(1646)}}=4.6\times10^{21}\ \text{atoms per m}^2\text{ per s}
$$

Multiply by $m$: 1.5 × 10⁻³ kg/m²s, or **0.15 mg from each cm² in one second**.

### Example B: growth of the film

A source of 1 cm² lies 20 cm below the substrate. For a small flat source the mass received by unit area straight above is $\dot m/\pi h^2$. The film grows at

$$
\frac{\dot m}{\pi h^2\rho}=\frac{0.15\times10^{-6}}{\pi(0.20)^2(19300)}=6.2\times10^{-11}\ \text{m/s}=0.06\ \text{nm/s}
$$

About four seconds for one layer of atoms.

### Example C: how good a vacuum?

For air at 0.1 Pa and 300 K with $d=0.37$ nm, $\lambda=6.8$ cm. That is less than 20 cm. So the chamber needs $10^{-2}$ Pa or better.

## 6. Summary

> **Summary:** In vacuum evaporation a heated solid sends atoms in straight lines to a cool substrate. The rate is given by the Hertz–Knudsen equation, $dN/dt=A\alpha(p^*-p)/\sqrt{2\pi mkT}$. The vacuum must be good enough for the mean free path to be longer than the distance to the substrate. Ti, Mo, Fe and Si sublime, Au and Ag must melt. Electron-beam heating keeps the crucible cold and the film clean.
