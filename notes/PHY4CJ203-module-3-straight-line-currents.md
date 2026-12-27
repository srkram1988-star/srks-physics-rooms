---
title: "Straight-Line Currents"
date: 2026-12-27
order: 6
unit: 12
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.3.1 (Eqs. 5.44–5.46, Figs. 5.27–5.29). This note explains the ideas in my own words.

## 1. A field that curls

The field of a long straight wire circles the wire (Fig. 5.27). Even at a glance you can see that this field has **curl**: a small paddle wheel placed in it would turn. That is something an electrostatic field never does (∇ × **E** = 0). Let us measure the curl by walking round the wire.

## 2. Walk once round a circle

Take a circle of radius s centred on the wire. On it, **B** = (μ₀I/2πs) φ̂ is parallel to d**l** and has the same size everywhere, so

$$
\oint\mathbf{B}\cdot d\mathbf{l}=\frac{\mu_0I}{2\pi s}\oint dl=\frac{\mu_0I}{2\pi s}\,(2\pi s)=\mu_0I
$$

The answer does **not depend on s**. A bigger circle is longer, but B is weaker by exactly the same factor.

## 3. Any loop at all

The loop does not have to be a circle. In cylindrical coordinates d**l** = ds ŝ + s dφ φ̂ + dz ẑ, and only the φ̂ part survives the dot product:

$$
\oint\mathbf{B}\cdot d\mathbf{l}=\frac{\mu_0I}{2\pi}\oint\frac{1}{s}\,s\,d\phi=\frac{\mu_0I}{2\pi}\int_0^{2\pi}d\phi=\mu_0I
$$

- If the loop goes round **twice**, φ runs from 0 to 4π and the answer is 2μ₀I.
- If the loop **does not enclose** the wire, φ goes from φ₁ to φ₂ and back again, and ∮dφ = 0 (Fig. 5.28).

[[sim:ampereloop]]

> **SRK's tip:** Only the **angle swept round the wire** matters. Stretching, shifting or squashing the loop changes nothing, as long as it still goes round the wire once.

## 4. A bundle of wires

With many straight wires, each wire passing through the loop adds μ₀I and each wire outside adds nothing (Fig. 5.29):

$$
\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0I_{\text{enc}}
$$

If the current is spread out as a volume current density **J**, the enclosed current is a flux of **J**:

$$
I_{\text{enc}}=\int\mathbf{J}\cdot d\mathbf{a}
$$

over any surface bounded by the loop.

## 5. The curl of B

Apply Stokes' theorem to the left side:

$$
\int(\nabla\times\mathbf{B})\cdot d\mathbf{a}=\mu_0\int\mathbf{J}\cdot d\mathbf{a}
\quad\Longrightarrow\quad
\nabla\times\mathbf{B}=\mu_0\mathbf{J}
$$

This is a guess so far: we only used infinite straight wires. Section 5.3.2 shows that it holds for every steady current.

### Physical meaning

∮**B** · d**l** measures how much B "goes round". The result says that B goes round only where current flows through, and by an amount fixed by that current alone.

**Mechanics comparison.** Think of a whirlpool in water. If you paddle a boat once round the whirlpool, the total push of the current on you along your path depends only on the strength of the vortex at the centre, not on how wide a circle you take. Paddle round a patch of still water that does not contain the vortex and the total push is zero.

## 6. Worked examples

### Example A: three wires

Wires carry 5 A and −3 A through a loop, and a 7 A wire sits outside. Then I_enc = 5 − 3 = 2 A and

$$
\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0(2\ \text{A})=2.51\times10^{-6}\ \text{T m}
$$

The 7 A wire changes B along the loop, but its contribution to the integral is zero.

### Example B: a circle round one wire

I = 10 A, s = 8 cm: B = μ₀I/(2πs) = 25 μT, and B × 2πs = 1.26 × 10⁻⁵ T m = μ₀I. ✓

> **SRK's tip:** Sign rule: curl the fingers of your right hand along the direction you walk; currents along your thumb count as positive.

## 7. Summary

> **Summary:** Round a straight wire, ∮**B** · d**l** = μ₀I for any loop that encloses it once, and 0 for a loop that does not. For many wires, ∮**B** · d**l** = μ₀I_enc, and Stokes' theorem turns this into ∇ × **B** = μ₀**J**.
