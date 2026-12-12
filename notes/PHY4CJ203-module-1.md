---
title: Vector analysis: the toolkit for the whole course
date: 2026-12-12
---

Everything in Electrodynamics is written in the language of vectors and their derivatives. Learn this module well and the rest of the course becomes much easier. Reference: Griffiths, *Introduction to Electrodynamics*, Chapter 1 (sections 1.1 to 1.4).

## Unit 1. Vector algebra

A vector has a size and a direction. In components, **A** = Aₓ x̂ + A_y ŷ + A_z ẑ.

$$
A · B = AB cos θ = AₓBₓ + A_yB_y + A_zB_z
|A × B| = AB sin θ, direction by the right-hand rule
$$

- The **dot product** is a number. It is zero when the vectors are perpendicular, and A · A = A².
- The **cross product** is a vector perpendicular to both. It is zero when the vectors are parallel, and A × B = −B × A.
- For unit vectors: x̂ × ŷ = ẑ, ŷ × ẑ = x̂, ẑ × x̂ = ŷ (go round the cycle x → y → z).

**Triple products.** A · (B × C) is the volume of the box made by the three vectors; you may cycle the letters freely. The vector triple product follows the "BAC minus CAB" rule:

$$
A × (B × C) = B(A · C) − C(A · B)
$$

**Position, displacement and separation.** The source point **r′** is where a charge sits; the field point **r** is where we want the field. The separation vector 𝓇 = r − r′ points from the source to the field point. Get comfortable with this notation now; Coulomb's law and the Biot–Savart law are both written with 𝓇.

> Exam habit: whenever you write a field formula, say in words which point is the source and which is the field point.

## Unit 2. Differential calculus

The del operator ∇ = x̂ ∂/∂x + ŷ ∂/∂y + ẑ ∂/∂z acts in three ways.

- **Gradient** ∇T (on a scalar): points the way T increases fastest; its size is that steepest slope. dT = ∇T · dl.
- **Divergence** ∇ · v (on a vector, gives a scalar): how much v spreads out from a point. Positive at a source, negative at a sink.
- **Curl** ∇ × v (on a vector, gives a vector): how much v swirls around a point. Imagine a tiny paddle wheel placed in the flow.

$$
∇ · v = ∂vₓ/∂x + ∂v_y/∂y + ∂v_z/∂z
∇ × v = (∂v_z/∂y − ∂v_y/∂z) x̂ + (∂vₓ/∂z − ∂v_z/∂x) ŷ + (∂v_y/∂x − ∂vₓ/∂y) ẑ
$$

**Second derivatives you must know.**

1. The curl of a gradient is always zero: ∇ × (∇T) = 0.
2. The divergence of a curl is always zero: ∇ · (∇ × v) = 0.
3. The divergence of a gradient is the Laplacian, ∇²T.

These two zeros are why we can write E = −∇V (because ∇ × E = 0) and B = ∇ × A (because ∇ · B = 0).

**Product rules** work like ordinary calculus, but keep track of dots and crosses, for example ∇ · (fA) = f(∇ · A) + A · (∇f).

> Use the Simulation lab: in "Divergence and curl", the swirling field has curl but no divergence; the spreading field has divergence but no curl.

## Unit 3. Integral calculus

- **Line integral** ∫ v · dl along a path. Work done by a force is the classic example. In general the answer depends on the path.
- **Surface integral** ∫ v · da over a surface. This is the flux of v. For a closed surface, da points outward.
- **Volume integral** ∫ T dτ over a region. Total charge is ∫ ρ dτ.

The three fundamental theorems all say: integrating a derivative over a region gives the function on the boundary.

$$
Gradient theorem:     ∫ₐᵇ (∇T) · dl = T(b) − T(a)
Divergence theorem:   ∫_V (∇ · v) dτ = ∮_S v · da
Stokes' theorem:      ∫_S (∇ × v) · da = ∮_C v · dl
$$

Consequences of the gradient theorem: the line integral of a gradient is independent of path, and round any closed loop it is zero.

> When checking a theorem in an exam problem, compute both sides separately and show they agree. Examiners award marks for each side.

**Integration by parts** in vector form, ∫ f(∇ · A) dτ = −∫ A · (∇f) dτ + ∮ fA · da, is used later to derive energy formulas.

## Unit 4. Curvilinear coordinates

Use spherical coordinates for anything with a centre, cylindrical for anything with an axis.

$$
Spherical:    x = r sin θ cos φ,  y = r sin θ sin φ,  z = r cos θ
dτ = r² sin θ dr dθ dφ,   da (on a sphere) = r² sin θ dθ dφ r̂
Cylindrical:  x = s cos φ,  y = s sin φ,  z = z
dτ = s ds dφ dz
$$

θ runs from 0 to π (measured from the z axis); φ runs from 0 to 2π.

**Common mistakes**

1. Treating r̂, θ̂, φ̂ as constant. They change direction from point to point, so convert to x̂, ŷ, ẑ before integrating a vector.
2. Forgetting the r² sin θ in the volume element. Quick check: ∫ dτ over a sphere must give (4/3)πR³.
3. Using the Cartesian formula for divergence with spherical components. In spherical coordinates, ∇ · v = (1/r²) ∂(r²v_r)/∂r + (1/r sin θ) ∂(sin θ v_θ)/∂θ + (1/r sin θ) ∂v_φ/∂φ.

> Try the Problem solvers for this module: the vector calculator, the gradient and Laplacian solver, the divergence and curl solver, and the coordinate converter all show their working.
