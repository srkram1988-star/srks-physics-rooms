---
title: Electrostatics: from Coulomb's law to conductors
date: 2026-12-12
---

Charges at rest and the fields they make. Reference: Griffiths, Chapter 2 (sections 2.1 to 2.5).

## Unit 5. The electric field

Coulomb's law gives the force on a test charge Q from a source charge q a distance 𝓇 away:

$$
F = (1/4πε₀) qQ/𝓇² 𝓇̂,      E = F/Q
1/4πε₀ = k ≈ 8.99 × 10⁹ N m²/C²,   ε₀ = 8.85 × 10⁻¹² C²/(N m²)
$$

**Superposition:** the field of several charges is the vector sum of their separate fields. For continuous charge, replace q by dq = λ dl (line), σ da (surface) or ρ dτ (volume) and integrate.

> Before integrating, use symmetry to decide which components cancel. Example: on the axis of a uniformly charged ring, only the axial component survives, giving E = kQz/(z² + R²)^(3/2).

## Unit 6. Divergence and curl of E

Field lines start on positive charges and end on negative ones. The flux of E through a closed surface counts the charge inside:

$$
∮ E · da = Q_enc/ε₀      (Gauss's law, integral form)
∇ · E = ρ/ε₀             (differential form)
∇ × E = 0                (electrostatic field has no curl)
$$

**Using Gauss's law.** It is always true, but it only gives E quickly when symmetry makes |E| constant on the surface:

1. **Spherical symmetry:** Gaussian sphere. Outside any spherical charge, E = Q/(4πε₀r²), as if all the charge were at the centre. Inside a uniform solid sphere, E = Qr/(4πε₀R³).
2. **Cylindrical symmetry:** coaxial cylinder. Infinite line: E = λ/(2πε₀s).
3. **Plane symmetry:** pillbox. Infinite plane: E = σ/(2ε₀), independent of distance.

> Exam answer layout: (i) state the symmetry and the direction of E, (ii) choose and sketch the Gaussian surface, (iii) evaluate the flux, (iv) find Q_enc, (v) solve for E. Each step earns marks.

## Unit 7. Electric potential

Because ∇ × E = 0, E is the gradient of a scalar:

$$
E = −∇V,       V(b) − V(a) = −∫ₐᵇ E · dl
V(r) = (1/4πε₀) ∫ ρ(r′)/𝓇 dτ′
∇²V = −ρ/ε₀ (Poisson);   ∇²V = 0 where there is no charge (Laplace)
$$

- V is a scalar: superposition is plain addition. This is why V is usually easier to find than E.
- Only differences of V matter. The usual reference is V = 0 at infinity (not allowed if the charge itself extends to infinity, like an infinite line).
- Equipotentials are perpendicular to E. E points "downhill" in V.

**Boundary conditions** at a surface charge σ:

$$
E⊥ above − E⊥ below = σ/ε₀;   E∥ is continuous;   V is continuous
$$

## Unit 8. Work and energy

The work to bring a charge Q from a to b is W = Q[V(b) − V(a)]. Potential is potential energy per unit charge.

$$
Point charges:  W = (1/4πε₀) Σ (pairs) qᵢqⱼ/𝓇ᵢⱼ = ½ Σ qᵢV(rᵢ)
Continuous:     W = ½ ∫ ρV dτ = (ε₀/2) ∫ E² dτ
$$

- Energy is stored in the field, with density ε₀E²/2.
- Energy is **not** linear: doubling the charges quadruples the energy, and the energy of two systems together is not the sum of their energies (there is a cross term).

## Unit 9. Conductors

In electrostatic equilibrium, free charges have moved until nothing pushes them further. Hence:

1. E = 0 inside the conductor.
2. ρ = 0 inside: any net charge sits on the surface.
3. The conductor is an equipotential.
4. Just outside, E is perpendicular to the surface with size σ/ε₀.

**Shielding.** An empty cavity inside a conductor has no field, whatever is outside (a Faraday cage). A charge q inside a cavity induces −q on the cavity wall and +q on the outer surface.

**Force on a conductor.** The surface feels an outward pressure ε₀E²/2 = σ²/(2ε₀).

**Capacitors.** C = Q/V depends only on geometry.

$$
Parallel plates:      C = ε₀A/d
Concentric spheres:   C = 4πε₀ab/(b − a)
Coaxial cylinders:    C = 2πε₀L/ln(b/a)
Energy stored:        W = ½CV² = Q²/(2C)
$$

> Common mistake: using E = σ/(2ε₀) next to a conductor. Next to a conductor E = σ/ε₀, because the field is zero on the inside, so all the flux goes out through one face of the pillbox.

> Try the simulators "Gauss's law" and "Potential and equipotentials", then check numbers with the Problem solvers for point charges, Gauss's law and capacitors.
