---
title: "Maximum Power Transfer Theorem"
order: 9
unit: 19
---

Syllabus: Module 4, Unit 19. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 6, sections 6.6 – 6.8 and 6.12 – 6.17. This note explains the ideas in my own words.

## 1. Statement

**A source delivers the maximum power to a load when the load resistance is equal to the internal resistance of the source.**

For a network, "internal resistance" means the Thevenin resistance seen from the load terminals with the load removed:

$$
R_L=R_{Th}
$$

## 2. Proof

A source of emf E and internal resistance r is joined to a load R_L. The current is

$$
I=\frac{E}{r+R_L}
$$

and the power in the load is

$$
P=I^2R_L=\frac{E^2R_L}{(r+R_L)^2}\tag{1}
$$

### Condition for a maximum

E and r are fixed; only R_L changes. Differentiate with respect to R_L:

$$
\frac{dP}{dR_L}=E^2\,\frac{(r+R_L)^2-2R_L(r+R_L)}{(r+R_L)^4}=E^2\,\frac{r-R_L}{(r+R_L)^3}\tag{2}
$$

For a maximum dP/dR_L = 0, so

$$
\boxed{R_L=r}
$$

### It is a maximum, not a minimum

Equation (2) is positive when R_L < r and negative when R_L > r. So P rises up to R_L = r and falls after it. Also, by differentiating again,

$$
\left.\frac{d^2P}{dR_L^2}\right|_{R_L=r}=-\frac{E^2}{8r^3}<0
$$

### The same result without calculus

$$
P=\frac{E^2R_L}{(r+R_L)^2}=\frac{E^2}{\dfrac{(R_L-r)^2}{R_L}+4r}
$$

The denominator is smallest when R_L = r.

## 3. The maximum power

Put R_L = r in (1):

$$
\boxed{P_{max}=\frac{E^2}{4r}}
$$

For a network, P_max = V_Th²/(4R_Th).

[[sim:maxpow]]

## 4. Efficiency

The source supplies the power EI in all. The efficiency is

$$
\eta=\frac{I^2R_L}{I^2(r+R_L)}=\frac{R_L}{r+R_L}
$$

At maximum power R_L = r, and **η = 50%**. Half of the energy is lost as heat in the source. The efficiency goes towards 100% only when R_L is much larger than r, but then little power is delivered.

> **SRK's tip:** **Maximum power is not maximum efficiency.** The theorem is for a given source and a changing load. If the load is given and you can choose the source, take the **smallest** possible r, not r = R_L.

**Mechanics comparison.** In a head-on elastic collision a moving ball gives **all** its energy to a ball at rest only when the two masses are equal. With a much lighter or a much heavier target little energy is passed on. "Matching" the load to the source is the same idea.

## 5. Where it is used

- **Used:** where the signal is weak and every bit of power counts: an aerial and its receiver, an amplifier and its loudspeaker, a solar panel and its load.
- **Not used:** in the electric supply. A power station works with R_L much larger than r, because a loss of 50% would be unacceptable.

## 6. Worked examples

### Example A: a cell

E = 12 V, r = 4 Ω. The load for maximum power is 4 Ω:

$$
P_{max}=\frac{12^2}{4\times4}=9\ \text{W}
$$

With a load of 12 Ω, I = 0.75 A, P = 6.75 W and η = 12/16 = 75%.

### Example B: a network

For the network in the note on Thevenin's theorem V_Th = 8 V and R_Th = 6 Ω. The best load is 6 Ω, and P_max = 64/24 = 2.67 W.

### Example C: two loads with the same power

A source gives the same power to loads R₁ and R₂. From (1),

$$
\frac{R_1}{(r+R_1)^2}=\frac{R_2}{(r+R_2)^2}\quad\Rightarrow\quad r=\sqrt{R_1R_2}
$$

If 2 Ω and 8 Ω take equal powers, r = 4 Ω.

## 7. Summary

> **Summary:** P = E²R_L/(r + R_L)² is largest at R_L = r (or R_Th). Then P_max = E²/4r, and the efficiency is 50%. Used for weak signals, not for power supply.
