---
title: "The Divergence"
date: 2026-12-13
order: 11
unit: 2
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.4 (Eq. 1.40, Example 1.4). This note explains the ideas in my own words.

## 1. Definition

Apply the del operator to a vector function v(x, y, z) with a **dot product**:

$$
\nabla\cdot\mathbf{v}=\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}+\frac{\partial v_z}{\partial z}
$$

The result is a **scalar**: one number at each point. So divergence turns a vector field into a scalar field. (Note that "∇ · v" only makes sense for a vector v; the divergence of a scalar is meaningless.)

## 2. Geometrical interpretation: how much the field spreads out

Divergence measures how much the vector field **spreads out (diverges) from a point**.

- **Positive divergence:** the arrows point away from the point, more is coming out than going in. The point acts as a **source**.
- **Negative divergence:** the arrows close in on the point. The point is a **sink**.
- **Zero divergence:** whatever flows in also flows out.

Griffiths' picture: think of v as the velocity of water on the surface of a pond. Sprinkle sawdust on the water. Where the divergence is positive, the sawdust spreads out (as if a hidden spring is feeding water from below). Where it is negative, the sawdust bunches together (as if water is draining away).

A good way to check the sign at a point is to draw a **small imaginary box** around it and compare the flow coming out with the flow going in:

$$
\nabla\cdot\mathbf{v}\approx\frac{\text{net outward flow through the small box}}{\text{volume of the box}}
$$

This "outflow per unit volume" idea will become the **divergence theorem** in section 1.3.4.

> **SRK's tip:** Arrows that merely point the same way do not mean zero divergence. What matters is whether the arrows get **longer or shorter** as you move along them. A field that speeds up along its own direction (like v = x x̂) has positive divergence even though all the arrows are parallel.

Try it below. The window is in 3D: drag it to turn and tilt, and use the sliders to move the closed surface anywhere in space and change its size. For the straight flows (uniform and growing) the surface is a small **box**; for the flows with spherical symmetry (source, sink, point source) it is a **sphere**, the natural shape for a field that points radially. Each part of the surface is coloured by the flow through it: **red** where the flow comes out, **blue** where it goes in, and **clear** where the flow runs along the surface. Only the part of v **perpendicular** to the surface carries anything through it (flux = v · da); flow parallel to the surface crosses nothing. Turn the box until a face is edge-on to see this. The readouts add up the flux over the whole surface (the net outflow) and divide by the volume inside: that number matches ∇ · v.

The window opens with two examples from a wash basin. There v is the flow of the water along the basin, and the closed surface is a glass ring standing in the water:

| Example | Divergence | Meaning |
|---|---|---|
| Water spreading from a faucet | Positive (> 0) | Source: expanding outward |
| Water spiraling down a drain | Negative (< 0) | Sink: converging inward |

Place the ring round the coloured circle, where the water arrives or leaves: the net outflow is positive for the faucet and negative for the drain. Now move the ring aside. The water still spreads or spirals, but it slows down or speeds up at just the right rate, so as much enters the ring as leaves it: ∇ · v = 0 there. The source is only under the faucet, and the sink is only at the drain.

[[sim:divflow]]

## 3. Physical examples

- **Water from a tap or a pipe outlet:** near the opening, water flows outward in all directions; the outlet is a source (∇ · v > 0). A drain is a sink (∇ · v < 0).
- **Incompressible flow:** water hardly changes its density, so in any region without sources or sinks, as much water enters as leaves: **∇ · v = 0** everywhere. This is the continuity condition of fluid mechanics. When a river narrows, the water speeds up instead of piling up.
- **Air escaping from a burst balloon:** the squeezed air rushes outward in all directions. Every small piece of air moves away from its neighbours, so the velocity field of the air has positive divergence, and the air becomes less dense.
- **Drops from a dripping tap:** each drop falls faster than the one released after it, so the gaps between drops grow as they fall. The velocity field of the drops points down and gets stronger further down, so it has positive divergence, and the drops get sparser.
- **Gravity of a point mass:** Newton's gravitational field g = −GM r̂ / r² has exactly the shape of Example C below: zero divergence everywhere except at the mass itself.

## 4. Worked examples

### Example A (Griffiths Example 1.4, the three pictures of Fig. 1.18)

**(a) v_a = r = x x̂ + y ŷ + z ẑ.** Every arrow points away from the origin and gets longer further out.

$$
\nabla\cdot\mathbf{v}_a=\frac{\partial x}{\partial x}+\frac{\partial y}{\partial y}+\frac{\partial z}{\partial z}=1+1+1=3
$$

Positive everywhere, as expected: the field is spreading out at every point, not only at the origin. (Choose **Source** in the window: the whole sphere is red, and the outflow divided by the volume is 3 for any size or position.)

**(b) v_b = ẑ.** All arrows are equal and parallel.

$$
\nabla\cdot\mathbf{v}_b=0+0+\frac{\partial(1)}{\partial z}=0
$$

Whatever flows into a box flows straight out. (Choose **Uniform flow** in the window: the bottom face is blue, the top face is equally red, and the four side faces are clear, because the flow runs along them.)

**(c) v_c = z ẑ.** Arrows point up and grow with height.

$$
\nabla\cdot\mathbf{v}_c=\frac{\partial z}{\partial z}=1
$$

Positive: more leaves through the top of a box than enters through the bottom. (Choose **Growing flow** in the window, with the box above z = 0: the top face is a deeper red than the bottom face is blue.)

### Example B: a two-dimensional flow

Let v = x² x̂ + 3xy ŷ − 2z ẑ (in m/s, positions in metres). Then

$$
\nabla\cdot\mathbf{v}=2x+3x-2=5x-2
$$

At (1, 0, 0) this is 3 s⁻¹ (a source region). At (0, 4, 0) it is −2 s⁻¹ (a sink region). The divergence is zero on the plane x = 0.4 m.

### Example C: a point source (the shape of Coulomb's field)

In three dimensions, take v = r̂ / r², which falls off with distance exactly like the gravitational field of a point mass (Newton's inverse-square law). For r ≠ 0, a direct calculation gives ∇ · v = 0. The arrows do spread apart, but they also get **shorter** at exactly the right rate, so the outflow through any box not containing the origin is zero. All the "source" sits at the origin itself. (Choose **Point source** in the window and move the sphere on and off the origin: the outflow is 4π whenever the origin is inside, and 0 otherwise.) We will meet this famous case again in section 1.5 with the Dirac delta function.

> **Summary:** ∇ · v = ∂v_x/∂x + ∂v_y/∂y + ∂v_z/∂z is a scalar. It measures the net outflow per unit volume: positive at sources, negative at sinks, zero where inflow equals outflow (incompressible fluids, E in empty space).
