---
title: "Second Derivatives"
date: 2026-12-13
order: 14
unit: 2
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.7 (Eqs. 1.45 to 1.50, Problem 1.26). This note explains the ideas in my own words.

## 1. Five kinds of second derivative

The gradient, divergence and curl are the only first derivatives we can make with ∇. Applying ∇ twice gives five possible combinations:

- **Divergence of a gradient:** ∇ · (∇T), a scalar. This is the **Laplacian**.
- **Curl of a gradient:** ∇ × (∇T), always zero.
- **Gradient of a divergence:** ∇(∇ · v), a vector. It is seldom needed and has no special name. (It is **not** the same as the Laplacian of v.)
- **Divergence of a curl:** ∇ · (∇ × v), always zero.
- **Curl of a curl:** ∇ × (∇ × v) = ∇(∇ · v) − ∇²v.

(Divergence of a divergence and curl of a divergence make no sense, since ∇ · v is a scalar.)

## 2. The Laplacian

$$
\nabla^2T=\nabla\cdot(\nabla T)=\frac{\partial^2T}{\partial x^2}+\frac{\partial^2T}{\partial y^2}+\frac{\partial^2T}{\partial z^2}
$$

The Laplacian of a scalar is a scalar. For a vector, ∇²v means the Laplacian of each component: ∇²v = (∇²v_x) x̂ + (∇²v_y) ŷ + (∇²v_z) ẑ.

### Geometrical interpretation: the centre compared with its neighbours

In one dimension, d²T/dx² measures how much the graph bends (its curvature). A positive value means the graph is a "cup", and the value at a point is **below** the average of its two neighbours. A negative value means a "cap", with the point **above** its neighbours.

The Laplacian is the 3D version of the same idea. Draw a small circle (or sphere) of radius ρ around a point. Then, approximately,

$$
\big(\text{average of }T\text{ on the circle}\big)-T(\text{centre})\approx\frac{\rho^2}{4}\,\nabla^2T\qquad\left(\text{in 2D; }\tfrac{\rho^2}{6}\text{ in 3D}\right)
$$

- **∇²T > 0:** the point is lower than its surroundings (a dip, like the bottom of a bowl).
- **∇²T < 0:** the point is higher than its surroundings (a bump, like the top of a hill).
- **∇²T = 0:** the point is exactly the average of its neighbours. Such a function has **no local maxima or minima** inside a region; its extremes are on the boundary.

> **SRK's tip:** Think of the Laplacian as "neighbours minus me". Picture a stretched rubber sheet: if the sheet around you is higher than you, ∇²T is positive and the tension pulls you up.

Try it below. Move the probe and change the radius ρ. The panel compares the average on the circle with the value at the centre, and uses the formula above to estimate ∇²T. For a small circle, the estimate matches the exact value. Choose **Unloaded rubber sheet** to see a function whose every point equals the average of its neighbours.

[[sim:laplacian]]

### Physical examples of the Laplacian

- **A stretched sheet at rest:** a rubber sheet or soap film stretched on a bent wire frame, with nothing pressing on it, settles where the net tension force on every piece is zero. Its height u then obeys ∇²u = 0 (Laplace's equation): every point is at the average height of its neighbours, so the sheet has no bumps or dips except at the frame.
- **Gravity:** the gravitational potential Φ (potential energy per unit mass) obeys ∇²Φ = 4πGρ, where ρ is the mass density (Poisson's equation). Inside a planet ∇²Φ > 0; in empty space ∇²Φ = 0.
- **Waves on a stretched membrane (a drum):** ∂²u/∂t² = c² ∇²u. A piece of the membrane that is lower than its neighbours (∇²u > 0) is pulled up by the tension, just as a stretched string is pulled towards the average of its neighbours.

## 3. The curl of a gradient is always zero

$$
\nabla\times(\nabla T)=0
$$

Proof for the z component: (∇ × ∇T)_z = ∂/∂x (∂T/∂y) − ∂/∂y (∂T/∂x) = 0, because the order of partial differentiation does not matter (for well-behaved functions). The x and y components are similar.

**Geometrical meaning:** a gradient field points uphill everywhere. You cannot walk uphill all the way round a closed loop and come back to the same height, so a gradient field can never swirl.

**Physical meaning:** a force that comes from a potential energy, F = −∇U (gravity, a spring), automatically has ∇ × F = 0. Such forces are **conservative**: the work they do between two points does not depend on the path, and the work around any closed path is zero. Lifting a book up the stairs and down again leaves no net work by gravity. (Friction is not conservative and cannot be written as −∇U.)

## 4. The divergence of a curl is always zero

$$
\nabla\cdot(\nabla\times\mathbf{v})=0
$$

Proof: write it out, and the six terms cancel in pairs, again because ∂²/∂x∂y = ∂²/∂y∂x, and so on.

**Geometrical meaning:** a field that is purely the "swirl" of another field has no sources or sinks; its lines close on themselves.

**Physical meaning:** the vorticity of a fluid is a curl, ω = ∇ × v. So ∇ · ω = 0: vortex lines never start or end inside the fluid. They form closed loops (like a smoke ring) or run to the edge of the fluid (like a tornado touching the ground). Also, the velocity of water, which cannot be squeezed, can be written as a curl, v = ∇ × A; then ∇ · v = 0 automatically.

## 5. The curl of a curl

$$
\nabla\times(\nabla\times\mathbf{v})=\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}
$$

This is the operator version of the BAC-CAB rule for triple products. In the mechanics of elastic solids it separates the two kinds of earthquake waves: compression waves (P waves, from the ∇(∇ · u) part) and shear waves (S waves, from the ∇ × (∇ × u) part), where u is how far each bit of rock is displaced.

## 6. Worked examples

### Example A: the Laplacian of r²

T = x² + y² + z² (the square of the distance from the origin). Then ∂²T/∂x² = 2, and the same for y and z, so ∇²T = 6. Positive everywhere: every point is below the average of its neighbours, like the bottom of a bowl. (In the window, **Bowl** shows the 2D version 0.3(x² + y²), whose Laplacian is 0.3 × 4 = 1.2.)

### Example B (Griffiths Problem 1.26)

**(a) T = x² + 2xy + 3z + 4.** ∂²T/∂x² = 2, ∂²T/∂y² = 0, ∂²T/∂z² = 0, so ∇²T = 2.

**(b) T = sin x sin y sin z.** Each second derivative gives −sin x sin y sin z, so ∇²T = −3T. Where T is positive (a hump), the Laplacian is negative, as the "neighbours minus me" picture says.

### Example C: checking that the curl of a gradient vanishes

T = x y z gives ∇T = yz x̂ + xz ŷ + xy ẑ. The x component of its curl is ∂(xy)/∂y − ∂(xz)/∂z = x − x = 0. The y component is ∂(yz)/∂z − ∂(xy)/∂x = y − y = 0, and the z component is ∂(xz)/∂x − ∂(yz)/∂y = z − z = 0. ✓

### Example D: a spring force is conservative

For a mass on a 2D spring, F = −k x x̂ − k y ŷ = −∇(½ k (x² + y²)). Its curl is (∂(−k y)/∂x − ∂(−k x)/∂y) ẑ = 0, as it must be. The work done by the spring between two points depends only on their distances from the centre, not on the path taken.

> **Summary:** The Laplacian ∇²T = ∇ · ∇T compares a point with the average of its neighbours (a stretched sheet, gravity). Two second derivatives always vanish: ∇ × (∇T) = 0 (conservative forces) and ∇ · (∇ × v) = 0 (vortex lines never end). And ∇ × (∇ × v) = ∇(∇ · v) − ∇²v.
