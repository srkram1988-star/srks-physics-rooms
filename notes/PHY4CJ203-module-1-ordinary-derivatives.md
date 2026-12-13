---
title: "Ordinary Derivatives"
date: 2026-12-13
order: 8
unit: 2
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.1 (Eq. 1.33). This note explains the ideas in my own words.

Before we build the vector derivatives of electrodynamics (gradient, divergence and curl), it is worth asking a simple question: **what does an ordinary derivative actually do for us?**

## 1. What a derivative tells you

Take a function of one variable, f(x). Change x by a very small amount dx. The function then changes by a small amount df, and the derivative is the factor that connects the two:

$$
df=\left(\frac{df}{dx}\right)dx
$$

In words: **the derivative tells you how fast f changes when you push x slightly**. If df/dx is small, f hardly responds to a change in x. If df/dx is large, a tiny change in x makes a big change in f. The sign tells you whether f goes up (positive) or down (negative) as x increases.

## 2. Geometrical interpretation: the slope

> **Geometrical meaning:** the derivative df/dx is the **slope** of the graph of f against x at that point. It is the slope of the tangent line.

You can see why by taking two points on the graph a distance Δx apart. The line joining them (a **secant**) has slope Δf/Δx. As Δx shrinks, the second point slides towards the first, and the secant turns into the tangent. The limit of Δf/Δx is df/dx.

- A gently rising graph has a small slope: f varies slowly.
- A steep graph has a large slope: f varies rapidly.
- At the top of a hump or the bottom of a dip, the tangent is flat and df/dx = 0. These are the **stationary points** (maximum, minimum or inflection).

Try it below. The gold line is the tangent, and the violet dashed line is the secant over a small step along the horizontal axis. The labels follow the graph: for x(t) graphs (the car and the spring) the step is dt and the change is dx; for U(x) the step is dx and the change is dU. Make the step smaller and watch the secant slope approach the tangent slope, and the true change approach the estimate from the derivative.

[[sim:deriv]]

## 3. Physical example: velocity and acceleration

The most familiar derivative in physics is **velocity**. If x(t) is the position of a car at time t, then

$$
v=\frac{dx}{dt}\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2}
$$

The velocity is the slope of the position-time graph, and the acceleration is the slope of the velocity-time graph.

- **A car speeding up**, with x(t) = 0.3 t² (metres, seconds). Its velocity is v = dx/dt = 0.6 t. At t = 3 s, v = 1.8 m/s. The graph gets steeper with time, so the car goes faster and faster. Its acceleration is a = dv/dt = 0.6 m/s², which is constant.
- **A mass on a spring**, with x(t) = 2 sin t. Its velocity is v = 2 cos t. The slope, and so the speed, is largest as the mass passes through the centre (x = 0). It is zero at the turning points (x = ±2), where the graph is flat.

Choose these two examples in the window above and move the point along the graph to see this.

## 4. Physical example: force from potential energy

For a particle moving along a line, the force is minus the slope of the potential-energy graph:

$$
F=-\frac{dU}{dx}
$$

For a spring, U = ½ k x², so F = −k x: Hooke's law. The force always points "downhill" on the energy graph, towards lower U. Where the graph is flat (dU/dx = 0), there is no force: these are the **equilibrium points**. A minimum of U is a stable equilibrium, and a maximum is an unstable one.

Choose **U(x) = x³ − 3x** in the window. The slope is zero at x = −1 (a maximum, so unstable) and at x = +1 (a minimum, so stable).

## 5. Worked examples

### Example A: small changes

For f(x) = x², df/dx = 2x. At x = 3, increasing x by dx = 0.01 changes f by about df = (2 × 3)(0.01) = 0.06. The exact change is 3.01² − 3² = 0.0601. The difference, 0.0001 = (dx)², is negligible when dx is small. This is exactly what "infinitesimal" means.

### Example B: falling stone

A stone dropped from rest falls a distance y(t) = ½ g t². Its speed is v = dy/dt = g t, and its acceleration is dv/dt = g ≈ 9.8 m/s². After 2 s it is moving at 19.6 m/s.

## 6. Why this matters for the next sections

In three dimensions, a quantity like the potential energy U(x, y, z) of a particle depends on **three** variables, so "how fast does U change?" depends on which way you move. The next note shows how the single idea df = (df/dx) dx grows into the **gradient**, dT = ∇T · dl.

> **Summary:** df = (df/dx) dx. The derivative is the rate of change, and geometrically it is the slope of the graph. In mechanics, velocity is the slope of position, acceleration is the slope of velocity, and force is minus the slope of potential energy.
