---
title: "Field Lines, Flux, and Gauss's Law"
date: 2026-12-27
order: 5
unit: 6
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.2.1 (Eqs. 2.10 – 2.14, Figs. 2.12 – 2.16). This note explains the ideas in my own words.

## 1. Why we need more than Coulomb's law

In principle, Coulomb's law and superposition already solve every electrostatics problem: E(r) = (1/4πε₀) ∫ 𝓇̂ dq/𝓇². In practice, these integrals are often hard, even for simple shapes (try the spherical shell of Problem 2.7). Much of electrostatics is a toolkit for **avoiding** these integrals, and it starts with two questions: what are the **divergence** and the **curl** of E? This note looks at the divergence through Gauss's law.

## 2. Field lines

The field of a point charge q at the origin is

$$
\mathbf{E}(\mathbf{r})=\frac{1}{4\pi\epsilon_0}\,\frac{q}{r^2}\,\hat{\mathbf{r}}
$$

Instead of drawing many arrows, we join them into **field lines**. The direction of a line at any point is the direction of E there. The **strength** of the field is shown by how **crowded** the lines are: close together near the charge, spread out far away.

Rules for drawing field lines:

- They **start on positive charges and end on negative charges** (or go off to infinity). They never just stop in empty space.
- The number of lines is **proportional to the charge**: if q gets 8 lines, 2q gets 16.
- They leave a point charge **evenly in all directions**.
- They **never cross**: at a crossing E would point two ways at once.

In three dimensions, n lines spread over a sphere of area 4πr², so their density falls as n/4πr², exactly like the 1/r² of Coulomb's law. (A flat drawing is misleading: there the density goes as 1/r.)

> **SRK's tip:** Think of a pincushion with needles sticking out evenly in all directions. That 3D picture, not the flat drawing, is what makes "density of lines = strength of field" exactly right.

## 3. Flux

The **flux** of E through a surface S is

$$
\Phi_E\equiv\int_{\mathcal{S}}\mathbf{E}\cdot d\mathbf{a}
$$

It measures the **number of field lines passing through S**. The dot product picks out only the part of the area facing the field: a patch tilted edge-on to E catches no lines at all.

### Mechanics comparison

Flux is the same idea as the rate of flow of water through a net in a stream (section 1.3 of the vector-analysis notes). If the water velocity is v, the volume of water crossing the net per second is ∫ v · da. A net held edge-on to the flow catches nothing; a net facing the flow catches the most.

## 4. Gauss's law

Take a closed surface. Every field line that starts on a positive charge **inside** must either come out through the surface or end on a negative charge inside. A charge **outside** sends its lines in on one side and out on the other, so it adds **nothing** to the net flux. So the flux out of a closed surface should measure the charge inside.

**Point charge at the centre of a sphere.** On a sphere of radius r, E and da = r² sinθ dθ dφ r̂ are both along r̂:

$$
\oint\mathbf{E}\cdot d\mathbf{a}=\int\frac{1}{4\pi\epsilon_0}\frac{q}{r^2}\,r^2\sin\theta\,d\theta\,d\phi=\frac{q}{\epsilon_0}
$$

The radius **cancels**: the area grows as r² while the field falls as 1/r². The same number of lines crosses every sphere, and indeed **any closed surface** around q, whatever its shape.

**Many charges.** By superposition E = E₁ + E₂ + …, so the fluxes add, and each charge inside contributes qᵢ/ε₀. This gives **Gauss's law** in integral form:

$$
\oint_{\mathcal{S}}\mathbf{E}\cdot d\mathbf{a}=\frac{1}{\epsilon_0}\,Q_{\text{enc}}
$$

where Q_enc is the total charge enclosed by the surface.

> **SRK's tip:** Gauss's law contains nothing beyond Coulomb's law plus superposition, but it depends completely on the **1/r²** form. With any other power, the r's would not cancel and the flux would depend on the surface.

The same is true of Newton's gravity, which is also 1/r². Gravity has its own Gauss's law, ∮ g · da = −4πG M_enc, and every trick in the next note works for gravity too.

[[sim:gaussflux]]

## 5. The differential form

Apply the divergence theorem to the left side and write Q_enc = ∫ ρ dτ:

$$
\int_{\mathcal{V}}(\nabla\cdot\mathbf{E})\,d\tau=\int_{\mathcal{V}}\frac{\rho}{\epsilon_0}\,d\tau
$$

This holds for **every** volume, so the integrands must be equal:

$$
\nabla\cdot\mathbf{E}=\frac{\rho}{\epsilon_0}
$$

This is **Gauss's law in differential form**. It says that charge is the **source** of E: field lines spread out (positive divergence) wherever there is positive charge, and nowhere else. In empty space ∇ · E = 0, which is why field lines cannot begin or end there. The integral form is better for point, line and surface charges; the differential form is tidier for smooth distributions.

## 6. Worked examples

### Example A: a field given, find the charge (Griffiths Problem 2.9)

In some region E = k r³ r̂ (spherical coordinates). Find ρ, and the charge in a sphere of radius R.

Using the divergence in spherical coordinates,

$$
\rho=\epsilon_0\nabla\cdot\mathbf{E}=\epsilon_0\,\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\,kr^3\right)=5\epsilon_0kr^2
$$

**Way 1** (integrate ρ): Q = ∫₀ᴿ 5ε₀kr² · 4πr² dr = 4πε₀kR⁵.

**Way 2** (Gauss's law at r = R): Q = ε₀ ∮ E · da = ε₀ (kR³)(4πR²) = 4πε₀kR⁵. The two agree.

### Example B: a charge at the corner of a cube (Griffiths Problem 2.10)

A charge q sits at one corner of a cube. What is the flux through one of the three faces that do **not** touch that corner?

Put **eight** such cubes together around q to make a big cube with q at its centre. The big cube's flux is q/ε₀, shared equally by its 24 outer faces (each small cube gives 3 of them). The faces through the corner get no flux (E lies in them). So

$$
\Phi_{\text{one far face}}=\frac{q}{24\,\epsilon_0}
$$

> **SRK's tip:** When the charge is not at a symmetric spot, **build** a bigger, symmetric surface out of copies, then share the flux equally.

## 7. Summary

> **Summary:** Field lines show the direction of E by their direction and its size by their density. The flux ∮E · da counts the lines leaving a closed surface. Because Coulomb's law is 1/r², the flux depends only on the charge inside: ∮E · da = Q_enc/ε₀, or ∇ · E = ρ/ε₀. Charges outside add nothing.
