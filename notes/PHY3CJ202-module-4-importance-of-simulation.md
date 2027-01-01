---
title: "Importance of Simulation in Physics"
order: 1
unit: 17
---

Syllabus: Module IV, Unit 17.

## 1. What is a simulation?

A **simulation** is a calculation in which a computer follows a model of a physical system step by step. The model consists of equations or rules. The program gives positions, temperatures or numbers of particles at successive times, as an experiment would.

Physics now works in three ways that support each other:

| | Works with | Gives |
|---|---|---|
| **Theory** | equations and exact mathematics | general laws, formulas |
| **Experiment** | real objects and instruments | measured facts |
| **Simulation** | a model in the computer | numbers for cases without a formula, or without a possible experiment |

## 2. Why do we need it?

1. **Most equations have no exact solution.** The pendulum with a large swing, three bodies under gravity, a ball with air resistance: the equations are short, but there is no simple formula.
2. **Some experiments are impossible, dangerous or too expensive.** The inside of a star, a reactor accident, the climate of the next century.
3. **Every parameter can be changed.** Switch the air resistance off, or change g. In the laboratory you cannot.
4. **Very fast, slow, small or large processes** can be watched: atoms in a crystal, the collision of galaxies.
5. **Random processes** can be imitated with random numbers: radioactive decay, diffusion, the path of a neutron.
6. **Learning.** A simulation shows what the equation says.

## 3. Example: a pendulum with a large swing

The equation of motion is exact for a light rod:

$$
\frac{d^2\theta}{dt^2}=-\frac gL\sin\theta
$$

For small angles sin θ ≈ θ and the period is $T=2\pi\sqrt{L/g}$. For large angles there is no elementary formula. The computer does not mind: it uses sin θ itself.

[[sim:n4why]]

**What to notice**

- At 10° both pendulums swing together. This is how a simulation is **tested**: with a case where the answer is known.
- At 90° the real period is 18 % longer, at 120° 37 % longer than the formula says.

## 4. Steps of a simulation

1. Write down the **physical model** and what you neglect.
2. Write the equations, with **initial conditions**.
3. Choose a **numerical method** and a step.
4. Write the program.
5. **Test it:** known special cases, conserved quantities such as the energy, half the step size.
6. Run it, plot the results, and interpret them.

## 5. Limits

- A simulation is only as good as its model. A wrong model gives wrong results with many decimals.
- There are truncation and rounding errors, and random methods have statistical errors.
- It does not replace the experiment. Nature decides.

> **SRK's tip:** If the result changes when you halve the step, the step was too large.

## 6. Summary

> **Summary:** Simulation is a third way of doing physics beside theory and experiment. It is needed when equations cannot be solved exactly, when experiments are impossible, and for random processes. Every simulation must be tested against a known case.
