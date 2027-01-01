---
title: "Conic Sections, Eccentricity and Energy"
order: 13
unit: 7
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.8. This note explains the ideas in my own words.

## 1. One equation for all conic sections

$$
r=\frac{p}{1+e\cos\theta}\tag{10.22}
$$

| e | Curve | p | Energy |
| --- | --- | --- | --- |
| e = 0 | circle | a | E = −m(GMm)²/2l² |
| 0 < e < 1 | ellipse | a(1 − e²) | E < 0 |
| e = 1 | parabola | 2r_p | E = 0 |
| e > 1 | hyperbola | a(e² − 1) | E > 0 |

r_p is the nearest distance. In every case p = l²/GMm².

[[sim:conic]]

## 2. Comparing with the orbit

Put Eq. 10.21 next to the orbit equation 10.17, with θ₀ = 0. Term by term:

$$
a(1-e^2)=\frac{l^2}{GMm^2}\tag{10.25}
$$

$$
e=\frac{Al^2}{GMm^2}
$$

## 3. Derivation: eccentricity from E and l

**Step 1.** Square the last line and put in A² from Eq. 10.19:

$$
e^2=\frac{l^4}{(GMm^2)^2}\left[\frac{(GMm)^2m^2}{l^4}+\frac{2mE}{l^2}\right]
$$

**Step 2.** Multiply out. The first term is 1:

$$
e^2=1+\frac{2El^2}{m(GMm)^2}\tag{10.26}
$$

Look at the sign of E: E < 0 gives e < 1, E = 0 gives e = 1, E > 0 gives e > 1. This proves the table.

## 4. Derivation: the semimajor axis from E

From Eq. 10.26, 1 − e² = −2El²/m(GMm)². Put it into Eq. 10.25:

$$
a=\frac{l^2}{GMm^2}\cdot\frac{m(GMm)^2}{-2El^2}=-\frac{GMm}{2E}\tag{10.27}
$$

l has cancelled. **The semimajor axis depends only on the energy.** In the other direction:

$$
E=-\frac{GMm}{2a}
$$

## 5. Speed at any point

E = ½mv² − GMm/r = −GMm/2a gives the **vis-viva equation**:

$$
v^2=GM\left(\frac2r-\frac1a\right)
$$

For a hyperbola replace −1/a by +1/a. At the perihelion r = a(1 − e), so v_p² = (GM/a)(1 + e)/(1 − e) = GM(1 + e)/r_p.

> **SRK's tip:** All orbits with the same a have the same energy and the same period, from a circle to a very thin ellipse. Only l is different.

## 6. Worked Example 10.3: a comet from infinity

A comet comes from infinity with the speed v₀ and the impact parameter b. How close does it come to the Sun?

**Step 1.** Angular momentum: mv₀b = mv_d d, so v_d = v₀b/d.

**Step 2.** Energy: ½mv₀² = ½mv_d² − GMm/d. Put in v_d and multiply by 2d²/mv₀²:

$$
d^2+\frac{2GM}{v_0^2}d-b^2=0
$$

**Step 3.** d > 0, so

$$
d=-\frac{GM}{v_0^2}+\sqrt{\left(\frac{GM}{v_0^2}\right)^2+b^2}
$$

**Step 4.** For a slow comet b ≪ GM/v₀². The binomial expansion gives

$$
d\approx\frac{b^2v_0^2}{2GM}
$$

The orbit is r = a(e² − 1)/(1 + e cos θ) with a = GM/v₀² and a²(e² − 1) = b².

## Worked examples

### Example A: Calicut April 2026, part (b)

Halley's comet, r_p = 8.8 × 10¹⁰ m, e = 0.961, M = 1.989 × 10³⁰ kg. v_p = √(GM(1 + e)/r_p) = √(1.327 × 10²⁰ × 1.961/8.8 × 10¹⁰) = **5.44 × 10⁴ m/s**, about 54 km/s.

### Example B: CSIR-NET June 2018

V = −k/r, E = −k/2a. The kinetic energy is largest at r = a(1 − e): T = E + k/a(1 − e) = (k/2a)(1 + e)/(1 − e) = **E(e + 1)/(e − 1)**.

### Example C: the model question paper

e = 0.2 is between 0 and 1, so the orbit is **elliptical**.

> **Summary:** r = p/(1 + e cos θ), p = l²/GMm². e² = 1 + 2El²/m(GMm)². a = −GMm/2E. The sign of E decides the type, and the size of E decides a.
