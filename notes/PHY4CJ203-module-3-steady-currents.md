---
title: "Steady Currents"
date: 2026-12-27
order: 4
unit: 11
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.2.1 (Eqs. 5.32, 5.33). This note explains the ideas in my own words.

## 1. Statics with moving charges

- **Stationary charges** produce electric fields that do not change with time: **electrostatics**.
- **Steady currents** produce magnetic fields that do not change with time: **magnetostatics**.

A **steady current** is a flow that has gone on forever, without change, and without charge piling up anywhere. Formally, magnetostatics is the regime

$$
\frac{\partial\rho}{\partial t}=0,\qquad\frac{\partial\mathbf{J}}{\partial t}=0
$$

everywhere and at all times.

## 2. ∇ · J = 0

With ∂ρ/∂t = 0, the continuity equation ∇ · **J** = −∂ρ/∂t becomes

$$
\nabla\cdot\mathbf{J}=0
$$

In a wire this means **the current I is the same all along it**. If more charge flowed in than out, charge would pile up somewhere and the current would not be steady.

[[sim:steady]]

> **SRK's tip:** At any junction of steady currents, **current in = current out**. This is Kirchhoff's junction rule, and it is ∇ · J = 0 in words.

## 3. A moving point charge is not a steady current

A single moving point charge is here one instant and gone the next, so it is **not** a steady current and does not produce a static field. In electrostatics we started from a point charge and built everything by superposition; in magnetostatics we cannot. We must work with extended currents (wires, sheets, volumes) from the start.

### Physical meaning

Real currents are never perfectly steady, just as real charges are never perfectly still. But if the changes are slow, magnetostatics works very well. Even household currents, reversing 100 times a second, are "steady enough" for most purposes.

**Mechanics comparison.** Water flowing through a garden pipe with the tap fixed: the flow rate is the same at every cross-section, and nothing piles up. That is a steady flow. Partly close the tap and, for a moment, the flow changes along the pipe; until it settles, the flow is not steady.

## 4. Worked examples

### Example A: a junction

A wire carrying 5 A splits into two branches. If one branch carries 3 A, the other must carry 2 A. Choose "One wire splits into two" in the panel and set the currents.

### Example B: testing a current density

Is **J** = k(x x̂ − y ŷ) a possible steady current? ∇ · **J** = k(1 − 1) = 0, so yes. But **J** = k(x x̂ + y ŷ) has ∇ · **J** = 2k ≠ 0: charge would be draining away from every point at the rate ∂ρ/∂t = −2k, so it cannot be steady.

## 5. Summary

> **Summary:** Magnetostatics is the world of steady currents: ∂ρ/∂t = 0 and ∂J/∂t = 0. Then ∇ · J = 0, so the current is the same all along a wire and current in equals current out at every junction. A moving point charge is not a steady current.
