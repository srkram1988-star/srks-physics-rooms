---
title: "Wheatstone's Bridge"
order: 2
unit: 14
---

Syllabus: Module 4, Unit 14. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. The bridge

Four resistances P, Q, R and S are joined to form a closed figure ABCD. P is in the arm AB, Q in BC, R in AD and S in DC. A cell of emf E is joined between A and C. A galvanometer of resistance G is joined between B and D, like a bridge across the figure.

P and Q are called the **ratio arms**, R is the known adjustable resistance, and S is the unknown resistance.

[[sim:wheat]]

Press **Circuit diagram** under the panel to see the figure that you should draw in the examination.

## 2. The condition for balance

The bridge is **balanced** when no current passes through the galvanometer. Let us find the condition from Kirchhoff's laws.

Let the current I₁ flow in P and I₂ in R. Let I_G flow from B to D through the galvanometer. By the first law, the current in Q is I₁ − I_G at B, and the current in S is I₂ + I_G at D.

### Loop ABDA

$$
I_1P+I_GG-I_2R=0
$$

### Loop BCDB

$$
(I_1-I_G)Q-(I_2+I_G)S-I_GG=0
$$

### At balance

Put I_G = 0. The two equations become

$$
I_1P=I_2R,\qquad I_1Q=I_2S
$$

Divide the first by the second:

$$
\boxed{\frac{P}{Q}=\frac{R}{S}}
$$

This is **Wheatstone's condition**. The unknown resistance is

$$
S=\frac{Q}{P}\,R
$$

At balance B and D are at the same potential. The emf of the cell and the resistance of the galvanometer do not appear in the condition, so neither has to be known or constant.

> **SRK's tip:** The cell and the galvanometer may be **interchanged** without disturbing the balance. The condition then reads P/R = Q/S, which is the same equation.

**Mechanics comparison.** The bridge works like a beam balance. A beam balance compares an unknown mass with known masses and only has to show **equality**. In the same way the galvanometer only has to show zero. Such **null methods** are accurate because the scale of the instrument need not be correct.

## 3. The current when the bridge is not balanced

Neglect the internal resistance of the cell. The third equation comes from the loop through A, B, C and the cell:

$$
I_1P+(I_1-I_G)Q=E\quad\Rightarrow\quad I_1=\frac{E+I_GQ}{P+Q}
$$

From the loop ABDA, I₂ = (I₁P + I_G G)/R. Put this in the loop BCDB and multiply by R:

$$
I_1(QR-PS)=I_G\left[QR+RS+G(R+S)\right]
$$

Now put in the value of I₁ and collect the terms in I_G:

$$
E(QR-PS)=I_G\left\{(P+Q)\left[QR+RS+G(R+S)\right]-Q(QR-PS)\right\}
$$

After multiplying out, the terms in Q²R cancel, and

$$
\boxed{I_G=\frac{E\,(QR-PS)}{G(P+Q)(R+S)+PQ(R+S)+RS(P+Q)}}
$$

I_G is zero when QR = PS, which is the balance condition again. Its **sign** tells us on which side of balance we are. Compare the panel's reading with this formula.

## 4. Sensitivity of the bridge

A bridge is sensitive if a small change of the unknown resistance gives a large deflection. Let all four arms be equal to R, and change S by a small amount ΔS. The formula above gives the size of the current:

$$
|I_G|=\frac{E\,\Delta S}{4R(R+G)}
$$

So the bridge is more sensitive when

- the four resistances are of the same order,
- the galvanometer resistance is small or of the same order as the arms,
- the emf of the cell is larger (but not so large that the arms become hot),
- the galvanometer itself has a high current sensitivity.

### Where it is used

The bridge is good for resistances from about 1 Ω to 100 kΩ. For very small resistances, the resistance of the connecting wires and contacts spoils the result. For very large ones, I_G becomes too small to detect.

The metre bridge, the Post Office box and the Carey Foster bridge are practical forms of the Wheatstone bridge. Strain gauges and resistance thermometers are read with it as well.

## 5. Worked examples

### Example A: finding S

P = 10 Ω, Q = 20 Ω and the bridge balances at R = 15 Ω:

$$
S=\frac{QR}{P}=\frac{20\times15}{10}=30\ \Omega
$$

### Example B: a bridge out of balance

P = Q = 100 Ω, R = 90 Ω, S = 47 Ω, G = 50 Ω and E = 2 V, as in the panel:

$$
I_G=\frac{2\,(100\times90-100\times47)}{50(200)(137)+10^4(137)+90(47)(200)}=\frac{8600}{3.586\times10^{6}}=2.40\ \text{mA}
$$

### Example C: resistance of a balanced bridge

P = 10 Ω, Q = 30 Ω, R = 20 Ω, S = 60 Ω. Here P/Q = R/S = 1/3, so no current passes through G and it can be removed. The cell sees (10 + 30) Ω in parallel with (20 + 60) Ω:

$$
R_{AC}=\frac{40\times80}{40+80}=26.7\ \Omega
$$

## 6. Summary

> **Summary:** With P, Q, R, S in AB, BC, AD, DC, the bridge is balanced when P/Q = R/S. Then V_B = V_D and I_G = 0, whatever the cell or the galvanometer. Away from balance I_G is proportional to QR − PS. The bridge is most sensitive when the four arms are of the same order.
