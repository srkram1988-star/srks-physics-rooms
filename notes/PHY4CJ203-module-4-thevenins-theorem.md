---
title: "Thevenin's Theorem"
order: 7
unit: 18
---

Syllabus: Module 4, Unit 18. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Statement

**Any two-terminal linear network of sources and resistances can be replaced by a single source of emf V_Th in series with a single resistance R_Th.**

- **V_Th** is the voltage between the terminals when nothing is connected to them (the open-circuit voltage).
- **R_Th** is the resistance seen between the terminals when every source is replaced by its internal resistance and the load is removed.

If a load R_L is joined to the terminals, its current is

$$
\boxed{I_L=\frac{V_{Th}}{R_{Th}+R_L}}
$$

This is a great help when the load changes again and again: the complicated part is solved only once.

[[sim:thev]]

## 2. Proof from the superposition theorem

Let a network have terminals A and B, and let a load R_L carry the current I_L from A to B.

### Step 1: stop the current

Put a source of emf V_Th in series with the load, in such a direction that it **opposes** the current. V_Th is the open-circuit voltage of the network. Now the voltage that drives the current is balanced, so the total current in the load is zero.

### Step 2: use superposition

This zero current is the sum of two parts:

- I_L, due to all the sources inside the network, with the added source off;
- I′, due to the added source alone, with the sources inside the network off.

With its sources off, the network is only a resistance R_Th between A and B. So

$$
I'=-\frac{V_{Th}}{R_{Th}+R_L}
$$

### Step 3: add

$$
I_L+I'=0\quad\Rightarrow\quad I_L=\frac{V_{Th}}{R_{Th}+R_L}
$$

This is exactly the current that a source V_Th with a series resistance R_Th would give. R_L can have any value, so the two circuits cannot be told apart from outside.

**Mechanics comparison.** The weights of all the parts of a body can be replaced by one force at the centre of gravity. The outside effect is the same, but the stresses inside the body are not. In the same way the Thevenin circuit gives the right load current, but not the right power loss **inside** the box.

## 3. The network of the panel

A cell E in series with R₁ feeds R₂. From their junction R₃ leads to terminal A.

### Open-circuit voltage

With nothing at A and B there is no current in R₃ and no voltage across it. So V_Th is the voltage across R₂:

$$
V_{Th}=\frac{E\,R_2}{R_1+R_2}
$$

### Thevenin resistance

Replace the cell by a wire. From A we see R₃ in series with R₁ and R₂ in parallel:

$$
R_{Th}=R_3+\frac{R_1R_2}{R_1+R_2}
$$

## 4. Steps for using the theorem

1. Remove the load.
2. Find the voltage between the open terminals: V_Th.
3. Replace each voltage source by its internal resistance, and open each current source. Find the resistance between the terminals: R_Th.
4. Draw V_Th in series with R_Th, put back the load and find the current.

> **SRK's tip:** Always **remove the load first**. It belongs neither to V_Th nor to R_Th.

### In the laboratory

Measure V_Th with a voltmeter of high resistance across the open terminals. Measure the short-circuit current I_SC with an ammeter of low resistance, if the network can stand it. Then R_Th = V_Th/I_SC. Instead of a short circuit, one can change R_L until the voltage falls to V_Th/2; then R_L = R_Th.

## 5. Worked examples

### Example A: the panel

E = 12 V, R₁ = 6 Ω, R₂ = 12 Ω, R₃ = 2 Ω and R_L = 6 Ω:

$$
V_{Th}=\frac{12\times12}{18}=8\ \text{V},\qquad R_{Th}=2+\frac{6\times12}{18}=6\ \Omega
$$

$$
I_L=\frac{8}{6+6}=0.667\ \text{A}
$$

### Example B: Wheatstone's bridge out of balance

Take the galvanometer as the load. With it removed, and with the cell E between A and C,

$$
V_{Th}=V_B-V_D=E\left(\frac{Q}{P+Q}-\frac{S}{R+S}\right)=\frac{E(QR-PS)}{(P+Q)(R+S)}
$$

With the cell replaced by a wire, A and C are one point:

$$
R_{Th}=\frac{PQ}{P+Q}+\frac{RS}{R+S}
$$

So I_G = V_Th/(R_Th + G). This is the same formula as in the note on the Wheatstone bridge, and it took two lines.

With P = Q = 100 Ω, R = 90 Ω, S = 47 Ω, G = 50 Ω, E = 2 V: V_Th = 0.3139 V, R_Th = 50 + 30.88 = 80.88 Ω, and I_G = 0.3139/130.88 = 2.40 mA.

## 6. Summary

> **Summary:** Any linear two-terminal network behaves like V_Th in series with R_Th. V_Th is the open-circuit voltage; R_Th is the resistance with the sources replaced by their internal resistances. The load current is V_Th/(R_Th + R_L). The equivalent is correct for the outside only.
