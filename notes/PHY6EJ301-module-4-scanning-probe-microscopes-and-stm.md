---
title: "Scanning Probe Microscopes and the STM"
order: 6
unit: 19
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 7.4 and 7.4.1 (Figs. 7.10 to 7.12). This note explains the ideas in my own words.

## 1. A microscope without lenses

In 1982 Binnig and Rohrer did something new. They did not use any lens. They moved a very sharp **tip** over a surface, less than a nanometre above it, and recorded what the tip felt. This family is called **scanning probe microscopes (SPM)**.

| Member | The tip feels |
|---|---|
| **STM** scanning tunnelling microscope | tunnelling current |
| **AFM** atomic force microscope | force |
| **SNOM** scanning near-field optical microscope | light close to the surface |
| MFM | magnetic force |

All of them have these parts:

- a **sharp tip**, if possible with one atom at the end;
- **piezoelectric (PZT) crystals** that move the tip. They change their length by a fraction of a nanometre when a voltage is applied;
- a **raster scan** of 64, 512 or 1024 points in each line (Fig. 7.10);
- **feedback** and a computer;
- protection against **vibration**.

The wavelength plays no part, so the limit $\lambda/2NA$ does not hold.

## 2. Tunnelling current

Bring two metals very close, without contact, and apply a small voltage (Fig. 7.11). Electrons cannot climb over the barrier between them, but they can **tunnel** through it (Module 1). Electrons flow from filled levels of one metal to empty levels of the other. The current is

$$
I=C\,e^{-kd}
$$

with $d$ the gap. The **decay constant** $k$ depends on the height of the barrier, which is close to the work function $\phi$.

Inside the barrier the wave function falls as $e^{-\kappa d}$ with $\kappa=\sqrt{2m\phi}/\hbar$. The current follows $|\psi|^2$, so

$$
k=2\kappa=\frac{2\sqrt{2m\phi}}{\hbar}=10.25\,\sqrt{\phi\,(\text{eV})}\ \text{per nm}
$$

> **Note on the book:** Eq. 7.6 gives $k^2=8\pi^2m(V_b-E)/h^2$, which is $\kappa^2$, the decay of the wave function. For the current the factor 2 above must be added.

For $\phi=4.5$ eV, $k=21.7$ per nm. If the gap grows by 0.1 nm, the current falls about **9 times**. So nearly all the current goes through the last atom of the tip. This is why atoms can be seen.

Usual values: gap 0.5 to 1 nm, current some pA to nA.

> **SRK's tip:** One ångström more, one **tenth** of the current. This single sentence explains the STM.

## 3. Two modes (Fig. 7.12)

[[sim:nstmmode]]

| | Constant current | Constant height |
|---|---|---|
| Kept fixed | current, by feedback | height of the tip |
| Recorded | height $z(x,y)$ | current $I(x,y)$ |
| Speed | slow | fast |
| Surface | may be rough | must be flat, or the tip crashes |

The realistic instrument from Module 1 is here again:

[[sim:stmlab]]

## 4. What does the picture show?

Not the nuclei, but the **clouds of electrons** near the Fermi level. Change the sign of the voltage and electrons flow the other way:

- tip negative: electrons enter **empty** levels of the sample;
- sample negative: electrons leave **filled** levels of the sample.

So the STM also measures the density of states (**spectroscopy**).

**Condition:** the sample must **conduct**. It should be clean, and the best pictures need ultra-high vacuum.

**Mechanics comparison.** An old record player: a needle follows the groove, and its motion becomes music. In the STM the needle never touches. The current tells how far the surface is.

## 5. Worked examples

### Example A: change of current

$\phi=4.5$ eV, $k=10.25\sqrt{4.5}=21.7$ per nm. Gap from 0.60 to 0.70 nm:

$$
\frac{I_1}{I_2}=e^{21.7\times0.10}=8.8
$$

### Example B: how exactly is the height known?

Feedback keeps the current within 2 %. Then $\Delta d=0.02/21.7=0.0009$ nm, about **1 pm**, a hundredth of an atom.

### Example C: electrons in 1 nA

$10^{-9}/1.6\times10^{-19}=6.2\times10^{9}$ electrons each second. They cross one by one.

## 6. Summary

> **Summary:** Scanning probe microscopes move a sharp tip over a surface with piezo crystals, and need no lens. In the STM the tunnelling current $I=Ce^{-kd}$ changes about ten times per ångström, so single atoms can be seen. In constant current mode feedback moves the tip. In constant height mode the current is recorded. The sample must conduct. Binnig and Rohrer made it in 1982.
