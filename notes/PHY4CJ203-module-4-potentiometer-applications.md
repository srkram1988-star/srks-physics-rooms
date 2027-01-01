---
title: "Potentiometer: Internal Resistance and Other Uses"
order: 5
unit: 16
---

Syllabus: Module 4, Unit 16. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Internal resistance of a cell

The cell is joined to the potentiometer as before. A resistance S with a key K is joined **across** the cell.

### Key open

The cell gives no current at balance, so its full emf is balanced at l₁:

$$
E=k\,l_1
$$

### Key closed

The cell now drives a current I through S. Its terminal voltage V is balanced at a shorter length l₂:

$$
V=k\,l_2
$$

### The result

For the cell with the resistance S,

$$
I=\frac{E}{S+r},\qquad V=IS=\frac{ES}{S+r}
$$

$$
\frac{E}{V}=\frac{S+r}{S}=1+\frac{r}{S}
$$

But E/V = l₁/l₂. Therefore

$$
\boxed{r=S\left(\frac{l_1}{l_2}-1\right)=\frac{S\,(l_1-l_2)}{l_2}}
$$

[[sim:potint]]

> **SRK's tip:** l₂ is always **shorter** than l₁, because the terminal voltage of a cell that gives a current is less than its emf. If you find l₂ > l₁, the readings are interchanged.

**Mechanics comparison.** A tired worker lifts less when working fast: some of the effort is lost inside. A cell that gives a current loses the voltage Ir inside itself in the same way.

## 2. Comparison of two resistances

Join the two resistances R₁ and R₂ in series so that the **same** current I flows through both. Balance the voltage across each in turn:

$$
IR_1=k\,l_1,\qquad IR_2=k\,l_2\quad\Rightarrow\quad\boxed{\frac{R_1}{R_2}=\frac{l_1}{l_2}}
$$

At balance no current is taken from the resistors, so the contacts do not matter. This makes the method good for **low** resistances, where a Wheatstone bridge fails.

## 3. Measuring a current: calibration of an ammeter

Pass the current through a standard resistance R and through the ammeter in series. Let a standard cell of emf E₀ balance at l₀, so that k = E₀/l₀. Let the voltage across R balance at l. Then

$$
I=\frac{V}{R}=\frac{E_0}{R}\,\frac{l}{l_0}
$$

The difference between this true current and the ammeter reading is the **correction**. Plot the correction against the reading to get the calibration graph.

## 4. Calibration of a voltmeter

Join the voltmeter across a variable voltage and balance the same voltage on the potentiometer at length l:

$$
V=\frac{E_0}{l_0}\,l
$$

The correction is V minus the reading of the voltmeter.

## 5. Potentiometer and voltmeter compared

| Potentiometer | Voltmeter |
|---|---|
| A null method: no current drawn at balance | Draws a current from the source |
| Measures the true emf | Measures the terminal voltage |
| Sensitivity can be raised with a longer wire | Sensitivity is fixed by the instrument |
| Slow; needs a steady current | Quick; read directly |

## 6. Worked examples

### Example A: internal resistance

A cell balances at 6.4 m. With a 10 Ω resistance across it, it balances at 5.6 m:

$$
r=\frac{10\,(6.4-5.6)}{5.6}=1.43\ \Omega
$$

### Example B: a current

A standard cell of 1.018 V balances at 509 cm. The voltage across a 0.1 Ω standard resistance balances at 75 cm:

$$
k=\frac{1.018}{509}=2\times10^{-3}\ \text{V/cm},\qquad I=\frac{2\times10^{-3}\times75}{0.1}=1.5\ \text{A}
$$

An ammeter in the circuit reads 1.45 A, so its correction is +0.05 A.

### Example C: two resistances

Two coils in series balance at 240 cm and 360 cm. Then R₁/R₂ = 240/360 = 2/3. If R₂ = 1.5 Ω, R₁ = 1.0 Ω.

## 7. Summary

> **Summary:** Shunt open: E = kl₁. Shunt closed: V = kl₂. So r = S(l₁ − l₂)/l₂. Resistances in series compare as their balance lengths. With a standard cell the potentiometer measures currents and calibrates ammeters and voltmeters.
