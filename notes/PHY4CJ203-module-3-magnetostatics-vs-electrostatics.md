---
title: "Comparison of Magnetostatics and Electrostatics"
date: 2026-12-27
order: 9
unit: 12
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.3.4 (Fig. 5.44, Probs. 5.13, 5.17, 5.20). This note explains the ideas in my own words.

## 1. Maxwell's equations for static fields

| | Divergence | Curl |
|---|---|---|
| Electrostatics | ∇ · **E** = ρ/ε₀ (Gauss's law) | ∇ × **E** = 0 |
| Magnetostatics | ∇ · **B** = 0 | ∇ × **B** = μ₀**J** (Ampère's law) |

$$
\nabla\cdot\mathbf{E}=\frac{\rho}{\varepsilon_0},\quad\nabla\times\mathbf{E}=0;\qquad\nabla\cdot\mathbf{B}=0,\quad\nabla\times\mathbf{B}=\mu_0\mathbf{J}
$$

With the condition that the fields vanish far from all sources, these equations fix the fields completely. They carry the same information as Coulomb's law (or Biot–Savart) plus superposition. Together with the force law

$$
\mathbf{F}=Q(\mathbf{E}+\mathbf{v}\times\mathbf{B})
$$

they are the whole of electrostatics and magnetostatics.

[[sim:emcompare]]

## 2. Diverging against curling

- **E** diverges away from a positive charge. E lines start on positive charges and end on negative ones.
- **B** curls round a current. B lines never begin or end: they form closed loops, or run off to infinity (or, surprisingly often, form tangles).

So there are point sources for **E** (charges), but **no point sources for B**. That is the physical content of ∇ · **B** = 0: there are no magnetic monopoles. Ampère was the first to suggest that **all** magnetism comes from moving electric charges, and as far as we know he was right. Whether monopoles exist at all is still an open experimental question.

> **SRK's tip:** It takes a moving charge to make a magnetic field, and another moving charge to feel it.

## 3. Why magnetic forces are usually weak

For two charges or line charges moving side by side at speed v, the ratio of magnetic to electric force is

$$
\frac{F_{\text{mag}}}{F_{\text{elec}}}=\mu_0\varepsilon_0v^2=\frac{v^2}{c^2}
$$

The magnetic force rivals the electric one only near the speed of light. So how do we ever notice magnetism? In a wire we pour a huge amount of charge down it (a big current) and at the same time keep the wire **neutral**, with equal positive charge at rest. The enormous electric forces cancel and the small magnetic force is left on its own. That is exactly what an ordinary current-carrying wire does.

### Physical meaning

E and B are two faces of one electromagnetic field. Their equations look like mirror images, with divergence and curl swapped; the asymmetry (ρ but no magnetic charge) is the absence of monopoles.

**Mechanics comparison.** Gravity is like electrostatics with only one sign of "charge": g lines start nowhere and end on masses (∇ · **g** = −4πGρ, ∇ × **g** = 0). The swirling velocity field of water round a drain is more like B: it circles round, and its curl (the vorticity) is concentrated where the swirl is driven.

## 4. Worked examples

### Example A: moving line charges (Prob. 5.13 style)

Two line charges λ = 10 nC/m, 1 cm apart, move side by side at v = 0.1c. The electric repulsion is λ²/(2πε₀d) = 1.8 × 10⁻⁴ N/m. The magnetic attraction is v²/c² = 0.01 of that, 1.8 × 10⁻⁶ N/m.

### Example B: copper wires (Prob. 5.20)

Copper has about 8.5 × 10²⁸ free electrons per m³, so ρ = 1.4 × 10¹⁰ C/m³. In a wire 1 mm across carrying 1 A, λ = ρπr² = 1.1 × 10⁴ C/m and the drift speed is v = I/λ ≈ 9 × 10⁻⁵ m/s, a snail's pace. Two such wires 1 cm apart attract with μ₀I²/(2πd) = 2 × 10⁻⁵ N/m. Without the positive ions they would repel with λ²/(2πε₀d), about 10²⁵ times more strongly.

## 5. Summary

> **Summary:** ∇ · **E** = ρ/ε₀, ∇ × **E** = 0; ∇ · **B** = 0, ∇ × **B** = μ₀**J**. E diverges from charges, B curls round currents, and there are no magnetic monopoles. The magnetic force is v²/c² of the electric force, and we notice it because wires carry huge, neutralised currents.
