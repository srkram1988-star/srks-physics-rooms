---
title: "Maxwell's Loop Current Method"
order: 10
unit: 20
---

Syllabus: Module 4, Unit 20. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. The idea

With Kirchhoff's laws every branch has its own unknown current. A circuit with six branches then has six unknowns. Maxwell's method gives **one current to each loop** instead. In the Wheatstone bridge the number of unknowns falls from six to three.

- Each independent loop (mesh) is given a circulating current I₁, I₂, I₃, … usually all **clockwise**.
- A resistance that belongs to one loop only carries the current of that loop.
- A resistance **shared** by two loops carries the **difference** of the two loop currents.

### The junction law is satisfied at once

A loop current that enters a junction also leaves it. So the first law holds by itself at every junction, and only the second law has to be written, once for each loop.

## 2. The rule for the equations

Write the second law for each loop, going round along its own current:

$$
\begin{aligned}R_{11}I_1-R_{12}I_2-R_{13}I_3&=E_1\\-R_{21}I_1+R_{22}I_2-R_{23}I_3&=E_2\\-R_{31}I_1-R_{32}I_2+R_{33}I_3&=E_3\end{aligned}
$$

- R₁₁ is the **sum of all resistances** in loop 1, and so on.
- R₁₂ = R₂₁ is the resistance **shared** by loops 1 and 2.
- E₁ is the net emf in loop 1, positive if it drives the current clockwise.

> **SRK's tip:** With all loop currents clockwise, the terms with the loop's own current are positive and all the shared terms are negative. The table of coefficients is symmetrical. Use this to check your equations.

[[sim:mesh]]

## 3. Two loops

E₁ with R₁ forms the left part, E₂ with R₂ the right part, and R₃ is shared. Both cells have their positive terminals up. E₁ drives its loop clockwise, but E₂ drives its loop anticlockwise. So

$$
(R_1+R_3)I_1-R_3I_2=E_1
$$

$$
-R_3I_1+(R_2+R_3)I_2=-E_2
$$

With Δ = (R₁ + R₃)(R₂ + R₃) − R₃²,

$$
I_1=\frac{E_1(R_2+R_3)-E_2R_3}{\Delta},\qquad I_2=\frac{E_1R_3-E_2(R_1+R_3)}{\Delta}
$$

The current in R₃, downwards, is I₁ − I₂.

## 4. The Wheatstone bridge by loop currents

Use the letters of the bridge: P, Q, R, S, G, and a cell E of negligible resistance. Let I₁ go round ABDA, I₂ round BCDB, and I₃ round the loop of the cell, through R and S.

$$
\begin{aligned}(P+G+R)I_1-G\,I_2-R\,I_3&=0\\-G\,I_1+(Q+S+G)I_2-S\,I_3&=0\\-R\,I_1-S\,I_2+(R+S)I_3&=E\end{aligned}
$$

The galvanometer carries I₁ − I₂.

### Balance

If no current flows in the galvanometer, I₁ = I₂ = I. The first two equations become

$$
(P+R)I=R\,I_3,\qquad(Q+S)I=S\,I_3
$$

Divide:

$$
\frac{P+R}{Q+S}=\frac{R}{S}\quad\Rightarrow\quad\frac{P}{R}+1=\frac{Q}{S}+1\quad\Rightarrow\quad\boxed{\frac{P}{Q}=\frac{R}{S}}
$$

This is Wheatstone's condition once more.

In the panel, choose "Wheatstone bridge": R₁ = P, R₃ = Q, R₄ = R, R₅ = S, and R₂ stands for the galvanometer.

**Mechanics comparison.** Two gear wheels in contact each have one rate of turning. What matters at the point of contact is the difference of the two motions. The shared resistance is the contact between two circulating currents.

## 5. Worked examples

### Example A: two loops

E₁ = 10 V, R₁ = 2 Ω, E₂ = 5 V, R₂ = 3 Ω and R₃ = 4 Ω:

$$
6I_1-4I_2=10,\qquad-4I_1+7I_2=-5
$$

$$
I_1=\frac{10\times7-5\times4}{6\times7-4\times4}=\frac{50}{26}=1.92\ \text{A},\qquad I_2=\frac{10\times4-5\times6}{26}=\frac{10}{26}=0.38\ \text{A}
$$

The shared resistance carries 1.92 − 0.38 = 1.54 A downwards.

### Example B: a bridge

P = 2 Ω, Q = 4 Ω, R = 6 Ω, S = 8 Ω, G = 3 Ω, E = 10 V with 1 Ω inside the cell. The equations are

$$
11I_1-3I_2-6I_3=0,\qquad-3I_1+15I_2-8I_3=0,\qquad-6I_1-8I_2+15I_3=10
$$

Their solution is I₁ = 1.411 A, I₂ = 1.312 A, I₃ = 1.931 A. The galvanometer branch carries 0.099 A.

## 6. Summary

> **Summary:** Give each independent loop one clockwise current. Own resistances positive, shared resistances negative, emfs positive when they drive clockwise. The junction law is satisfied at once. A shared branch carries the difference of two loop currents. Fewer unknowns than with branch currents.
