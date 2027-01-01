---
title: "The Equation of an Ellipse"
order: 12
unit: 7
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.8. This note explains the ideas in my own words.

## 1. Definition

Fix two tacks in a board, tie a string to them and move a pencil so that the string stays tight. The pencil draws an ellipse.

**An ellipse is the locus of points whose distances from two fixed points add up to a constant.** The fixed points are the **foci** F and F′.

[[sim:mcellipse]]

## 2. The parts of an ellipse

- **Semimajor axis a:** half the longest diameter.
- **Semiminor axis b:** half the shortest diameter.
- **Eccentricity e:** the distance from the centre to a focus is ea, with e < 1.
- **Apsides:** the two ends of the major axis, at the distances a(1 − e) and a(1 + e) from F.

**r + r′ = 2a.** Proof: take the point P at the end of the major axis. r = FP and r′ = F′P. By symmetry F′P = FP′. So r + r′ = FP + FP′ = PP′ = 2a. The sum is the same everywhere. ∎

## 3. Derivation of r(θ)

**Step 1.** The triangle with the sides r, r′ and F′F = 2ae. θ is the angle at F between the major axis (towards the near end) and r. The law of cosines gives

$$
r'^2=r^2+(2ae)^2+2r(2ae)\cos\theta\tag{10.20}
$$

**Step 2.** Put r′ = 2a − r:

$$
4a^2-4ar+r^2=r^2+4a^2e^2+4aer\cos\theta
$$

**Step 3.** Cancel r² and divide by 4a:

$$
a-r=ae^2+er\cos\theta
$$

**Step 4.** Collect r:

$$
\boxed{\ r=\frac{a(1-e^2)}{1+e\cos\theta}\ }\tag{10.21}
$$

At θ = 0: r = a(1 − e). At θ = 180°: r = a(1 + e). At θ = 90°: r = a(1 − e²), the semi-latus rectum p.

## 4. The ratio b/a (Exercise 10.12)

Take the point at the end of the minor axis. There r = r′ = a. The triangle from the centre has the sides b and ea and the long side a:

$$
b^2+e^2a^2=a^2\quad\Rightarrow\quad\frac ba=(1-e^2)^{1/2}\tag{10.23}
$$

**Area:**

$$
S=\pi ab=\pi a^2(1-e^2)^{1/2}\tag{10.24}
$$

> **SRK's tip:** Planets have small e, so their orbits look like circles. For the Earth e = 0.017 and b/a = 0.99986. You cannot see the difference on paper. What you can see is that the Sun is not in the centre.

## 5. Everything from the two distances

With r₁ the nearest and r₂ the farthest distance:

$$
a=\frac{r_1+r_2}2,\qquad e=\frac{r_2-r_1}{r_2+r_1},\qquad b=\sqrt{r_1r_2}
$$

## Worked examples

### Example A: IIT-JAM 2022

A satellite is 2500 km high at perigee and 4500 km at apogee. The radius of the Earth is 6500 km. r₁ = 9000 km, r₂ = 11000 km. e = 2000/20000 = **0.1**.

### Example B: Calicut April 2026, part (a)

Halley's comet has the perihelion 88 × 10⁶ km and e = 0.961. a = r₁/(1 − e) = 88 × 10⁶/0.039 = 2.256 × 10⁹ km. Aphelion a(1 + e) = **4.42 × 10⁹ km**.

### Example C: string and tacks

Tacks 8 cm apart and 10 cm of string between them: 2a = 10, 2ae = 8. a = 5 cm, e = **0.8**, b = 5 × 0.6 = **3 cm**.

> **Summary:** r + r′ = 2a. In polar form r = a(1 − e²)/(1 + e cos θ). b = a√(1 − e²), S = πab.
