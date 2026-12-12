---
title: Magnetostatics: steady currents and their fields
date: 2026-12-12
---

Moving charges feel and make magnetic fields. Reference: Griffiths, Chapter 5 (sections 5.1 to 5.4.2; for Unit 12 the syllabus stops at Eqn 5.50, then Ampère's law and its applications).

## Unit 10. The Lorentz force law

$$
F = q(E + v × B)
$$

- The magnetic force is perpendicular to v, so **magnetic forces do no work**. They bend the path; they never change the speed.
- In a uniform B, a charge moving at right angles to B goes round a circle:

$$
qvB = mv²/R  ⇒  R = mv/(qB),     ω = qB/m (cyclotron frequency)
$$

The period 2πm/(qB) does not depend on the speed. If v has a part along B, the path is a helix.

**Crossed fields.** With E ⊥ B, a charge released from rest moves on a cycloid and drifts at speed E/B in the direction of E × B, whatever its charge. A velocity selector passes only particles with v = E/B.

**Currents.**

$$
Line: I;   Surface: K (current per unit width);   Volume: J (current per unit area)
Force on a wire: F = ∫ I (dl × B);   for a straight wire in uniform B, F = IL × B
Continuity: ∇ · J = −∂ρ/∂t
$$

## Unit 11. The Biot–Savart law

Steady currents (∂ρ/∂t = 0, so ∇ · J = 0) make magnetic fields:

$$
B(r) = (μ₀/4π) ∫ I dl′ × 𝓇̂ / 𝓇²,     μ₀ = 4π × 10⁻⁷ N/A²
$$

Standard results worth memorising:

- Straight segment: B = (μ₀I/4πs)(sin θ₂ − sin θ₁). For an infinite wire, B = μ₀I/(2πs), circling the wire.
- On the axis of a circular loop: B = μ₀IR²/[2(R² + z²)^(3/2)]; at the centre μ₀I/(2R).
- Two parallel wires: force per length μ₀I₁I₂/(2πd). Same direction attract, opposite directions repel (the reverse of charges).

> Direction check: point your right thumb along the current; your fingers curl the way B goes.

## Unit 12. Divergence and curl of B

$$
∇ · B = 0       (no magnetic charges: field lines never end)
∇ × B = μ₀J     ⇔     ∮ B · dl = μ₀I_enc   (Ampère's law)
$$

Like Gauss's law, Ampère's law always holds but only gives B quickly with symmetry. The standard Amperian loops:

1. **Infinite straight wire:** a circle round the wire. B = μ₀I/(2πs).
2. **Infinite plane of surface current K:** a rectangle through the plane. B = μ₀K/2, opposite directions on the two sides.
3. **Long solenoid:** a rectangle with one side inside. B = μ₀nI inside (uniform), zero outside.
4. **Toroid:** a circle inside the windings. B = μ₀NI/(2πs) inside, zero outside.

**Electrostatics and magnetostatics side by side:**

$$
∇ · E = ρ/ε₀,  ∇ × E = 0        ∇ · B = 0,  ∇ × B = μ₀J
$$

## Unit 13. Magnetic vector potential

Since ∇ · B = 0, we can write B as a curl. We are free to choose ∇ · A = 0 (the Coulomb gauge), which gives a Poisson equation for each component of A:

$$
B = ∇ × A,     ∇²A = −μ₀J
A(r) = (μ₀/4π) ∫ J(r′)/𝓇 dτ′
∮ A · dl = Φ (magnetic flux through the loop)
$$

A usually points the same way as the current. For a long solenoid of radius R, A circles the axis: A = μ₀nIs/2 inside and μ₀nIR²/(2s) outside, where B itself is zero.

**Boundary conditions** at a surface current K:

$$
B⊥ is continuous;   B∥ jumps by μ₀K (B_above − B_below = μ₀ K × n̂);   A is continuous
$$

> Common mistake: writing the Biot–Savart cross product the wrong way round. It is dl′ × 𝓇̂ (current element first, then the vector towards the field point).

> Try the simulators "Lorentz force and cyclotron motion" and "Magnetic field of wires", then use the Problem solvers for particles in B, fields of currents and the solenoid's vector potential.
