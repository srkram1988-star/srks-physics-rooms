---
title: "Gradient"
date: 2026-12-13
order: 9
unit: 2
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.2 (Eqs. 1.34 to 1.37, Example 1.3). This note explains the ideas in my own words.

## 1. From one variable to three

Think of the temperature in a room, T(x, y, z): a number at every point. How fast does T change as we move? The answer now depends on **which direction** we move. Going up towards the ceiling, the temperature may rise quickly. Moving sideways, it may hardly change at all. So there seem to be infinitely many "derivatives", one for each direction.

Fortunately, three numbers are enough. A theorem on partial derivatives says that for a small step (dx, dy, dz):

$$
dT=\left(\frac{\partial T}{\partial x}\right)dx+\left(\frac{\partial T}{\partial y}\right)dy+\left(\frac{\partial T}{\partial z}\right)dz
$$

Here ∂T/∂x means: differentiate T with respect to x, keeping y and z fixed and is called the partial derivative of T with respect to x.

## 2. The gradient as a vector

The right-hand side looks just like a dot product of two vectors:

$$
dT=\left(\frac{\partial T}{\partial x}\,\xh+\frac{\partial T}{\partial y}\,\yh+\frac{\partial T}{\partial z}\,\zh\right)\cdot\left(dx\,\xh+dy\,\yh+dz\,\zh\right)=(\nabla T)\cdot d\mathbf{l}
$$

The first bracket is called the **gradient** of T:

$$
\nabla T=\frac{\partial T}{\partial x}\,\xh+\frac{\partial T}{\partial y}\,\yh+\frac{\partial T}{\partial z}\,\zh
$$

The gradient is a **vector** made from a scalar function. dT = ∇T · dl is the 3D version of df = (df/dx) dx.

## 3. Geometrical interpretation

Write the dot product in its geometric form, with θ the angle between ∇T and the step dl:

$$
dT=|\nabla T|\,|d\mathbf{l}|\cos\theta
$$

Keep the step length |dl| fixed and turn it around. dT is largest when cos θ = 1, that is, when you step along ∇T. So:

> **Direction:** ∇T points in the direction in which T increases fastest.
> **Magnitude:** |∇T| is the rate of increase (the slope) in that steepest direction.

Some useful consequences:

- **Steepest descent** is in the opposite direction, along −∇T (θ = 180°).
- **Contour lines** (lines of constant T) are where dT = 0, so cos θ = 0: the gradient is always **perpendicular to the contours**.
- **∇T = 0** at a point means T does not change for any small step. This is a **stationary point**: a summit, a valley floor, a saddle (mountain pass) or a flat shoulder. To find the maxima and minima of a function of three variables, set its gradient to zero.

**Standing on a hillside:** let h(x, y) be the height of the ground. Look around for the steepest way up: that is the direction of ∇h. The steepness in that direction (rise over run) is |∇h|. Walking along a contour line keeps you at the same height.

Try it below. The hill is shown in 3D: drag the picture to turn it and tilt it, drag the white ball over the ground, and drag the tip of dl (or use the sliders). Heights are drawn to the same scale as distances, so the slopes you see are the true ones. The gold arrow ∇h lies flat (it is a vector in the xy plane) and points the steepest way up; the sky-blue arrow is that same steepest way up drawn on the ground itself, so you can see the climb it leads to. A legend under the picture names every colour. Notice that ∇h always crosses the white contour line through the ball at a right angle. The slope along dl is largest when dl lines up with the gold arrow, zero when dl runs along the contour (θ = 90°), and most negative when dl points straight back.

[[sim:gradhill]]

## 4. Physical example: force is minus the gradient of potential energy

In one dimension, F = −dU/dx. In three dimensions, this becomes

$$
\mathbf{F}=-\nabla U
$$

The force on a particle points **downhill on the potential-energy landscape**, in the direction in which U decreases fastest. Its size is the steepness of that slope. Choose **Force −∇U** in the window: the red arrow shows which way a ball placed on the surface would start to roll.

- **Gravity near the Earth:** U = m g z, so ∇U = m g ẑ and F = −m g ẑ, straight down.
- **A two-dimensional spring** (a mass held by springs to the origin): U = ½ k (x² + y²). Then ∇U = k x x̂ + k y ŷ = k r, so F = −k r. The force always pulls the mass back towards the origin.
- **Pressure in a fluid:** the pressure p in water or air changes from place to place. Each small piece of fluid feels a force −∇p per unit volume, from high pressure towards low pressure. This is why water squirts out sideways from a hole in a tank and why wind blows from high to low pressure.
- **Gravity of a planet:** choose **Gravity well** in the window. The potential energy U = −GMm/r is lowest near the planet, so ∇U points away from it and the force −∇U points towards it.

## 5. Worked examples

### Example A: the gradient of the distance from the origin (Griffiths Example 1.3)

Let r = √(x² + y² + z²), the distance from the origin. Then ∂r/∂x = x/√(x² + y² + z²) = x/r, and similarly for y and z. So

$$
\nabla r=\frac{x\,\xh+y\,\yh+z\,\zh}{r}=\hat{\mathbf r}
$$

This makes sense: the distance from the origin increases fastest if you move straight outward (radially), and it increases at a rate of exactly 1 (one metre further out for each metre moved).

### Example B: a potential-energy field and its force

Let U = x² y + 3z (in joules, with distances in metres). Then ∂U/∂x = 2xy, ∂U/∂y = x² and ∂U/∂z = 3, so

$$
\nabla U=2xy\,\xh+x^2\,\yh+3\,\zh
$$

At the point (1, 2, 0): ∇U = 4x̂ + ŷ + 3ẑ and |∇U| = √(16 + 1 + 9) = √26 ≈ 5.1 J per metre. The force on the particle there is F = −∇U = −4x̂ − ŷ − 3ẑ newtons, of size about 5.1 N, pointing the way U falls fastest. Moving 1 cm in the ŷ direction instead changes U by only about ∇U · (0.01 ŷ) = 0.01 J.

### Example C: finding the top of a hill

Let h = 10 − x² − 2y² + 4y. Setting ∇h = −2x x̂ + (−4y + 4) ŷ = 0 gives x = 0 and y = 1. The top is at (0, 1), where h = 12.

> **Summary:** ∇T = (∂T/∂x) x̂ + (∂T/∂y) ŷ + (∂T/∂z) ẑ, and dT = ∇T · dl. The gradient points the steepest way uphill and is perpendicular to the contours, and its length is the steepest slope. In mechanics, F = −∇U: forces push things downhill in potential energy.
