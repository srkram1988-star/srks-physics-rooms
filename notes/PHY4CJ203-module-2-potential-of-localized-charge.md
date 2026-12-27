---
title: "The Potential of a Localized Charge Distribution"
date: 2026-12-27
order: 11
unit: 7
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.3.4 (Eqs. 2.26 – 2.30, Example 2.8, Fig. 2.35, Problems 2.25 – 2.29). This note explains the ideas in my own words.

## 1. Point charges

For a point charge q at the origin, with O at infinity,

$$
V(r)=-\frac{1}{4\pi\epsilon_0}\int_{\infty}^{r}\frac{q}{r^{\prime2}}\,dr^{\prime}=\frac{1}{4\pi\epsilon_0}\frac{q}{r}
$$

For a charge at r′, replace r by the distance 𝓇 from the charge to the field point:

$$
V(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\frac{q}{\sscr}
$$

For many point charges, by superposition,

$$
V(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\sum_{i=1}^{n}\frac{q_i}{\sscr_i}
$$

## 2. Continuous distributions

Chop the charge into pieces dq and add:

$$
V(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{1}{\sscr}\,dq
$$

For a volume charge,

$$
V(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{\rho(\mathbf{r}^{\prime})}{\sscr}\,d\tau^{\prime}
$$

and for line and surface charges

$$
V(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{\lambda(\mathbf{r}^{\prime})}{\sscr}\,dl^{\prime},\qquad V(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{\sigma(\mathbf{r}^{\prime})}{\sscr}\,da^{\prime}
$$

These all assume the reference point is at infinity, so the charge must be **localized** (not stretching to infinity).

### Why this is easier than Coulomb's law

Compare with E = (1/4πε₀) ∫ 𝓇̂ dq/𝓇². In the potential there is **no unit vector** 𝓇̂ to worry about: each piece contributes a plain number, and the numbers simply add. Once V is known, E = −∇V. This is usually the quickest route to E.

> **SRK's tip:** If you only need E on a symmetry axis, you still need V **near** the axis to take the gradient in all directions. On the axis of a ring or disk, symmetry tells you E is along the axis, so E = −dV/dz there is enough.

[[sim:contpot]]

## 3. The triangle of electrostatics

Griffiths summarises all the relations between ρ, E and V in one picture (Fig. 2.35):

| From → to | Formula |
|---|---|
| ρ → E | E = (1/4πε₀) ∫ (ρ/𝓇²) 𝓇̂ dτ′ |
| E → ρ | ρ = ε₀ ∇ · E (and ∇ × E = 0) |
| ρ → V | V = (1/4πε₀) ∫ (ρ/𝓇) dτ′ |
| V → ρ | ρ = −ε₀ ∇²V |
| V → E | E = −∇V |
| E → V | V = −∫ from O to r of E · dl |

## 4. Example: a spherical shell by direct integration (Griffiths Example 2.8)

A shell of radius R with uniform σ. Put the field point P on the z axis at distance z. A ring on the shell at polar angle θ′ has area 2πR² sinθ′ dθ′, and every point of it is at distance

$$
\sscr=\sqrt{R^2+z^2-2Rz\cos\theta^{\prime}}
$$

from P (law of cosines). So

$$
V(z)=\frac{1}{4\pi\epsilon_0}\int_0^{\pi}\frac{\sigma\,2\pi R^2\sin\theta^{\prime}\,d\theta^{\prime}}{\sqrt{R^2+z^2-2Rz\cos\theta^{\prime}}}=\frac{1}{4\pi\epsilon_0}\frac{2\pi R\sigma}{z}\left[\sqrt{(R+z)^2}-\sqrt{(R-z)^2}\right]
$$

The square root must be taken **positive**: √((R − z)²) = R − z inside but z − R outside. With q = 4πR²σ:

$$
V=\frac{1}{4\pi\epsilon_0}\frac{q}{z}\ \ (\text{outside}),\qquad V=\frac{1}{4\pi\epsilon_0}\frac{q}{R}\ \ (\text{inside})
$$

the same as Example 2.7, which used Gauss's law first.

## 5. Example: a ring and a disk

**Ring** (radius R, charge q), point on the axis at height z: every piece is at 𝓇 = √(z² + R²), so

$$
V=\frac{1}{4\pi\epsilon_0}\frac{q}{\sqrt{z^2+R^2}},\qquad E_z=-\frac{dV}{dz}=\frac{1}{4\pi\epsilon_0}\frac{qz}{(z^2+R^2)^{3/2}}
$$

This repeats Problem 2.5 with almost no effort.

**Disk** (radius R, uniform σ): add rings of radius s′,

$$
V=\frac{1}{4\pi\epsilon_0}\int_0^R\frac{\sigma\,2\pi s^{\prime}\,ds^{\prime}}{\sqrt{z^2+s^{\prime2}}}=\frac{\sigma}{2\epsilon_0}\left(\sqrt{z^2+R^2}-z\right)
$$

and E_z = −dV/dz = (σ/2ε₀)[1 − z/√(z² + R²)], which agrees with Problem 2.6.

## 6. Example with numbers

A ring of radius 1 m carries 2 nC. At z = 1.2 m: V = (8.99 × 10⁹)(2 × 10⁻⁹)/√(1.44 + 1) = 17.98/1.562 = 11.5 V.

## 7. Summary

> **Summary:** For a localized charge, V = (1/4πε₀) ∫ dq/𝓇, with O at infinity. Contributions are plain numbers that add, so V is usually easier to find than E; then E = −∇V. The six links between ρ, E and V form the "triangle" of electrostatics.
