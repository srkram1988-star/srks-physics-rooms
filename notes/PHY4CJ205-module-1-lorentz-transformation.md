---
title: "The Lorentz Transformation"
date: 2027-01-01
order: 8
unit: 4
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.5. This note explains the ideas in my own words.

## 1. Why we need a new transformation

The Galilean transformation has t′ = t and cannot give time dilation or a constant speed of light. We need new equations that take the coordinates (x, y, z, t) of one event for O to the coordinates (x′, y′, z′, t′) for O′. They must

1. be **linear**, so that one event for O is one event for O′ and a uniform motion stays uniform;
2. be in agreement with Einstein’s postulates;
3. become the Galilean transformation when u is small.

## 2. Derivation

O′ moves at u along x. The origins coincide at t = t′ = 0. Lengths across the motion do not change, so y′ = y and z′ = z.

### The form for x

The origin of O′ (x′ = 0) is at x = ut for O. A linear equation that does this is

$$
x'=\gamma\,(x-ut)
$$

with a number γ that can depend only on u. By the first postulate neither frame is special. So O′ must be able to write the same equation, with −u in place of u:

$$
x=\gamma\,(x'+ut')
$$

### Finding γ from the second postulate

Send out a flash at the moment when the origins coincide. Both observers find the speed c, so x = ct and x′ = ct′. Put this into the two equations:

$$
ct'=\gamma\,t\,(c-u),\qquad ct=\gamma\,t'\,(c+u)
$$

Multiply them and divide by tt′:

$$
c^2=\gamma^2(c^2-u^2)\quad\Rightarrow\quad \gamma=\frac{1}{\sqrt{1-u^2/c^2}}
$$

### The equation for time

Put x′ = γ(x − ut) into x = γ(x′ + ut′) and solve for t′:

$$
t'=\frac{1}{u}\left(\frac{x}{\gamma}-\gamma x+\gamma ut\right)=\gamma\left[t-\frac{x}{u}\left(1-\frac{1}{\gamma^2}\right)\right]=\gamma\left(t-\frac{ux}{c^2}\right)
$$

because 1 − 1/γ² = u²/c².

### The result

$$
\boxed{x'=\frac{x-ut}{\sqrt{1-u^2/c^2}},\quad y'=y,\quad z'=z,\quad t'=\frac{t-(u/c^2)\,x}{\sqrt{1-u^2/c^2}}}
$$

This is the **Lorentz transformation**. The **inverse** goes from O′ to O. Change the sign of u and exchange the primes:

$$
x=\frac{x'+ut'}{\sqrt{1-u^2/c^2}},\qquad t=\frac{t'+(u/c^2)\,x'}{\sqrt{1-u^2/c^2}}
$$

[[sim:mrlt]]

## 3. Physical significance

- **Space and time mix.** The time t′ depends on the place x. This is the source of the relativity of simultaneity.
- **Slow limit.** For u much smaller than c the square root is 1 and ux/c² is very small. Then x′ = x − ut and t′ = t. Galileo was not wrong, only approximate.
- **c is the limit.** For u = c the root is zero, and for u > c it is not a real number. No observer can move at c or faster.

### A quantity on which everybody agrees

Work out x′² − c²t′² from the equations:

$$
x'^2-c^2t'^2=\gamma^2\left[(x-ut)^2-c^2\left(t-\frac{ux}{c^2}\right)^2\right]=\gamma^2\left(1-\frac{u^2}{c^2}\right)(x^2-c^2t^2)=x^2-c^2t^2
$$

The **interval** x² − c²t² is the same for all observers, although x and t are not. In particular, x = ct gives x′ = ct′.

> **SRK's tip:** Use the Lorentz transformation whenever a problem gives **two events** with their places and times. Use the short formulas for time dilation and length contraction only when you are sure which time or length is the proper one.

## 4. Worked examples

### Example A: one event

For O a flash happens at x = 1.5 light-seconds and t = 2.5 s. O′ moves at 0.60c, so γ = 1.25.

- x′ = 1.25(1.5 − 0.60 × 2.5) = **0**
- t′ = 1.25(2.5 − 0.60 × 1.5) = **2.0 s**

The flash happens at the origin of O′, 2.0 s after the start. Check: x² − c²t² = 2.25 − 6.25 = −4.0, and for O′ it is 0 − 4.0.

### Example B: two events

For O two events are 53.4 m apart and 0.465 μs apart in time. O′ moves at 0.762c, γ = 1.544. Then

$$
\Delta t'=\gamma\left(\Delta t-\frac{u\,\Delta x}{c^2}\right)=1.544\,(0.465-0.136)\ \mu\text{s}=0.508\ \mu\text{s}
$$

$$
\Delta x'=\gamma\,(\Delta x-u\,\Delta t)=1.544\,(53.4-106.2)\ \text{m}=-81.6\ \text{m}
$$

For O′ the second event lies to the left of the first.

### Example C: making two events simultaneous

A blue flash happens at 10.4 m and 0.124 μs, a red one at 23.6 m and 0.138 μs. They are simultaneous for an observer with Δt = uΔx/c², so u/c = cΔt/Δx = (3.00 × 10⁸)(0.014 × 10⁻⁶)/13.2 = **0.318**.

## 5. Summary

> **Summary:** x′ = γ(x − ut), y′ = y, z′ = z, t′ = γ(t − ux/c²) with γ = 1/√(1 − u²/c²). It follows from the two postulates, becomes the Galilean transformation at low speeds, and leaves x² − c²t² unchanged.
