---
title: "Norton's Theorem"
order: 8
unit: 18
---

Syllabus: Module 4, Unit 18. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Voltage source and current source

A **voltage source** is good when its internal resistance is small: its voltage hardly changes with the load. A **current source** is good when its internal resistance is large: its current hardly changes with the load. An ideal current source gives the same current to every load.

## 2. Statement of Norton's theorem

**Any two-terminal linear network of sources and resistances can be replaced by a current source I_N in parallel with a single resistance R_N.**

- **I_N** is the current through a short circuit placed across the terminals.
- **R_N** is the resistance seen between the terminals with all sources replaced by their internal resistances. It is the same as R_Th.

[[sim:norton]]

## 3. Proof

By Thevenin's theorem the network is equal to V_Th in series with R_Th. With a load R_L its current is

$$
I_L=\frac{V_{Th}}{R_{Th}+R_L}\tag{1}
$$

Short-circuit the terminals (R_L = 0):

$$
I_N=\frac{V_{Th}}{R_{Th}}\tag{2}
$$

Put V_Th = I_N R_Th in (1):

$$
\boxed{I_L=I_N\,\frac{R_{Th}}{R_{Th}+R_L}}\tag{3}
$$

Now look at a current source I_N with R_N = R_Th in parallel. The current I_N divides between R_N and R_L. The voltage is the same across both, so the share of the load is I_N R_N/(R_N + R_L). This is equation (3). So the two circuits give the same current to every load, and the theorem is proved.

## 4. Changing one equivalent into the other

$$
I_N=\frac{V_{Th}}{R_{Th}},\qquad V_{Th}=I_NR_N,\qquad R_N=R_{Th}
$$

| | Thevenin | Norton |
|---|---|---|
| Source | Voltage V_Th | Current I_N |
| Resistance | In series | In parallel |
| Found from | Open circuit | Short circuit |
| Load current | V_Th/(R_Th + R_L) | I_N R_N/(R_N + R_L) |
| Convenient for | Loads in series | Loads in parallel |

> **SRK's tip:** In the graph of V against I, the line cuts the voltage axis at **V_Th** and the current axis at **I_N**. Its slope is −R_Th. One straight line holds both theorems.

**Mechanics comparison.** A moving force can be described by its push at rest or by its speed with no load: a pulling engine has a greatest pull (at zero speed) and a greatest speed (at zero pull). Open-circuit voltage and short-circuit current are the two ends of such a line for a source.

## 5. Steps for using the theorem

1. Remove the load and **short-circuit** the terminals. Find the current in the short: I_N.
2. Remove the short. Replace the sources by their internal resistances and find R_N between the open terminals.
3. Draw I_N in parallel with R_N, put back the load and divide the current.

## 6. Worked examples

### Example A: the panel

E = 12 V, R₁ = 6 Ω, R₂ = 12 Ω, R₃ = 2 Ω. With A and B shorted, R₂ and R₃ are in parallel: 12 × 2/14 = 1.714 Ω. The cell gives 12/(6 + 1.714) = 1.556 A, and the share of R₃ is

$$
I_N=1.556\times\frac{12}{14}=1.333\ \text{A}
$$

R_N = 2 + (6 × 12)/18 = 6 Ω. For R_L = 6 Ω,

$$
I_L=1.333\times\frac{6}{6+6}=0.667\ \text{A}
$$

as with Thevenin's theorem. Check: V_Th/R_Th = 8/6 = 1.333 A.

### Example B: cells in parallel

Two cells, 12 V with 2 Ω and 6 V with 3 Ω, are joined in parallel across a load of 6 Ω. Change each into a current source: 6 A with 2 Ω, and 2 A with 3 Ω. In parallel they make

$$
I_N=6+2=8\ \text{A},\qquad R_N=\frac{2\times3}{5}=1.2\ \Omega
$$

$$
I_L=8\times\frac{1.2}{1.2+6}=1.333\ \text{A}
$$

This is the two-cell circuit of the notes on Kirchhoff's laws and superposition, solved a third way.

## 7. Summary

> **Summary:** Any linear two-terminal network behaves like a current source I_N (short-circuit current) in parallel with R_N = R_Th. I_N = V_Th/R_Th. Norton's form is convenient when several sources or loads are in parallel.
