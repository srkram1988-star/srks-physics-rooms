---
title: "Carey Foster Bridge"
order: 3
unit: 15
---

Syllabus: Module 4, Unit 15. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. What it is for

The Carey Foster bridge is a modified metre bridge. It measures the **difference between two nearly equal resistances** very accurately. It removes the main fault of the metre bridge: the unknown resistance at the ends of the wire, where it is soldered to the copper strips (the **end corrections**).

## 2. Construction

A uniform wire AB, 1 m long, is stretched along a scale. Copper strips leave **four gaps**:

- The two inner gaps hold two nearly equal resistances P and Q.
- The two outer gaps hold the resistances to be compared, X (left) and Y (right).

The cell is joined across P and Q together. The galvanometer is joined between the middle point of P and Q and a jockey that slides on the wire. So the four arms of the Wheatstone bridge are P, Q, (X + left part of the wire) and (Y + right part of the wire).

[[sim:carey]]

## 3. Theory

Let ρ be the **resistance per unit length** of the wire. Let α and β be the end corrections at A and B, written as lengths of the same wire.

### First balance

X is in the left gap and Y in the right gap. The balance is at length l₁ from A:

$$
\frac{P}{Q}=\frac{X+\rho(l_1+\alpha)}{Y+\rho(100-l_1+\beta)}
$$

Add 1 to both sides:

$$
\frac{P+Q}{Q}=\frac{X+Y+\rho(100+\alpha+\beta)}{Y+\rho(100-l_1+\beta)}\tag{1}
$$

### Second balance

Interchange X and Y. The balance moves to l₂:

$$
\frac{P}{Q}=\frac{Y+\rho(l_2+\alpha)}{X+\rho(100-l_2+\beta)}
$$

Again add 1:

$$
\frac{P+Q}{Q}=\frac{X+Y+\rho(100+\alpha+\beta)}{X+\rho(100-l_2+\beta)}\tag{2}
$$

### Compare the two

The left sides of (1) and (2) are equal, and so are the numerators on the right. Therefore the denominators are equal:

$$
Y+\rho(100-l_1+\beta)=X+\rho(100-l_2+\beta)
$$

The terms 100ρ and βρ cancel, and

$$
\boxed{X-Y=\rho\,(l_2-l_1)}
$$

The difference of the resistances equals the **resistance of the bridge wire between the two balance points**. The end corrections α and β have gone. The values of P and Q have gone too.

> **SRK's tip:** P and Q need not be known, but they must be **nearly equal** so that both balance points fall on the wire. X − Y must be smaller than the resistance of the whole wire.

**Mechanics comparison.** A beam balance with unequal arms gives a wrong mass. If you weigh the body once in each pan, the error of the arms cancels. Interchanging X and Y does the same for the end corrections.

## 4. How to find ρ

1. Put a thick copper strip (zero resistance) in the left gap and a known small resistance R in the right gap. Find the balance length l₁′.
2. Interchange them and find l₂′. Here X = 0 and Y = R.

$$
0-R=\rho(l_2'-l_1')\quad\Rightarrow\quad\rho=\frac{R}{l_1'-l_2'}
$$

## 5. What can be measured with it

### Specific resistance of a thin wire

Use the wire as X, of length L and radius r. With its resistance found from the bridge, its specific resistance (resistivity) is

$$
\rho_s=\frac{X\,\pi r^2}{L}
$$

### Temperature coefficient of resistance

Find the resistance of a coil at two temperatures: R₁ at t₁ °C and R₂ at t₂ °C. Since R = R₀(1 + αt),

$$
\alpha=\frac{R_2-R_1}{R_1t_2-R_2t_1}
$$

The change R₂ − R₁ is small, and that is just what this bridge measures well.

## 6. Worked examples

### Example A: an unknown resistance

With Y = 2 Ω and ρ = 0.02 Ω/cm the balance points are l₁ = 42.5 cm and l₂ = 61.3 cm, where X was first on the left:

$$
X=Y+\rho(l_2-l_1)=2+0.02\times18.8=2.376\ \Omega
$$

### Example B: resistance per unit length

With a copper strip and R = 0.5 Ω, the balance points are 62.0 cm and 37.0 cm:

$$
\rho=\frac{0.5}{62.0-37.0}=0.02\ \Omega/\text{cm}
$$

### Example C: can the bridge be balanced?

A wire of 100 cm has ρ = 0.02 Ω/cm, so its whole resistance is 2 Ω. With P = Q, two resistances that differ by 2.5 Ω cannot be compared: the balance points would lie outside the wire.

## 7. Summary

> **Summary:** The Carey Foster bridge has four gaps. Balance at l₁, interchange X and Y, balance again at l₂; then X − Y = ρ(l₂ − l₁). End corrections cancel. ρ is found with a copper strip and a known resistance.
