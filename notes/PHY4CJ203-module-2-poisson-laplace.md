---
title: "Poisson's Equation and Laplace's Equation"
date: 2026-12-27
order: 10
unit: 7
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.3.3 (Eqs. 2.24 – 2.25). This note explains the ideas in my own words.

## 1. One equation for V

We have two equations for E: ∇ · E = ρ/ε₀ (Gauss) and ∇ × E = 0. Put E = −∇V into both.

**Gauss's law** becomes

$$
\nabla\cdot\mathbf{E}=\nabla\cdot(-\nabla V)=-\nabla^2V=\frac{\rho}{\epsilon_0}
\qquad\Rightarrow\qquad
\nabla^2V=-\frac{\rho}{\epsilon_0}
$$

This is **Poisson's equation**. In a region with **no charge** (ρ = 0) it becomes **Laplace's equation**:

$$
\nabla^2V=\frac{\partial^2V}{\partial x^2}+\frac{\partial^2V}{\partial y^2}+\frac{\partial^2V}{\partial z^2}=0
$$

**The curl equation** is automatically satisfied, because the curl of a gradient is always zero:

$$
\nabla\times\mathbf{E}=\nabla\times(-\nabla V)=\mathbf{0}
$$

So all of electrostatics is now contained in **one** second-order equation for **one** scalar function. Chapter 3 is devoted to solving it.

## 2. Physical meaning: V is an average

The Laplacian ∇²V compares V at a point with the **average** of V on a tiny sphere around it. If ∇²V = 0, V at the centre equals that average exactly. So, in empty space:

- **V has no local maxima or minima.** The extreme values are always on the boundary.
- A charge placed in empty space therefore cannot rest in **stable** equilibrium under electric forces alone (Earnshaw's theorem, Chapter 3).
- Where there is positive charge, ∇²V < 0: V is **higher** than the average of its surroundings, a small peak.

**Mechanics comparison.** Think of a rubber sheet stretched over a frame of uneven height. With nothing pressing on it, every point is at the average height of its neighbours and there are no bumps inside the frame; the highest and lowest points are on the frame. Pushing the sheet up with a finger (a "source") makes a peak, as a positive charge does in Poisson's equation. A steady temperature in a metal plate with no heat sources follows the same equation.

> **SRK's tip:** Laplace's equation holds only where ρ = 0. In a region that contains charge, use Poisson's equation.

[[sim:laplace]]

The panel uses exactly this averaging idea to solve Laplace's equation: replace every inside value by the average of its four neighbours, again and again, until nothing changes. This is called the method of **relaxation**.

## 3. Worked examples

### Example A: a uniform charge between two plates (one dimension)

A slab with uniform ρ fills −d < x < d. By symmetry V depends only on x, so

$$
\frac{d^2V}{dx^2}=-\frac{\rho}{\epsilon_0}\qquad\Rightarrow\qquad V(x)=-\frac{\rho}{2\epsilon_0}x^2+C_1x+C_2
$$

With V symmetric about x = 0 and V(0) = 0: V = −ρx²/(2ε₀), and E = −dV/dx = ρx/ε₀ x̂, which matches Gauss's law for the slab (Problem 2.17).

### Example B: check a potential

Is V = k(x² − y²) a possible potential in empty space? ∇²V = 2k − 2k + 0 = 0. Yes. It is the "saddle" in the panel: high along ±x, low along ±y, with no maximum or minimum inside.

### Example C: from V to ρ

If V = k(x² + y² + z²) in some region, then ∇²V = 6k, so ρ = −ε₀∇²V = −6ε₀k, a uniform charge density.

## 4. Summary

> **Summary:** With E = −∇V, Gauss's law becomes Poisson's equation ∇²V = −ρ/ε₀, and in charge-free space Laplace's equation ∇²V = 0. The curl equation is automatic. A solution of Laplace's equation is the average of its surroundings, so it has no maxima or minima inside a charge-free region.
