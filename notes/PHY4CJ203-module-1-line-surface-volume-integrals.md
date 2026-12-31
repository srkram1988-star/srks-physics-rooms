---
title: "Line, Surface, and Volume Integrals"
date: 2026-12-13
order: 15
unit: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.1 (Eqs. 1.48 to 1.53, Examples 1.6 to 1.8). This note explains the ideas in my own words.

## 1. Three kinds of integral

In vector calculus we add up small pieces along a **line**, over a **surface**, or through a **volume**. Each kind of integral answers a different physical question:

| Integral | What is added up | Mechanics example |
|---|---|---|
| Line integral ∫ v · dl | the part of v along each small step of a path | work done by a force, W = ∫ F · dl |
| Surface integral ∫ v · da | the part of v through each small patch of a surface | water flowing through a net each second (flux) |
| Volume integral ∫ T dτ | a scalar times each small piece of volume | the mass of a body, M = ∫ ρ dτ |

## 2. Line integrals

A line integral has the form

$$
\int_{\mathbf a}^{\mathbf b}\mathbf{v}\cdot d\mathbf{l}
$$

where v is a vector function and dl is a small step along a chosen path P from point a to point b. At every point of the path, take the dot product of v (at that point) with the step dl, and add up all the results. If the path is a closed loop (it ends where it started), we write ∮ v · dl.

### Geometrical interpretation

Only the part of v **along the path** counts, because v · dl = |v| |dl| cos θ. If v points along the path, it contributes fully; if v is at right angles to the path, it contributes nothing; if v points backwards, it contributes negatively.

### Physical example: work done by a force

The most familiar line integral in physics is the **work done by a force** as a body moves from a to b:

$$
W=\int_{\mathbf a}^{\mathbf b}\mathbf{F}\cdot d\mathbf{l}
$$

- Carrying a bag **horizontally** across a room: gravity is at right angles to every step, so gravity does no work.
- Lifting the bag up a height h: F = −m g ẑ and dl points up, so gravity does work −m g h.
- Pushing a box across a rough floor: friction always points against the motion, so friction does negative work on every step, and a longer path means more negative work.

> **SRK's tip:** In general, a line integral depends on the **path**, not only on the end points. For a special class of forces, the **conservative** forces (gravity, a spring), every path from a to b gives the same work, and the work around any closed loop is zero. Friction is not conservative: a round trip on a rough floor always costs work.

### Work along a road: W = ∫ F · v dt

Think of a car on a curved village road in Kerala. In a short time dt the car moves by the small step dl = **v** dt. The velocity always points along the road, so dl does too. Put this in the line integral:

$$
W=\int_{\mathbf a}^{\mathbf b}\mathbf{F}\cdot d\mathbf{l}=\int_{0}^{T}\mathbf{F}\cdot\mathbf{v}\,dt
$$

F · v is the **power** of the force, so the work is the area under the graph of F · v against time. Each force on the car has its own line integral along the same road:

| Force on the car | Direction compared with v | Work from a up to b |
|---|---|---|
| Driving force of the wheels | forwards with the engine, backwards with the brakes | positive with the engine, negative with the brakes |
| Gravity, m g downwards | partly backwards on the slope | −m g h, for any road and any speed |
| Rolling friction and air resistance | always opposite to v | always negative |
| Sideways grip of the tyres in a bend | perpendicular to v | zero |

The car starts from rest and stops at b, so the change of its kinetic energy is zero and the four works add up to zero. For example, take a car of 900 kg and a rise of h = 4 m. Gravity does the work −900 × 9.81 × 4 J = −35.3 kJ. The wheels must supply this energy and also the energy lost to resistance.

The same steps without the dot product give other quantities: ∫ v dt is the displacement from a to b, and ∫ |v| dt is the distance measured along the road. On a curved road the distance is larger.

Try it below. Choose the force F whose work is added up. The travelled road is green where the force helps the motion (F · dl > 0), red where it opposes it, and white where it does no work.

In the list "Example" choose "A force field: compare two paths" to see how the work depends on the path. There, choose a force and two paths from a to b. The part of path 1 already travelled is coloured green where the force helps (F · dl > 0) and red where it opposes. For gravity and the spring, the two paths give the same work and the round trip gives zero. For the whirlpool and the wind, the work depends on the path.

[[sim:workpath]]

### Worked example (Griffiths Example 1.6)

Find the line integral of v = y² x̂ + 2x(y + 1) ŷ from a = (1, 1, 0) to b = (2, 2, 0), along two paths. Always write dl = dx x̂ + dy ŷ + dz ẑ.

**Path 1 (along x, then along y).**
- Along x: y = 1 and dy = 0, so v · dl = y² dx = dx. From x = 1 to 2 this gives 1.
- Then along y: x = 2 and dx = 0, so v · dl = 2x(y + 1) dy = 4(y + 1) dy. From y = 1 to 2 this gives 10.
- Total: 1 + 10 = **11**.

**Path 2 (the straight line x = y).** Here dx = dy, so v · dl = x² dx + 2x(x + 1) dx = (3x² + 2x) dx. From x = 1 to 2 this gives (x³ + x²) from 1 to 2 = 12 − 2 = **10**.

The two paths give different answers, so this v is not conservative. Going out along path 1 and back along path 2 gives ∮ v · dl = 11 − 10 = 1.

## 3. Surface integrals

A surface integral has the form

$$
\int_{\mathcal S}\mathbf{v}\cdot d\mathbf{a}
$$

where da is a small patch of the surface S. The vector da has **size** equal to the area of the patch, and **direction perpendicular** to the surface. Every surface has two perpendicular directions, so we must choose one. For a closed surface (like a balloon), we always take **outward** as positive and write ∮ v · da.

### Geometrical interpretation: flux

v · da = |v| |da| cos θ picks out the part of v that goes **through** the surface. The part of v that runs along the surface goes past it and is not counted. The surface integral is called the **flux** of v through S.

### Physical example: water through a net

If v is the velocity of water, then v · da is the volume of water passing through the patch da each second, and ∫ v · da is the total volume per second through the whole surface (m³/s).

- Hold a fishing net **face-on** to the stream: the most water passes through it (flux = v A).
- Turn it **edge-on**: the water slides past and nothing goes through (flux = 0).
- In between, the flux is v A cos θ, where θ is the angle between v and da.

### Physical example: electrons in a metal

When a battery is connected to a copper bar with a rectangular cross-section, the free electrons drift along the bar with an average velocity v. Take a surface straight across the bar. Its **total area** A = width × height is perpendicular to the flow. Let the bar lie along x and divide the surface into many small rectangles of area da = dy dz. Each element has a vector da that points along the bar, parallel to v, so v · da = v da. Adding all the elements gives the flux:

$$
\int\mathbf{v}\cdot d\mathbf{a}=v\iint dy\,dz=vA
$$

If there are n free electrons per m³, then n v A of them cross the surface each second, and the current is

$$
I=n\,e\,vA
$$

For copper n = 8.49 × 10²⁸ per m³. With I = 0.30 A in a bar 3.5 cm wide and 2.5 cm high, A = 8.75 cm² and v = I/(n e A) = 2.5 × 10⁻⁸ m/s: less than a tenth of a millimetre in an hour. The current is still large enough to notice, because so many electrons move together. The electrons drift from the negative end to the positive end; the current I is taken in the opposite direction, because their charge is negative.

Try it below.

- **Electrons in a copper bar:** add the elements da one by one until they cover the total area A. The sum becomes the flux v A.
- **Water:** tilt the frame and watch the drops or beads that pass through it change colour. In the spray from the garden hose, v changes from place to place, so the flux has to be added up patch by patch.

[[sim:fluxframe]]

### Worked example (Griffiths Example 1.7)

Find the flux of v = 2xz x̂ + (x + 2) ŷ + y(z² − 3) ẑ out of five faces of a cube of side 2 (all except the bottom), with one corner at the origin.

![Cube of side 2 with one corner at the origin: axes x, y, z, the eight corner points, and coloured faces](img/flux-cube-example-1-7.svg)

Faces in the same direction have the same colour: the two faces perpendicular to x are orange, the two faces perpendicular to y are blue, and the top face is green. The bottom face has no colour because it is not included.

The faces x = 0 and y = 0 are hidden behind the cube. In the next picture the faces are moved apart, so that all five can be seen. On each face, da points **outward**.

![The five faces of the cube moved apart, with the outward direction of da on each face](img/flux-cube-faces-example-1-7.svg)

- (i) Face x = 2: da = dy dz x̂, v · da = 2xz dy dz = 4z dy dz. Integral = 4 × 2 × 2 = **16**.
- (ii) Face x = 0: da = −dy dz x̂, v · da = −2xz dy dz = 0. Integral = **0**.
- (iii) Face y = 2: da = dx dz ŷ, v · da = (x + 2) dx dz. Integral = 6 × 2 = **12**.
- (iv) Face y = 0: da = −dx dz ŷ. Integral = **−12**.
- (v) Face z = 2: da = dx dy ẑ, v · da = y(4 − 3) dx dy = y dx dy. Integral = 2 × 2 = **4**.

Total flux through the five faces: 16 + 0 + 12 − 12 + 4 = **20**.

## 4. Volume integrals

A volume integral has the form

$$
\int_{\mathcal V}T\,d\tau
$$

where T is a scalar function and dτ is a small piece of volume. In Cartesian coordinates, dτ = dx dy dz.

### Physical example: the mass of a body

If ρ(x, y, z) is the density of a body (which may change from place to place), then each small piece has mass ρ dτ, and the total mass is

$$
M=\int_{\mathcal V}\rho\,d\tau
$$

**Two boxes of different materials.** Take two rectangular boxes of the same size, 14 cm × 10 cm × 10 cm, one of pine wood (ρ = 500 kg/m³) and one of iron (ρ = 7870 kg/m³). In each box ρ is the same everywhere, so it comes outside the integral:

$$
M=\int_0^c\!\int_0^b\!\int_0^a\rho\,dx\,dy\,dz=\rho\,abc
$$

The volume is abc = 1400 cm³ = 1.4 × 10⁻³ m³. The wooden box has M = 500 × 1.4 × 10⁻³ = **0.70 kg** and the iron box has M = 7870 × 1.4 × 10⁻³ = **11.02 kg**. The elements dτ are the same; only ρ is different.

**One box made of two layers.** If the lower layer has height h₁ and density ρ₁, and the upper layer has height h₂ and density ρ₂, then ρ depends on z. Split the integral at the boundary: M = (ρ₁h₁ + ρ₂h₂) ab.

Try it below. The boxes are built from elements dτ, and the scales add up ρ dτ. Choose the materials, the size and the number of elements.

[[sim:volint]]

The same idea gives the **centre of mass**, R = (1/M) ∫ r ρ dτ. This is a volume integral of a **vector** function. Because x̂, ŷ and ẑ are constants, they come outside: ∫ v dτ = x̂ ∫ v_x dτ + ŷ ∫ v_y dτ + ẑ ∫ v_z dτ.

### Worked example (Griffiths Example 1.8)

Find the integral of T = x y z² over the prism with 0 ≤ z ≤ 3 whose base is the triangle 0 ≤ x ≤ 1 − y, 0 ≤ y ≤ 1. Do x first, then y, then z:

$$
\int T\,d\tau=\int_0^3 z^2\,dz\int_0^1 y\left[\int_0^{1-y}x\,dx\right]dy=9\cdot\tfrac12\int_0^1 y(1-y)^2\,dy=9\cdot\tfrac12\cdot\tfrac1{12}=\tfrac38
$$

### Worked example (own): mass of a rod whose density increases

A rod of length L lies along the x axis, with density per unit length λ = λ₀ (1 + x/L). Its mass is M = ∫₀ᴸ λ₀ (1 + x/L) dx = λ₀ (L + L/2) = 3λ₀L/2. Its centre of mass is at X = (1/M) ∫₀ᴸ x λ dx = (1/M) λ₀ (L²/2 + L²/3) = 5L/9, a little beyond the middle, towards the heavier end.

> **Summary:** A line integral ∫ v · dl adds up the part of v along a path (work, W = ∫ F · dl). A surface integral ∫ v · da adds up the part of v through a surface (flux, water per second). A volume integral ∫ T dτ adds up a scalar through a volume (mass, M = ∫ ρ dτ).
