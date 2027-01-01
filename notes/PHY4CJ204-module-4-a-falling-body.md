---
title: "A Falling Body"
order: 8
unit: 25
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.5.1 (and Worked Example 15.2). This note explains the ideas in my own words.

## 1. The problem

A stone is dropped from the height h. Where does it land? Not exactly below, but a little to the **east**.

The equation of motion is m**a** = m**g_e** − 2m**Ω** × **v**. There is a difficulty: to find **a** we need **v**, and to find **v** we need **a**.

## 2. The method of successive approximations

The Coriolis acceleration is very small compared with g. So:

1. **Zeroth order:** solve the problem without the Coriolis term.
2. **First order:** put the zeroth-order velocity into the Coriolis term and solve again.
3. Repeat, if you need more accuracy.

[[sim:coriolisfall]]

## 3. Derivation

**Step 1. Zeroth order.** Only gravity:

$$
\mathbf a=-g_e\hat{\mathbf k},\qquad\mathbf v=-g_et\,\hat{\mathbf k},\qquad z=h-\tfrac12g_et^2
$$

It lands at t_f = √(2h/g_e).

**Step 2. First order.** Put **v** = −g_e t k̂ into the Coriolis acceleration:

$$
\mathbf a_c=-2[\Omega\cos\lambda\,\hat{\mathbf k}+\Omega\sin\lambda\,\hat{\mathbf j}]\times(-g_et\hat{\mathbf k})=2g_et\,\Omega\sin\lambda\,\hat{\mathbf i}
$$

since k̂ × k̂ = 0 and ĵ × k̂ = î. It points to the **east**.

**Step 3.** Integrate, with v_x = 0 at the start:

$$
v_x=g_et^2\,\Omega\sin\lambda
$$

**Step 4.** Integrate again:

$$
x=\tfrac13g_et^3\,\Omega\sin\lambda
$$

**Step 5.** Put in t_f:

$$
\boxed{\ x=\frac13\Omega\sin\lambda\;g_e\left(\frac{2h}{g_e}\right)^{3/2}\ }
$$

It is largest at the equator and zero at the poles.

## 4. Why to the east?

It is *not* because "the Earth turns away below the stone". That would give a deflection to the west.

Seen from space, the stone at the top goes round a larger circle than the ground, so it has a little more speed to the east. During the fall its angular momentum m r × v is constant. r gets smaller, so v gets larger. It gets ahead of the ground.

> **SRK's tip:** The same picture explains the stone thrown *up*: it gets slower to the east while it is higher, and lands to the **west**.

## 5. Second order: a deflection to the south (Worked Example 15.2)

Now put the first-order velocity **v** = g_e t²Ω sin λ î − g_e t k̂ into the Coriolis term:

$$
a_y=-2v_x\Omega\cos\lambda=-2\Omega^2\cos\lambda\sin\lambda\,g_et^2
$$

Integrate twice and put in t_f:

$$
y=-\tfrac16\Omega^2\cos\lambda\sin\lambda\,g_et^4=-\frac23\frac{h^2}{g_e}\Omega^2\cos\lambda\sin\lambda
$$

Compared with the eastward deflection:

$$
\frac yx=-\tfrac12(\Omega\cos\lambda)\,t_f
$$

It is about 10⁻⁴: much too small to see. (The change of the centrifugal force and of g with height gives terms of the same tiny size, so this is an estimate.)

## Worked examples

### Example A: Exercise 15.5

h = 50 m, latitude 60° N, so λ = 30°. t_f = √(100/9.8) = 3.19 s. x = ⅓ × 9.8 × 32.6 × 7.292 × 10⁻⁵ × 0.5 = 3.9 × 10⁻³ m = **0.39 cm**.

### Example B: a tower on the equator

h = 100 m, λ = 90°. t_f = 4.52 s. x = ⅓ × 9.8 × 92.2 × 7.292 × 10⁻⁵ = **2.2 cm**.

### Example C: a mine shaft in Kerala

h = 1000 m at the latitude 11°. t_f = 14.3 s. x = ⅓ × 9.8 × 2915 × 7.292 × 10⁻⁵ × cos 11° = **0.68 m** to the east. (No air drag.) The stone would hit the wall of a narrow shaft.

> **Summary:** Put the unperturbed velocity −g t k̂ into −2**Ω** × **v** and integrate twice: x = ⅓gt³Ω sin λ to the east. The southward deflection is of second order and about 10⁴ times smaller.
