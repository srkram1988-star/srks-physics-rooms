---
title: "Capacitors"
date: 2026-12-27
order: 20
unit: 9
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.5.4 (Eqs. 2.53 – 2.55, Examples 2.11, 2.12, Problems 2.43, 2.44). This note explains the ideas in my own words.

## 1. Two conductors, +Q and −Q

Put charge +Q on one conductor and −Q on another. Each conductor is an equipotential, so the **potential difference** between them is well defined:

$$
V=V_+-V_-=-\int_{(-)}^{(+)}\mathbf{E}\cdot d\mathbf{l}
$$

The field comes from Coulomb's law, so it is **proportional to Q**: double the charges and **E** doubles everywhere (Chapter 3 proves the charges do not rearrange). Then V doubles too. The constant ratio is the **capacitance**:

$$
C\equiv\frac{Q}{V}
$$

## 2. What C means

- C depends only on **geometry**: the sizes, shapes and separation of the conductors.
- Unit: the **farad**, 1 F = 1 C/V. A farad is huge; practical sizes are μF (10⁻⁶ F) and pF (10⁻¹² F).
- C is always **positive**: V is the potential of the + conductor minus that of the − one.
- A single conductor also has a capacitance: imagine the second conductor as a sphere at infinity, so C = Q/V with V(∞) = 0. For an isolated sphere C = 4πε₀R.

**Mechanics comparison.** Think of a tank of water: the height of water (like V) rises in proportion to the volume poured in (like Q). A wide tank (large C) needs a lot of water to rise a little. The constant of proportionality depends only on the shape of the tank.

[[sim:capbuild]]

## 3. Example 2.11: parallel plates

Plates of area A, a small distance d apart. +Q and −Q spread uniformly, σ = Q/A, and between the plates E = σ/ε₀ = Q/(ε₀A) (Example 2.6). So V = Ed = Qd/(ε₀A) and

$$
C=\frac{\epsilon_0A}{d}
$$

Square plates of side 1 cm, 1 mm apart: C = (8.85 × 10⁻¹²)(10⁻⁴)/(10⁻³) ≈ 9 × 10⁻¹³ F, under a picofarad.

## 4. Example 2.12: concentric spheres

Shells of radii a < b, with +Q on the inner one. Between them E = Q/(4πε₀r²) r̂, so

$$
V=-\int_b^a\frac{Q}{4\pi\epsilon_0r^2}\,dr=\frac{Q}{4\pi\epsilon_0}\left(\frac{1}{a}-\frac{1}{b}\right)\quad\Rightarrow\quad C=4\pi\epsilon_0\,\frac{ab}{b-a}
$$

When b → ∞ this becomes 4πε₀a, the isolated sphere.

## 5. Problem 2.43: coaxial cylinders

Tubes of radii a < b, with charge λ per unit length on the inner one. Gauss's law gives E = λ/(2πε₀s) between them, so V = (λ/2πε₀) ln(b/a) and the capacitance **per unit length** is

$$
\frac{C}{L}=\frac{2\pi\epsilon_0}{\ln(b/a)}
$$

## 6. The energy stored in a capacitor

To charge a capacitor you carry electrons from the + plate to the − plate, against the field. When the charge is q, the voltage is q/C, and moving the next dq costs dW = (q/C) dq. From 0 to Q:

$$
W=\int_0^Q\frac{q}{C}\,dq=\frac{1}{2}\frac{Q^2}{C}=\frac{1}{2}CV^2
$$

> **SRK's tip:** The energy ½CV² is exactly the field energy (ε₀/2)∫E² dτ. For parallel plates: (ε₀/2)(V/d)² × Ad = ½(ε₀A/d)V² = ½CV². ✓

## 7. Worked examples

### Example A: a 10 μF capacitor at 100 V

W = ½CV² = ½(10 × 10⁻⁶)(100)² = 0.05 J, and Q = CV = 10⁻³ C.

### Example B: Problem 2.44 (plates moving closer)

The plates attract with pressure ε₀E²/2, so if they move together by ε the field does work (ε₀E²/2)Aε. With Q fixed, E stays the same while the volume of field shrinks by Aε, so the field energy falls by exactly (ε₀E²/2)Aε. Energy is conserved: this gives a second derivation of the pressure formula.

## 8. Summary

> **Summary:** For two conductors with ±Q, C = Q/V depends only on geometry. Parallel plates: C = ε₀A/d; concentric spheres: C = 4πε₀ab/(b − a); coaxial cylinders: C/L = 2πε₀/ln(b/a). The energy stored is W = ½CV² = Q²/2C, equal to the field energy.
