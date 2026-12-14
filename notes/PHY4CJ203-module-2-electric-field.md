---
title: "The Electric Field"
date: 2026-12-14
order: 3
unit: 5
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.1.3 (Eqs. 2.3 – 2.4, Example 2.1, Problem 2.2). This note explains the ideas in my own words.

## 1. Taking the test charge out

Point charges q₁, q₂, …, qₙ are at distances 𝓇₁, 𝓇₂, …, 𝓇ₙ from a test charge Q. By Coulomb's law and superposition the total force on Q is

$$
\mathbf{F}=\frac{1}{4\pi\epsilon_0}\left(\frac{q_1Q}{\sscr_1^{2}}\hat{\vscr}_1+\frac{q_2Q}{\sscr_2^{2}}\hat{\vscr}_2+\cdots\right)
=Q\left[\frac{1}{4\pi\epsilon_0}\left(\frac{q_1}{\sscr_1^{2}}\hat{\vscr}_1+\frac{q_2}{\sscr_2^{2}}\hat{\vscr}_2+\cdots\right)\right]
$$

Every term contains Q, so we can take it out of the bracket. What is left depends only on the **source charges** and on **where Q is**. We give it a name, the **electric field**:

$$
\mathbf{F}=Q\,\mathbf{E},\qquad
\mathbf{E}(\mathbf{r})\equiv\frac{1}{4\pi\epsilon_0}\sum_{i=1}^{n}\frac{q_i}{\sscr_i^{2}}\,\hat{\vscr}_i
$$

Here 𝓇ᵢ is the separation vector from the source charge qᵢ to the **field point** P at r.

## 2. What E means physically

- **E is the force per unit charge.** E(r) is the force that a test charge of +1 C *would* feel if it were placed at r. Its unit is N/C (later we will also write it as V/m).
- **E is a vector field.** It has a direction and a size at every point of space, and it changes from point to point.
- **E belongs to the sources.** It makes no reference to Q. Put a different test charge at P and the force changes in proportion to Q, but E stays the same.
- **The direction of E is the direction a positive test charge would be pushed.** A negative test charge is pushed the opposite way, since F = QE.

### Mechanics comparison: the gravitational field

You have already met this idea in mechanics. Near the Earth the force on a mass m is F = m g. The vector g = F/m is the **gravitational field**: force per unit mass, pointing down, the same for a cricket ball or a bus. The electric field plays the same role with charge in place of mass:

$$
\mathbf{g}=\frac{\mathbf{F}}{m}\qquad\longleftrightarrow\qquad \mathbf{E}=\frac{\mathbf{F}}{Q}
$$

> **SRK's tip:** The test charge is imagined to be **small**, so that it does not push the source charges around and change the very field you are trying to measure.

### Is the field real?

So far the field is just a useful middle step: find E from the sources, then F = QE. But it pays to think of E as a **real physical thing** filling the space around charges. Later we will see that fields carry energy, momentum and angular momentum, and that changes in them travel at the speed of light. Maxwell imagined fields as strains in a jelly-like "ether"; relativity removed the ether, but the field stayed. As Griffiths says, we cannot say what a field *is*, only how to calculate it and what it does.

[[sim:efield]]

## 3. Worked example: two equal charges (Griffiths Example 2.1)

Find the electric field a distance z above the midpoint between two equal charges q, a distance d apart.

**Set-up.** Put the charges on the x axis at x = ±d/2 and P on the z axis at (0, 0, z). Each charge is a distance

$$
\sscr=\sqrt{z^2+\left(\tfrac{d}{2}\right)^2}
$$

from P, and each line 𝓇 makes the same angle θ with the z axis, with cos θ = z/𝓇.

**Symmetry first.** The field E₁ of the left charge points up and to the right; E₂ of the right charge points up and to the left. Their **x components cancel**, and their **z components add**:

$$
E_z=2\,\frac{1}{4\pi\epsilon_0}\,\frac{q}{\sscr^{2}}\cos\theta
$$

**Result.**

$$
\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{2qz}{\left[z^2+(d/2)^2\right]^{3/2}}\,\hat{\mathbf{z}}
$$

**Check.** When z ≫ d, P is so far away that the two charges look like a single charge 2q. Setting d → 0 gives

$$
\mathbf{E}\approx\frac{1}{4\pi\epsilon_0}\,\frac{2q}{z^2}\,\hat{\mathbf{z}}
$$

which is the field of a point charge 2q, as it should be. Also, at z = 0 (the midpoint itself) E = 0: the two pushes cancel exactly.

> **SRK's tip:** Before you integrate or add anything, **use symmetry to decide which components cancel**. Then compute only the component that survives.

## 4. Worked example: equal and opposite charges (Griffiths Problem 2.2)

Same set-up, but the charge at x = +d/2 is −q.

Now E₁ (from +q at −d/2) points away from +q: up and to the right. E₂ (from −q at +d/2) points **towards** −q: down and to the right. This time the **z components cancel** and the **x components add**. The x component of each is (q/4πε₀𝓇²) sin θ with sin θ = (d/2)/𝓇:

$$
\mathbf{E}=2\,\frac{1}{4\pi\epsilon_0}\,\frac{q}{\sscr^{2}}\,\frac{d/2}{\sscr}\,\hat{\mathbf{x}}
=\frac{1}{4\pi\epsilon_0}\,\frac{qd}{\left[z^2+(d/2)^2\right]^{3/2}}\,\hat{\mathbf{x}}
$$

The field at P points parallel to the line of the charges, from +q towards −q. Far away (z ≫ d) it falls off as qd/z³, **faster** than 1/z², because from far away the two charges nearly cancel. This pair of equal and opposite charges is an **electric dipole**, which we will meet again in Chapter 3.

## 5. Worked example: numbers

Take q = 5 nC, d = 0.2 m and z = 0.1 m in Example 2.1. Then 𝓇² = 0.01 + 0.01 = 0.02 m², 𝓇³ = 2.83 × 10⁻³ m³, and

$$
E=\frac{(8.99\times10^{9})(2)(5\times10^{-9})(0.1)}{2.83\times10^{-3}}=3.18\times10^{3}\ \text{N/C}\quad\text{along }\hat{\mathbf{z}}
$$

An electron placed at P would feel a force eE = 5.09 × 10⁻¹⁶ N, pointing **down** (towards −ẑ), because its charge is negative.

## 6. Summary

> **Summary:** E(r) = (1/4πε₀) Σ qᵢ 𝓇̂ᵢ/𝓇ᵢ² is the force per unit charge at r, and F = QE. It depends only on the source charges and the field point, just as the gravitational field g = F/m depends only on the Earth and the place. Use symmetry to see which components cancel, and check limits: far from any bunch of charges, E looks like the field of their total charge.
