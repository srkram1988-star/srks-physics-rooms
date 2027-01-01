---
title: "High-Energy Ball Milling"
order: 1
unit: 10
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 3.1, 3.2 and 3.2.1 (Box 3.1, Figs. 3.1 and 3.2). This note explains the ideas in my own words.

## 1. Two roads to a nanoparticle

There are two ways to reach the nanometre size.

- **Top-down:** start with a large piece and break it. Ball milling is the best example.
- **Bottom-up:** start with atoms or molecules and let them join. Evaporation, sol–gel and self-assembly work this way.

Box 3.1 of the book sorts the methods in another way, by the kind of science used:

| Group | Examples in this module |
|---|---|
| **Physical, mechanical** | ball milling |
| **Physical, from vapour** | evaporation, laser ablation, sputtering, CVD, MBE |
| **Chemical** | sol–gel, hydrothermal, sonochemical, microwave |
| **Biological** | use of plants, bacteria or DNA |
| **Hybrid** | two of these together |

## 2. How the ball mill works

A strong closed **jar** is filled partly with hard **balls** and the coarse powder. The jar turns about its own axis, and in the planetary mill it also travels round a central axis, as the Earth turns while it goes round the Sun. The balls are thrown to the wall, rise with it, fall off and crash into the powder. Every crash breaks grains or welds them, and after many crashes the grains are only some nanometres wide.

[[sim:nmill]]

**What to see.** At low speed the balls only roll at the bottom and very little power reaches the powder. At higher speed they fly across the jar. Fill the jar more than half and the balls have no room to fly, so the power falls.

## 3. Conditions the book gives

| Quantity | Usual value | Why |
|---|---|---|
| Starting powder | grains below about 50 μm | coarse grains take too long |
| Balls | hardened steel or tungsten carbide | they must be harder than the powder |
| Balls : powder (by mass) | 2 : 1 | enough hits for each grain |
| Filling | less than half the jar | the balls need space to move |
| Speed | a few hundred turns per minute | the power rises very quickly with speed |
| Temperature | may rise by 100 to 1100 °C | most of the energy becomes heat |
| Result | a few nm to some tens of nm | |

Milling can be done in air, in an inert gas, or cooled by liquid nitrogen (**cryo-milling**). Cooling is used because heat lets the small grains grow again.

Co, Cr, W, Ni–Ti, Al–Fe and Ag–Fe have been made in this way. A few milligrams to several kilograms can be made in minutes to hours.

> **SRK's tip:** Big balls give **smaller grains** but also **more defects**. They hit harder. A mill always asks you to choose between size and quality.

## 4. Physics of one impact

A ball of mass $m$ and speed $v$ brings the energy

$$
E=\tfrac12\,m\,v^2
$$

For balls carried by the same motion, $v$ is proportional to the speed of rotation $\omega$, and the number of hits in one second is also proportional to $\omega$. So the power given to the powder is

$$
P\propto \omega\times\omega^2=\omega^3
$$

Turn the mill twice as fast and the powder receives about **eight times** the power. The panel shows this.

The acceleration at the edge of the turning disc is

$$
a=\omega^2R
$$

**Mechanics comparison.** A washing machine in its drying cycle presses the clothes to the wall with $\omega^2R$. A planetary mill does the same with steel balls, but the jar also turns the other way, so the balls break loose and fly.

## 5. Good and bad sides

| Good | Bad |
|---|---|
| simple and cheap | wear of the jar and the balls enters the powder |
| large amounts | wide range of sizes and irregular shapes |
| works for metals, alloys and ceramics | many defects and strain |

## 6. Worked examples

### Example A: how many balls?

100 g of powder is to be milled with a 2 : 1 ratio. The balls are steel, 10 mm wide (density 7.8 g/cm³).

$$
m=\tfrac{\pi}{6}(1.0)^3\times7.8=4.08\ \text{g},\qquad N=\frac{200}{4.08}\approx 49\ \text{balls}
$$

### Example B: energy of a hit

At 3 m/s each ball carries $\tfrac12(4.08\times10^{-3})(3)^2=0.018$ J. This looks small. But it falls on a spot less than a millimetre wide, in some microseconds, so the local pressure is enormous.

### Example C: acceleration

A disc of radius 0.15 m turns at 300 rpm, $\omega=31.4$ rad/s. So $a=31.4^2\times0.15=148\ \text{m/s}^2$, about **15 g**.

### Example D: what 10 nm means

A 50 μm grain is broken into 10 nm grains. The width falls 5000 times, so one grain gives $5000^3=1.25\times10^{11}$ grains, and the total surface grows **5000 times**.

## 7. Summary

> **Summary:** Ball milling is a top-down method. Hard balls in a turning jar break a coarse powder (below 50 μm) into grains of a few to some tens of nanometres. Use balls and powder 2 : 1, fill less than half the jar, and cool it. The power rises as the cube of the speed. The method is cheap and gives large amounts, but it brings defects and dirt from the balls.
