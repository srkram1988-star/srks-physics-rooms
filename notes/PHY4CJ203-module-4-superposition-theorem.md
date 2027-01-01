---
title: "Network Analysis: the Superposition Theorem"
order: 6
unit: 17
---

Syllabus: Module 4, Unit 17. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Words used in network analysis

- A **network** is a set of resistances and sources joined together. It is **active** if it contains a source of emf and **passive** if it does not.
- A network is **linear** if the currents are proportional to the voltages, that is, if Ohm's law holds in every part.
- A network is **bilateral** if it behaves in the same way for both directions of the current. Resistors are bilateral; a diode is not.

Network theorems let us find one current without solving for all the others.

## 2. Statement of the theorem

**In a linear bilateral network with several sources, the current in any branch is the algebraic sum of the currents that each source would produce there alone, with every other source replaced by its internal resistance.**

- An ideal voltage source that is switched off becomes a **short circuit** (a plain wire).
- An ideal current source that is switched off becomes an **open circuit**.

[[sim:superp]]

## 3. Proof for a network with two cells

Take the circuit of the panel: E₁ with R₁ and E₂ with R₂ both feed R₃.

### Both cells acting

Kirchhoff's laws give

$$
(R_1+R_3)I_1+R_3I_2=E_1,\qquad R_3I_1+(R_2+R_3)I_2=E_2
$$

Solve by determinants, with

$$
\Delta=(R_1+R_3)(R_2+R_3)-R_3^2=R_1R_2+R_2R_3+R_3R_1
$$

$$
I_1=\frac{E_1(R_2+R_3)-E_2R_3}{\Delta},\qquad I_2=\frac{E_2(R_1+R_3)-E_1R_3}{\Delta}
$$

$$
I_3=I_1+I_2=\frac{E_1R_2+E_2R_1}{\Delta}\tag{1}
$$

### E₁ alone

Put E₂ = 0. The cell E₁ sees R₁ in series with R₂ and R₃ in parallel. Its current is E₁(R₂ + R₃)/Δ, and the share of R₃ is

$$
I_3'=\frac{E_1(R_2+R_3)}{\Delta}\cdot\frac{R_2}{R_2+R_3}=\frac{E_1R_2}{\Delta}
$$

### E₂ alone

In the same way, with E₁ = 0,

$$
I_3''=\frac{E_2R_1}{\Delta}
$$

### Add them

$$
I_3'+I_3''=\frac{E_1R_2+E_2R_1}{\Delta}=I_3
$$

which is equation (1). The theorem holds because Kirchhoff's equations are **linear** in the currents and the emfs. The same argument works for any number of sources.

**Mechanics comparison.** Two small forces on a body give accelerations that add as vectors, because F = ma is linear. The effect of each force can be found alone. But kinetic energy is not linear in the velocity, and it does not add in this way.

## 4. Limits of the theorem

- It holds only for **linear** networks. It fails if the circuit has a diode, a lamp whose resistance changes with heating, or a transistor.
- It holds for currents and voltages, but **not for power**. Since P = I²R,

$$
(I'+I'')^2R=I'^2R+I''^2R+2I'I''R\neq I'^2R+I''^2R
$$

> **SRK's tip:** Keep the **signs**. If one source sends the current down and the other sends it up, the two parts are subtracted.

## 5. Steps for using it

1. Keep one source. Replace each of the others by its internal resistance.
2. Find the current in the required branch, with its direction.
3. Repeat for each source.
4. Add the currents with their signs.

## 6. Worked examples

### Example A: the circuit of the panel

E₁ = 12 V, R₁ = 2 Ω, E₂ = 6 V, R₂ = 3 Ω, R₃ = 6 Ω.

E₁ alone: the total resistance is 2 + (3 × 6)/9 = 4 Ω and the current is 3 A. R₃ gets 3 × 3/9 = 1 A.

E₂ alone: the total resistance is 3 + (2 × 6)/8 = 4.5 Ω and the current is 1.333 A. R₃ gets 1.333 × 2/8 = 0.333 A.

$$
I_3=1+0.333=1.333\ \text{A}
$$

This agrees with the answer from Kirchhoff's laws in the first note.

### Example B: opposing cells

Turn E₂ round. Its part becomes −0.333 A, and I₃ = 1 − 0.333 = 0.667 A.

### Example C: power

In Example A the separate powers in R₃ are 1² × 6 = 6 W and 0.333² × 6 = 0.67 W. Their sum is 6.67 W, but the true power is 1.333² × 6 = 10.67 W.

## 7. Summary

> **Summary:** In a linear network the current in a branch is the algebraic sum of the currents due to each source alone, the others being replaced by their internal resistances. It follows from the linearity of Kirchhoff's equations. Powers cannot be added in this way.
