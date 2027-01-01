---
title: "The Potentiometer: Principle and Comparison of EMFs"
order: 4
unit: 16
---

Syllabus: Module 4, Unit 16. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Why not a voltmeter?

An ordinary voltmeter draws a current I from the cell. The cell has an internal resistance r, so the voltmeter reads the terminal voltage

$$
V=E-Ir
$$

which is less than the emf E. A **potentiometer** draws no current from the cell at the moment of measurement. So it gives the true emf.

## 2. The principle

A long wire AB of uniform cross-section carries a steady current I from an accumulator. Let a be the area of cross-section and ρ_s the specific resistance of the wire. The resistance of a length l is ρ_s l/a, and the fall of potential along it is

$$
V=I\,\frac{\rho_s l}{a}
$$

If I, ρ_s and a are constant,

$$
\boxed{V=k\,l,\qquad k=\frac{I\rho_s}{a}}
$$

**When a steady current flows through a uniform wire, the fall of potential along any length of it is directly proportional to that length.** The constant k is the **potential gradient**, in V/m or V/cm.

**Mechanics comparison.** A road with a uniform slope falls by the same height for every metre. To find an unknown height, walk along the road until you are level with it, and read the distance. The potentiometer wire is such a slope of potential.

## 3. Balancing a cell

The positive terminal of the cell is joined to A, the same point to which the positive terminal of the accumulator is joined. The negative terminal goes through a galvanometer to a jockey J on the wire.

- If the fall of potential along AJ is **less** than E, a current flows one way through the galvanometer.
- If it is **more** than E, the current flows the other way.
- If it is **equal** to E, there is no current. This is the balance point.

At balance

$$
E=k\,l
$$

[[sim:potcmp]]

## 4. Comparison of two emfs

Balance the first cell at l₁ and then the second at l₂, with the **same** current in the wire. Then

$$
E_1=k\,l_1,\qquad E_2=k\,l_2
$$

$$
\boxed{\frac{E_1}{E_2}=\frac{l_1}{l_2}}
$$

If E₂ is a standard cell of known emf, E₁ is known too. This step is called **standardising** the potentiometer, because it also gives k = E₂/l₂.

> **SRK's tip:** If the galvanometer deflects to the same side at both ends of the wire, there is no balance point. Either the emf of the accumulator is too small, or a cell is joined the wrong way round.

## 5. Conditions and sensitivity

For the method to work:

- the emf of the accumulator must be greater than each emf to be measured,
- all positive terminals must be joined to the same end A,
- the wire must be uniform,
- the current in the wire must stay constant during the experiment.

A potentiometer is **sensitive** if a small difference of emf gives a large shift of the balance point. Since l = E/k,

$$
\Delta l=\frac{\Delta E}{k}
$$

So the potential gradient k should be **small**. Use a longer wire, or reduce the current with the rheostat. That is why the laboratory instrument has ten wires of 1 m in series.

## 6. Worked examples

### Example A: an emf from the gradient

A wire 10 m long has 2 V across it. A cell balances at 6.4 m:

$$
k=\frac{2}{10}=0.2\ \text{V/m},\qquad E=0.2\times6.4=1.28\ \text{V}
$$

### Example B: comparison

A Daniell cell (1.08 V) balances at 525 cm, and a Leclanché cell balances at 710 cm:

$$
E=1.08\times\frac{710}{525}=1.46\ \text{V}
$$

### Example C: choosing the resistance

A 10 m wire of 10 Ω is fed by a 2 V accumulator of no internal resistance. Which series resistance gives a gradient of 1 mV/cm? The wire must have 1 V across it, so the other 1 V falls in the series resistance, which must also be 10 Ω.

## 7. Summary

> **Summary:** In a uniform wire with a steady current V = kl. At balance no current is drawn from the cell, so E = kl is its true emf. Two cells: E₁/E₂ = l₁/l₂. A small potential gradient (long wire, small current) makes the instrument sensitive.
