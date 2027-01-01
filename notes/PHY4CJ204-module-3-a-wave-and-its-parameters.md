---
title: "A Wave and Its Parameters"
order: 1
unit: 15
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.1. This note explains the ideas in my own words.

## 1. What is a wave?

A **wave** is an oscillation of a medium that is passed on from place to place. The medium as a whole does not travel. A boat on the sea goes up and down while the wave runs on below it.

There is no transport of mass, but the wave does carry **energy** and **momentum**.

- **Transverse wave:** the particles move perpendicular to the direction of the wave. Example: a wave on a string.
- **Longitudinal wave:** the particles move parallel to it. Example: sound in air.

This module treats transverse waves on strings. The wave equation and most of the results are valid for all kinds of waves.

- Shake one end of a long string: a **travelling wave** runs along it. One shake gives a **pulse**.
- Pluck a short string with fixed ends, like a guitar string: you get a **standing wave**.

## 2. The parameters

| Name | Symbol | Meaning |
| --- | --- | --- |
| Amplitude | A | the largest displacement from equilibrium |
| Wavelength | λ | distance between two corresponding points, for example from peak to peak |
| Period | τ | time for one complete oscillation of a point |
| Frequency | f | oscillations per unit time, f = 1/τ |
| Speed | v | how fast the shape moves, v = λ/τ = λf |
| Angular frequency | ω | ω = 2πf = 2π/τ |
| Wave number | k | k = 2π/λ = ω/v |

k is for space what ω is for time. One is an inverse length, the other an inverse time.

## 3. A photograph of the wave

Take a photograph of the string. It shows y as a function of x at one moment:

$$
y(x)=A\sin\!\left(\frac{2\pi x}{\lambda}\right)=A\sin(kx)
$$

y = 0 where x is a multiple of λ/2. These points are the **nodes**.

**A string of length L with fixed ends** must have a node at each end. Only a whole number of half waves fits:

$$
\lambda=\frac{2L}{n},\qquad n=1,2,3,\dots
$$

Now take a video and look at one point of the string. It moves up and down. So the displacement depends on time too: y = y(x, t).

[[sim:mwelement]]

> **SRK's tip:** Two speeds are easy to mix up. v is the speed of the *shape*. ∂y/∂t is the speed of a *particle* of the string, up or down. Its largest value is ωA.

## Worked examples

### Example A: read a wave

y = 0.02 sin(4x − 200t) in SI units. A = 2 cm, k = 4 m⁻¹, ω = 200 rad/s. λ = 2π/4 = **1.57 m**, f = 200/2π = **31.8 Hz**, v = ω/k = **50 m/s**. Largest particle speed ωA = **4 m/s**.

### Example B: a standing wave

A string 0.9 m long vibrates in three loops. λ = 2L/3 = **0.6 m**. It has 4 nodes, with the two ends.

### Example C: sound

The note A has f = 440 Hz. In air v = 343 m/s, so λ = 343/440 = **0.78 m**.

> **Summary:** A wave moves a shape, not matter. v = λf = ω/k. k = 2π/λ and ω = 2πf. Between fixed ends λ = 2L/n.
