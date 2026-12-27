---
title: "Introduction to Potential"
date: 2026-12-27
order: 8
unit: 7
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.3.1 (Eqs. 2.21 – 2.23, Problem 2.20). This note explains the ideas in my own words.

## 1. From ∇ × E = 0 to a potential

The electric field is a special kind of vector field: its curl is zero. So the line integral of E between two points does not depend on the path (section 2.2.4). We can use this to define a **scalar** function. Fix a **reference point** O and define the **electric potential**

$$
V(\mathbf{r})\equiv-\int_{\mathcal{O}}^{\mathbf{r}}\mathbf{E}\cdot d\mathbf{l}
$$

Because ∫E · dl is path independent, this gives a single, well-defined number at every point r. The minus sign is a convention, chosen so that V is high near positive charges.

## 2. Potential difference

The difference in potential between two points a and b is

$$
V(\mathbf{b})-V(\mathbf{a})=-\int_{\mathcal{O}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l}+\int_{\mathcal{O}}^{\mathbf{a}}\mathbf{E}\cdot d\mathbf{l}=-\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l}
$$

The reference point drops out: only the field between a and b matters.

## 3. E is minus the gradient of V

By the fundamental theorem for gradients (section 1.3.3),

$$
V(\mathbf{b})-V(\mathbf{a})=\int_{\mathbf{a}}^{\mathbf{b}}(\nabla V)\cdot d\mathbf{l}
$$

Comparing with the line above, for **any** a and b,

$$
\int_{\mathbf{a}}^{\mathbf{b}}(\nabla V)\cdot d\mathbf{l}=-\int_{\mathbf{a}}^{\mathbf{b}}\mathbf{E}\cdot d\mathbf{l}\qquad\Rightarrow\qquad \mathbf{E}=-\nabla V
$$

### Physical and geometrical meaning

- **E points "downhill" in V**, the way V decreases fastest. A positive charge released at rest moves towards lower potential.
- **|E| is the steepness** of V: the potential drops fastest where the field is strongest.
- Surfaces of constant V are called **equipotentials**. E is always **perpendicular** to them, just as the gradient is perpendicular to contour lines on a map.

### Mechanics comparison

This is exactly how a conservative force relates to potential energy in mechanics: F = −∇U. Near the Earth, the gravitational potential (energy per unit mass) is gh, and the field g points straight down, towards lower gh. A ball rolls downhill on a landscape of U; a positive charge "rolls" downhill on a landscape of V.

> **SRK's tip:** V is a **scalar**: one number at each point. E has three components. Working with V and then taking −∇V is almost always easier than adding vectors.

[[sim:potland]]

## 4. Worked examples

### Example A: a point charge

For q at the origin and O at infinity:

$$
V(r)=-\int_{\infty}^{r}\frac{1}{4\pi\epsilon_0}\frac{q}{r^{\prime2}}\,dr^{\prime}=\frac{1}{4\pi\epsilon_0}\frac{q}{r}
$$

Check: −∇V = −(dV/dr) r̂ = (1/4πε₀)(q/r²) r̂ = E. ✓

### Example B: a field that cannot have a potential (Griffiths Problem 2.20)

E₁ = k[xy x̂ + 2yz ŷ + 3xz ẑ] has a non-zero curl, so the line integral depends on the path and no potential exists: E₁ is not an electrostatic field.

E₂ = k[y² x̂ + (2xy + z²) ŷ + 2yz ẑ] has zero curl. Find its potential with O at the origin. Go along x, then y, then z:

$$
\begin{aligned}
&\text{(i) along x from }(0,0,0)\text{ to }(x,0,0):\ E_x=ky^2=0\ \Rightarrow\ 0\\
&\text{(ii) along y to }(x,y,0):\ E_y=k(2xy+0)\ \Rightarrow\ \int_0^{y}2kxy^{\prime}\,dy^{\prime}=kxy^2\\
&\text{(iii) along z to }(x,y,z):\ E_z=2kyz^{\prime}\ \Rightarrow\ \int_0^{z}2kyz^{\prime}\,dz^{\prime}=kyz^2
\end{aligned}
$$

$$
V(x,y,z)=-k\left(xy^2+yz^2\right)
$$

Check: −∇V = k(y² x̂ + (2xy + z²) ŷ + 2yz ẑ) = E₂. ✓

## 5. Summary

> **Summary:** Because ∇ × E = 0, the potential V(r) = −∫ from O to r of E · dl is well defined. Differences in V depend only on E: V(b) − V(a) = −∫ₐᵇ E · dl. The field is E = −∇V: it points downhill in V and is perpendicular to the equipotentials, just as a conservative force is F = −∇U in mechanics.
