---
title: "Sputter Deposition: DC and RF"
order: 5
unit: 11
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 3.4, 3.4.1 and 3.4.2 (Figs. 3.10 to 3.13, Box 3.3). This note explains the ideas in my own words.

## 1. Knocking atoms out

Heat is not the only way to free atoms. In **sputtering** fast ions, usually Ar⁺, hit a solid **target**. The ion gives its momentum to the atoms, they push each other like billiard balls, and some atoms near the surface are thrown out. They fly to the substrate and make a film or nanoparticles.

When an ion arrives, several things may happen (Fig. 3.10): it may bounce back, get buried, free electrons, or eject atoms. Only the last one is sputtering.

[[sim:nsputter]]

**Why argon?** It is inert, so it does not react with the film, and it is heavy enough to push metal atoms. It is also cheap.

## 2. The sputter yield

The **sputter yield** $Y$ is the average number of target atoms ejected by one ion. The book uses the theory of Sigmund. For ion energies $E_1$ below 1 keV (Eq. 3.2):

$$
Y=\frac{3\alpha}{4\pi^2}\;\frac{4M_1M_2}{(M_1+M_2)^2}\;\frac{E_1}{E_b}
$$

| Symbol | Meaning |
|---|---|
| $M_1,\ M_2$ | masses of the ion and the target atom |
| $E_1$ | energy of the ion |
| $E_b$ | energy that binds an atom to the surface |
| $\alpha$ | a number that depends on $M_2/M_1$, about 0.2 to 0.4 |

The middle factor is an old friend from mechanics. It is the **largest fraction of energy** that one ball can give to another in a head-on elastic collision. It is 1 when the masses are equal.

Above 1 keV the yield no longer grows in proportion to $E_1$. The ion goes deep and its energy is lost far below the surface (Eq. 3.3). At very high energy the yield falls.

> **SRK's tip:** Good sputtering needs **similar masses**, **enough energy** and **weakly bound atoms**. This is why gold and silver sputter quickly and carbon slowly.

## 3. DC sputtering

- The target is the **cathode**, at −100 to −3000 V. The substrate is on the anode.
- Argon at less than about 10 Pa fills the chamber.
- The few free electrons gain energy from the field and ionise argon atoms. More electrons are freed, and a **plasma** glows between the plates.
- Only about one atom in $10^4$ is ionised. The rest is neutral gas.
- Positive ions run to the cathode and sputter it.

The glow is not even. Near the cathode there is a dark space in which most of the voltage drops. The ions get their energy there.

> **A small slip in the book:** A table in Box 3.3 prints 1 torr as 0.0013 Pa. The correct value is **1 torr = 133 Pa**. (0.0013 is 1 torr in units of an atmosphere.)

**DC works only for conductors.** An insulating target collects positive charge and pushes away the next ions. To drive a useful steady current through an insulator one would need more than $10^6$ V.

## 4. RF sputtering

Change the sign of the voltage many times in a second. In one half-cycle ions hit the target. In the other half-cycle electrons come and remove the positive charge. So insulators such as SiO₂ and Al₂O₃ can be sputtered.

- The usual frequency is **13.56 MHz**, kept free for industry. The book gives the useful range as 5 to 30 MHz.
- Electrons are light and follow the field. Ions are heavy and hardly move in one cycle. In each cycle more electrons than ions reach the target, so it becomes **negative on average**. This is called **self-bias**, and it keeps pulling ions to the target.

| | DC | RF |
|---|---|---|
| Target | conductor only | conductor or insulator |
| Voltage | steady, 100–3000 V | 13.56 MHz, with self-bias |
| Pressure needed | higher | lower |
| Cost | low | higher (needs a matching circuit) |

**Mechanics comparison.** Break a rack of billiard balls with a fast cue ball. The cue ball goes forward, yet some balls come back towards you. Sputtered atoms come back in the same way, after several collisions inside the target.

## 5. Worked examples

### Example A: yield for argon on copper

$M_1=40$, $M_2=63.5$, $E_1=600$ eV, $E_b=3.5$ eV, $\alpha=0.27$. The mass factor is $4(40)(63.5)/(103.5)^2=0.948$.

$$
Y=\frac{3(0.27)}{4\pi^2}(0.948)\frac{600}{3.5}=3.3
$$

The measured value is about 2.3. The formula gives the right size, not the exact number.

### Example B: how fast is the target eaten?

With 1 mA on each cm² there are $6.2\times10^{15}$ ions per second. With $Y=2.3$ they remove $1.4\times10^{16}$ atoms. Copper has $8.5\times10^{22}$ atoms in 1 cm³, so the surface goes down by $1.7\times10^{-7}$ cm = **1.7 nm each second**.

### Example C: why megahertz?

A glass target 1 mm thick has a capacitance of $3.45\times10^{-8}$ F on each m². With 10 A/m² its surface charges at $10/3.45\times10^{-8}=2.9\times10^{8}$ V/s, and reaches 1000 V in **3.4 μs**. The voltage must turn round much sooner. At 13.56 MHz one cycle lasts only 0.074 μs.

## 6. Summary

> **Summary:** In sputtering fast Ar⁺ ions knock atoms out of a target by momentum transfer. The yield is $Y=(3\alpha/4\pi^2)\,[4M_1M_2/(M_1+M_2)^2]\,E_1/E_b$ below 1 keV. DC sputtering works for conductors. For insulators the charge must be removed in every cycle, so RF at 13.56 MHz is used, and the target gets a negative self-bias.
