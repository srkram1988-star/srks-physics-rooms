---
title: "Continuous Charge Distributions"
date: 2026-12-14
order: 4
unit: 5
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.1.4 (Eqs. 2.5 – 2.9, Example 2.2, Problems 2.3 – 2.8). This note explains the ideas in my own words.

## 1. From a sum to an integral

The field formula E = (1/4πε₀) Σ qᵢ 𝓇̂ᵢ/𝓇ᵢ² assumes the sources are separate point charges. Often the charge is instead **spread out continuously**: along a wire, over a plate, or through a volume. Then we chop the charge into tiny pieces dq, treat each piece as a point charge, and add up their fields. The sum becomes an integral:

$$
\mathbf{E}(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{1}{\sscr^{2}}\,\hat{\vscr}\,dq
$$

This is exactly what we do in mechanics when we find the centre of mass or the gravitational pull of a rod: replace the masses mᵢ by dm = λ dl and integrate.

## 2. Line, surface and volume charge

How we write dq depends on how the charge is spread:

| Charge spread along | Density | Piece of charge |
|---|---|---|
| a line | λ: charge per unit length (C/m) | dq = λ dl′ |
| a surface | σ: charge per unit area (C/m²) | dq = σ da′ |
| a volume | ρ: charge per unit volume (C/m³) | dq = ρ dτ′ |

So the field is

$$
\begin{aligned}
\text{line:}\quad&\mathbf{E}(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{\lambda(\mathbf{r}^{\prime})}{\sscr^{2}}\,\hat{\vscr}\,dl^{\prime}\\
\text{surface:}\quad&\mathbf{E}(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{\sigma(\mathbf{r}^{\prime})}{\sscr^{2}}\,\hat{\vscr}\,da^{\prime}\\
\text{volume:}\quad&\mathbf{E}(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\int\frac{\rho(\mathbf{r}^{\prime})}{\sscr^{2}}\,\hat{\vscr}\,d\tau^{\prime}
\end{aligned}
$$

The volume formula is the most general case and is itself often called "Coulomb's law". In all of them, **𝓇 is the vector from the piece dq (at the source point r′) to the field point r**. The primes mark source coordinates, which are integrated over; the field point r is held fixed.

> **SRK's tip:** The unit vector 𝓇̂ is **not constant**: it points a different way for every piece dq, so you cannot take it outside the integral. Always split the integrand into **Cartesian components** (x̂, ŷ, ẑ are constant and can come out), even if you use s, φ or θ to do the integral.

[[sim:contcharge]]

## 3. Worked example: a straight line segment (Griffiths Example 2.2)

Find the field a distance z above the midpoint of a straight segment of length 2L carrying a uniform line charge λ.

**Set-up.** Put the segment on the x axis from −L to L and P at (0, 0, z). For the piece at x:

$$
\mathbf{r}=z\,\hat{\mathbf{z}},\quad \mathbf{r}^{\prime}=x\,\hat{\mathbf{x}},\quad dl^{\prime}=dx,\qquad
\vscr=z\,\hat{\mathbf{z}}-x\,\hat{\mathbf{x}},\quad \sscr=\sqrt{z^2+x^2},\quad \hat{\vscr}=\frac{z\,\hat{\mathbf{z}}-x\,\hat{\mathbf{x}}}{\sqrt{z^2+x^2}}
$$

**Integrate, component by component.**

$$
\mathbf{E}=\frac{\lambda}{4\pi\epsilon_0}\left[z\,\hat{\mathbf{z}}\int_{-L}^{L}\frac{dx}{(z^2+x^2)^{3/2}}-\hat{\mathbf{x}}\int_{-L}^{L}\frac{x\,dx}{(z^2+x^2)^{3/2}}\right]
$$

The second integral is zero: its integrand is odd in x, which is the maths of "the pieces at +x and −x cancel sideways". The first is a standard integral:

$$
\int_{-L}^{L}\frac{dx}{(z^2+x^2)^{3/2}}=\left.\frac{x}{z^2\sqrt{z^2+x^2}}\right|_{-L}^{L}=\frac{2L}{z^2\sqrt{z^2+L^2}}
$$

$$
\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{2\lambda L}{z\sqrt{z^2+L^2}}\,\hat{\mathbf{z}}
$$

**Checks.**

- **Far away (z ≫ L):** E ≈ (1/4πε₀)(2λL)/z². From far away the segment looks like a point charge q = 2λL.
- **Infinite wire (L → ∞):** √(z² + L²) → L, so

$$
\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{2\lambda}{z}\,\hat{\mathbf{z}}
$$

The field of an infinite line falls off as 1/z, not 1/z²: however far away you go, there is always more charge "in view".

> **SRK's tip:** Always test your answer in a limit you already understand (very far away, very long, very large). If it doesn't reduce to a point charge, an infinite wire or an infinite sheet as it should, there is a mistake.

## 4. More shapes (Griffiths Problems 2.3 – 2.8)

The same method gives these results. Each can be checked with the problem solvers for this topic.

**Above one end of a segment of length L (Problem 2.3).** Now nothing cancels sideways:

$$
\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{\lambda}{z}\left[\left(-1+\frac{z}{\sqrt{z^2+L^2}}\right)\hat{\mathbf{x}}+\frac{L}{\sqrt{z^2+L^2}}\,\hat{\mathbf{z}}\right]
$$

**Above the centre of a ring of radius R (Problem 2.5).** Every piece is the same distance √(z² + R²) away, and the sideways parts cancel round the ring:

$$
\mathbf{E}=\frac{1}{4\pi\epsilon_0}\,\frac{(2\pi R\lambda)\,z}{(z^2+R^2)^{3/2}}\,\hat{\mathbf{z}}
$$

**Above the centre of a disk of radius R (Problem 2.6).** Build the disk from rings of radius s′ and width ds′, each carrying dq = σ 2πs′ ds′:

$$
\mathbf{E}=\frac{\sigma}{2\epsilon_0}\left[1-\frac{z}{\sqrt{z^2+R^2}}\right]\hat{\mathbf{z}}
$$

For R → ∞ this becomes σ/2ε₀, the same at every height: the field of an infinite sheet.

**Spherical shell and solid ball (Problems 2.7, 2.8).** Outside, both give E = q/(4πε₀z²), as if all the charge were at the centre. Inside a shell E = 0; inside a uniform ball E = qz/(4πε₀R³), growing linearly from the centre. This is the same as Newton's shell theorem for gravity: a hollow planet pulls nothing inside it.

## 5. Worked example: numbers for a ring

A ring of radius R = 0.1 m carries q = 10 nC. Find E on its axis at z = 0.05 m.

$$
E=\frac{(8.99\times10^{9})(10\times10^{-9})(0.05)}{(0.0025+0.01)^{3/2}}=\frac{4.50}{1.40\times10^{-3}}=3.22\times10^{3}\ \text{N/C}
$$

pointing along the axis, away from the ring. At the centre (z = 0) the field is zero, and it is largest at z = R/√2 ≈ 0.071 m.

## 6. Summary

> **Summary:** For spread-out charge, chop it into pieces dq = λ dl′, σ da′ or ρ dτ′, treat each as a point charge and integrate: E = (1/4πε₀) ∫ 𝓇̂ dq/𝓇². 𝓇 runs from the piece to the field point, and 𝓇̂ changes from piece to piece, so integrate in Cartesian components. Use symmetry to kill the components that cancel, and check the far and infinite limits.
