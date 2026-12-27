---
title: "Magnetic Fields"
date: 2026-12-27
order: 1
unit: 10
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.1.1 (Figs. 5.1 – 5.4). This note explains the ideas in my own words.

## 1. From charges at rest to charges in motion

The basic problem of electrodynamics is always the same: given some **source** charges, find the force on a **test** charge Q. In electrostatics the sources were at rest. Now we let them **move**.

## 2. A puzzling experiment

Hang two wires a few centimetres apart and pass a current up one and down the other. The wires **jump apart**. Send the current up both wires and they **attract**.

Is this electric repulsion of charged wires? No. A test charge held near the wires feels no force, because each wire is **neutral**: in every piece of it there are as many fixed positive ions as moving electrons. Something new is acting between currents. This is the **magnetic force**.

> **SRK's tip:** Parallel currents (same direction) **attract**; antiparallel currents (opposite directions) **repel**. This is the reverse of the rule for charges, where likes repel.

## 3. A moving charge makes a magnetic field

A charge at rest produces only an electric field **E**. A **moving** charge produces, in addition, a **magnetic field B**. A compass needle points along **B**.

Hold a small compass near a wire carrying current and you find something strange: the needle points neither towards the wire nor away from it, but **round** it. The field lines of **B** are circles around the wire.

**Right-hand rule.** Grab the wire with your right hand, thumb along the current: your fingers curl in the direction of **B**.

[[sim:wirepair]]

## 4. Why a cross product will be needed

Look at the second wire in the pair. The field of wire 1 at wire 2 points into the page, the current in wire 2 points up, and yet the force on wire 2 is **sideways**, towards wire 1. The force is perpendicular to **both** the field and the current. That combination of directions is exactly what a **cross product** gives, and it leads to the Lorentz force law of section 5.1.2.

### Physical meaning

- The electric field of a charge points **away** from it (a source); the magnetic field of a current **circles** it.
- Magnetic forces exist between currents even when the wires are electrically neutral, so the electric force does not hide them.

**Mechanics comparison.** Think of water swirling round a plughole: the flow goes round the hole, not into it. Field lines of **B** round a wire are like that swirl, while the lines of **E** from a charge are like water spraying out of a hose nozzle in every direction.

## 5. Worked example: how strong is the field of a wire?

(Using a result from section 5.2.2.) A long wire carries 10 A. At 5 cm,

$$
B=\frac{\mu_0I}{2\pi s}=\frac{(4\pi\times10^{-7})(10)}{2\pi(0.05)}=4\times10^{-5}\ \text{T}=40\ \mu\text{T}
$$

about the size of the earth's field (≈ 50 μT). That is why a compass near a wire carrying a few amperes turns noticeably.

## 6. Summary

> **Summary:** Moving charges (currents) produce a magnetic field B in addition to E. The field of a straight current circles round it (right-hand rule). Parallel currents attract and antiparallel currents repel, even though the wires are neutral, so this is a new, magnetic force.
