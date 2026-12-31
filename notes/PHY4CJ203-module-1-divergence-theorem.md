---
title: "The Fundamental Theorem for Divergences"
date: 2026-12-13
order: 18
unit: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.4 (Eq. 1.56, Example 1.10). This note explains the ideas in my own words.

## 1. The theorem

$$
\int_{\mathcal V}(\nabla\cdot\mathbf{v})\,d\tau=\oint_{\mathcal S}\mathbf{v}\cdot d\mathbf{a}
$$

It has several names: **Gauss's theorem**, **Green's theorem**, or simply the **divergence theorem**. It follows the same pattern as the other fundamental theorems: the integral of a derivative (the divergence) over a region (a volume V) equals the function on the boundary of that region (the closed surface S that encloses V).

Notice that the boundary term is itself an integral. That is reasonable: the boundary of a line segment is just two points, but the boundary of a volume is a whole closed surface.

## 2. Geometrical interpretation: taps inside, water out

Let v be the velocity of an incompressible fluid such as water. The divergence measures how much the flow spreads out from a point, so a point of high divergence is like a **tap** (a source) pouring water out.

Suppose a region filled with water contains some taps. Because water cannot be squeezed, all the water the taps produce must leave through the boundary. There are two ways to find how much water is produced each second:

- **(a)** go round all the taps inside and add up what each one puts out: ∫ (∇ · v) dτ, or
- **(b)** go round the boundary and measure how much flows out through each patch: ∮ v · da.

You get the same answer either way:

$$
\text{(taps inside the volume)}=\text{(flow out through the surface)}
$$

> **SRK's tip:** The surface integral on the right only needs v **on the surface**. So you can find the total strength of all the sources inside just by standing on the boundary and measuring the outflow, without looking inside.

**The simplest case: one tap in a full glass box.** A glass box is full of water to the brim. A pipe brings water to one tap inside it, and the tap gives 10 litres every minute. The box is already full and water cannot be squeezed, so 10 litres must spill over the rim every minute. The spilled water is collected in a jar outside.

| | Left-hand side (LHS) | Right-hand side (RHS) |
|---|---|---|
| Expression | ∫ (∇ · v) dτ | ∮ v · da |
| What it is | the **volume integral** of the divergence of v | the **surface integral** of the function v itself |
| Added up over | every small volume dτ inside V | every small patch da of the closed surface S |
| In the glass box | what the tap inside the water gives | what flows out through the surface of the water |
| Value | 10 litres per minute | 10 litres per minute |

The surface S is the whole surface of the water: four sides, the bottom and the open top.

- **Tap open:** 10 L/min inside, 10 L/min out. The jar fills by 10 litres in one minute.
- **Tap closed:** 0 inside, 0 out. There is no source, so the spilling stops, although the box is still full of water.

Here all the water leaves through the open top. No water passes through the glass sides and the bottom, so they add zero to ∮ v · da. (We count the tap as the place where water appears, and do not follow the pipe behind it.)

> **SRK's tip:** What is produced inside must come out through the surface.

Try it below. The theorem is written under the picture. Press its left side to see the volume cut into small pieces dτ, and its right side to see the surface cut into small patches da. Open and close the tap with the button, and compare what the tap gives with what is collected in the jar. The last few drops need a moment to run down to the jar, so close the tap and wait: the two totals become equal.

**Next step: three taps.** In the list "Flow", choose "Three taps in a tank of water". Now the boundary is an imaginary box inside the water. The panel adds the taps inside the box, then the flow through its six sides (red patches let water out, blue patches let water in), and both sums agree. A tap outside the box adds nothing, because its water goes in through some patches and comes out through others.

The same list also has smooth flows (source, sink, uniform flow and others), with a sphere or a box as the boundary. There, too, the two numbers always agree.

[[sim:divthm]]

## 3. Physical examples

- **A sprinkler in a lawn:** draw any imaginary surface around the sprinkler head. The water leaving through that surface each second is the same, however large the surface, because all of the "source" is at the head.
- **A pipe with no leaks:** water is incompressible, so ∇ · v = 0 inside. By the theorem, the water flowing in at one end equals the water flowing out at the other. This is the continuity equation, A₁v₁ = A₂v₂: water speeds up where a pipe narrows.
- **Gravity of a planet:** the gravitational field has divergence −4πGρ (proportional to the mass density). The theorem gives Gauss's law for gravity: the total gravitational flux into any closed surface is 4πG times the mass inside, however the mass is arranged.

## 4. Worked examples

### Example A (Griffiths Example 1.10)

Check the theorem for v = y² x̂ + (2xy + z²) ŷ + (2yz) ẑ over the unit cube 0 ≤ x, y, z ≤ 1.

**Volume side.** ∇ · v = 0 + 2x + 2y = 2(x + y). Then

$$
\int 2(x+y)\,d\tau=2\int_0^1\!\!\int_0^1\!\!\int_0^1(x+y)\,dx\,dy\,dz=2\left(\tfrac12+\tfrac12\right)=2
$$

**Surface side.** Take the six faces one at a time, outward normals:
- x = 1: ∫ y² dy dz = 1/3. x = 0: −∫ y² dy dz = −1/3.
- y = 1: ∫ (2x + z²) dx dz = 1 + 1/3 = 4/3. y = 0: −∫ z² dx dz = −1/3.
- z = 1: ∫ 2y dx dy = 1. z = 0: −∫ 0 dx dy = 0.

Total: 1/3 − 1/3 + 4/3 − 1/3 + 1 + 0 = **2**. ✓

### Example B: water spreading from a source

Let v = r = x x̂ + y ŷ + z ẑ, and take a sphere of radius R about the origin.

- **Volume side:** ∇ · v = 3, so ∫ 3 dτ = 3 × (4/3)πR³ = 4πR³.
- **Surface side:** on the sphere v = R r̂, and da = R² sin θ dθ dφ r̂, so v · da = R³ sin θ dθ dφ. Over the whole sphere this gives R³ × 4π = 4πR³. ✓

> **Summary:** ∫_V (∇ · v) dτ = ∮_S v · da. The total output of all the sources inside a volume equals the net flow out through its surface. For an incompressible fluid, inflow equals outflow wherever there are no sources.
