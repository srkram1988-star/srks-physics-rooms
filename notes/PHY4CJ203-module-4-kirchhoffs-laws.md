---
title: "Kirchhoff's Laws"
order: 1
unit: 14
---

Syllabus: Module 4, Unit 14. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Why we need more than Ohm's law

Ohm's law handles one resistor, or resistors that can be reduced to one by the series and parallel rules. Many circuits cannot be reduced in that way, for example a circuit with two cells in different branches. Kirchhoff's two laws work for every circuit of steady currents.

Three words are used all the time:

- A **junction** (or node) is a point where three or more conductors meet.
- A **branch** is a path from one junction to the next. The current is the same everywhere in a branch.
- A **loop** (or mesh) is any closed path in the circuit.

## 2. First law: the current law

**The algebraic sum of the currents meeting at a junction is zero.**

$$
\sum I=0
$$

Take currents flowing **towards** the junction as positive and currents flowing **away** as negative. If I₁ and I₂ come in and I₃ goes out,

$$
I_1+I_2-I_3=0\quad\Rightarrow\quad I_1+I_2=I_3
$$

### Why it is true

Let the charge at the junction be Q. By conservation of charge,

$$
\frac{dQ}{dt}=\sum I
$$

With steady currents nothing changes with time, so charge cannot pile up at the junction: dQ/dt = 0, and the sum of the currents is zero. The first law is therefore **conservation of charge**.

## 3. Second law: the voltage law

**In any closed loop, the algebraic sum of the products of current and resistance equals the algebraic sum of the emfs in that loop.**

$$
\sum IR=\sum E
$$

### Why it is true

The electrostatic field of steady currents is conservative, so the work done on a charge q taken once round a closed loop is zero:

$$
\oint\mathbf{E}\cdot d\mathbf{l}=0
$$

The potential therefore returns to its first value after one complete round. Every rise (a cell crossed from − to +) must be balanced by falls (a resistor crossed along the current). The second law is **conservation of energy**.

### Sign rules

- Choose a direction to walk round the loop.
- A product IR is **positive** if you walk **along** the current, and negative if you walk against it.
- An emf is **positive** if you cross the cell from its **negative to its positive** terminal.

> **SRK's tip:** You may guess the direction of an unknown current. If the guess is wrong, the answer simply comes out **negative**: the size is right, and the current flows the other way.

**Mechanics comparison.** Walk round a hill and come back to the starting point. You climb and you descend, but the total change of height is zero, because gravity is a conservative force. Potential is the "height" of the circuit: a cell lifts the charge and a resistor lets it down.

[[sim:kirch]]

## 4. How to solve a circuit

1. Mark a current in every branch. Use the first law at once to reduce the number of unknowns.
2. Write the second law for as many independent loops as there are unknowns left.
3. Solve the simultaneous equations.
4. Check the answer with a loop that you have not used.

For a circuit with b branches and n junctions, there are n − 1 independent junction equations and b − n + 1 independent loop equations.

## 5. Worked examples

### Example A: two cells and three resistors

In the panel, E₁ = 12 V with R₁ = 2 Ω and E₂ = 6 V with R₂ = 3 Ω both feed R₃ = 6 Ω. Take I₁ and I₂ towards A. The first law gives I₃ = I₁ + I₂.

Left loop:

$$
2I_1+6(I_1+I_2)=12\quad\Rightarrow\quad 8I_1+6I_2=12
$$

Right loop:

$$
3I_2+6(I_1+I_2)=6\quad\Rightarrow\quad 6I_1+9I_2=6
$$

Solve by determinants:

$$
I_1=\frac{12\times9-6\times6}{8\times9-6\times6}=\frac{72}{36}=2\ \text{A},\qquad I_2=\frac{8\times6-6\times12}{36}=-\frac{2}{3}\ \text{A}
$$

$$
I_3=I_1+I_2=\frac{4}{3}=1.33\ \text{A}
$$

I₂ is negative, so the 6 V cell is being **charged** by the 12 V cell.

Check with the outer loop: 2I₁ − 3I₂ = 4 + 2 = 6 V, and E₁ − E₂ = 6 V.

### Example B: charging a battery

A 14 V charger is joined through 0.35 Ω to a 12 V battery of internal resistance 0.05 Ω, positive to positive. The second law gives

$$
14-12=I(0.35+0.05)\quad\Rightarrow\quad I=5\ \text{A}
$$

The voltage between the terminals of the battery is 12 + 5 × 0.05 = 12.25 V. While a battery is being charged, its terminal voltage is **more** than its emf.

## 6. Summary

> **Summary:** First law: ΣI = 0 at a junction (conservation of charge). Second law: ΣIR = ΣE round a loop (conservation of energy). Mark currents, write independent equations, solve, and read a negative answer as a reversed direction.
