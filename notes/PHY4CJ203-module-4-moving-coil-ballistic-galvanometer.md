---
title: "Moving Coil Ballistic Galvanometer: Theory and Sensitivity"
order: 12
unit: 22
---

Syllabus: Module 4, Unit 22. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 10, sections 10.10 and 10.11. This note explains the ideas in my own words.

## 1. What is a ballistic galvanometer?

An ordinary galvanometer measures a **steady current**. A ballistic galvanometer (B.G.) measures a **charge** that passes in a very short time, for example when a capacitor is discharged. The charge gives the coil a sudden kick, and the first swing (the **throw**) tells us the charge.

## 2. Construction

- A rectangular coil of many turns of thin insulated copper wire is wound on a **non-conducting** frame, such as ivory or bamboo.
- It hangs by a phosphor-bronze strip between the **cylindrical** pole pieces of a strong permanent magnet. A light spring below leads the current out.
- A soft iron cylinder fixed inside the coil makes the field strong and **radial**.
- A small mirror on the suspension reflects a spot of light on to a scale 1 m away.

| | Ballistic | Dead-beat (ordinary) |
|---|---|---|
| Measures | Charge | Steady current |
| Coil | Heavy, large moment of inertia | Light |
| Period | Long | Short |
| Frame | Non-conducting: little damping | Metal: strong damping |
| Motion | Swings many times | Comes to rest at once |

## 3. Steady current

In a radial field the deflecting torque is NIAB. The twisted suspension gives a restoring torque cθ, where c is the torque for unit twist. In equilibrium

$$
NIAB=c\,\theta\quad\Rightarrow\quad\boxed{I=\frac{c}{NAB}\,\theta}
$$

The deflection is proportional to the current.

[[sim:galvo mode=pulse]]

## 4. Theory of the ballistic galvanometer

### Conditions

1. The whole charge must pass **before** the coil has moved appreciably. So the period of the coil must be long compared with the time of discharge.
2. The damping must be small.

### Step 1: the kick

While the current i flows, the torque is NiAB. In a time dt it gives the angular impulse NiAB dt. The whole impulse equals the angular momentum gained by the coil, whose moment of inertia is J:

$$
\int NiAB\,dt=NAB\int i\,dt=NAB\,q=J\omega\tag{1}
$$

Here q is the total charge, and ω is the angular velocity with which the coil starts.

### Step 2: the swing

The kinetic energy of the coil is used up in twisting the suspension through the angle θ. The work done against the torque cθ is ½cθ², so

$$
\tfrac12J\omega^2=\tfrac12c\,\theta^2\quad\Rightarrow\quad J\omega^2=c\,\theta^2\tag{2}
$$

### Step 3: the period

The coil with its suspension is a torsion pendulum with the period

$$
T=2\pi\sqrt{\frac{J}{c}}\quad\Rightarrow\quad J=\frac{cT^2}{4\pi^2}\tag{3}
$$

### Step 4: put them together

Multiply (2) by J and use (3):

$$
J^2\omega^2=cJ\theta^2=\frac{c^2T^2}{4\pi^2}\theta^2\quad\Rightarrow\quad J\omega=\frac{cT}{2\pi}\,\theta
$$

Put this in (1):

$$
\boxed{q=\frac{T}{2\pi}\cdot\frac{c}{NAB}\,\theta}
$$

So the charge is proportional to the **first throw** θ. This formula is for a coil without damping. The correction for damping is in the next note.

> **SRK's tip:** c/NAB is the constant that you get with a **steady** current. Multiply it by T/2π and it becomes the constant for **charge**. That is how the B.G. is calibrated with a steady current and a stop-watch.

**Mechanics comparison.** This is the **ballistic pendulum**. A bullet gives the block its momentum in an instant, before the block has moved. Then the block swings up, and its height tells us the momentum. Impulse first, energy afterwards: the same two steps.

## 5. Current sensitivity and voltage sensitivity

**Current sensitivity** is the deflection for unit current:

$$
S_I=\frac{\theta}{I}=\frac{NAB}{c}
$$

It is increased by a larger N, A or B and by a smaller c (a thin phosphor-bronze strip).

**Voltage sensitivity** is the deflection for unit voltage across the galvanometer. If its resistance is R_g, V = IR_g and

$$
S_V=\frac{\theta}{V}=\frac{NAB}{c\,R_g}=\frac{S_I}{R_g}
$$

Doubling the number of turns doubles S_I, but it also doubles the resistance of the coil. So S_V hardly changes.

**Charge sensitivity** is the throw for unit charge: θ/q = (2π/T)(NAB/c).

The **figure of merit** is the current that gives a deflection of one division (1 mm on a scale 1 m away). It is the reverse of the current sensitivity.

## 6. Worked examples

### Example A: sensitivity

N = 50, A = 2 cm², B = 0.2 T, c = 10⁻⁷ N m/rad, R_g = 50 Ω:

$$
S_I=\frac{50\times2\times10^{-4}\times0.2}{10^{-7}}=2\times10^{4}\ \text{rad/A},\qquad S_V=\frac{2\times10^{4}}{50}=400\ \text{rad/V}
$$

### Example B: a charge

A B.G. with c/NAB = 2 × 10⁻⁵ A/rad has a period of 10 s. A discharge gives a throw of 0.15 rad. Without damping,

$$
q=\frac{10}{2\pi}\times2\times10^{-5}\times0.15=4.8\ \mu\text{C}
$$

### Example C: angle from the scale

The light spot turns through 2θ when the mirror turns through θ. On a scale at a distance D a shift d means, for small angles,

$$
\theta=\frac{d}{2D}
$$

A throw of 120 mm at 1 m is θ = 0.06 rad.

## 7. Summary

> **Summary:** Steady current: I = (c/NAB)θ. Charge: NABq = Jω, ½Jω² = ½cθ², T = 2π√(J/c), so q = (T/2π)(c/NAB)θ. The discharge must be over before the coil moves, and the damping must be small. Current sensitivity NAB/c; voltage sensitivity NAB/(cR_g).
