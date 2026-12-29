---
title: "The Mass on a Spring"
date: 2026-12-29
order: 1
unit: 9
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.1. This note explains the ideas in my own words.

## 1. What is an oscillator?

Pull a swing to one side and let it go. It comes back, passes the lowest point, goes up on the other side, and comes back again. Anything that does this is an **oscillator**. Two things are needed:

- a **force that pulls the body back** to its rest position (a restoring force), and
- the **inertia** of the body, which carries it through the rest position to the other side.

The simplest oscillator is a mass on a spring. Everything in this module grows out of it.

## 2. The force and the equation of motion

A block of mass m can slide without friction. It is tied to a spring of constant k. Let x be the stretch of the spring. **Hooke's law** gives the force:

$$
F=-k\,x
$$

The minus sign carries the physics: the force is always directed towards x = 0. Newton's second law is then

$$
m\frac{d^2x}{dt^2}=-k\,x\qquad\text{or}\qquad \frac{d^2x}{dt^2}+\omega_0^2\,x=0,\qquad \omega_0=\sqrt{\frac{k}{m}}
$$

A motion that obeys this equation is called **simple harmonic motion (SHM)**. In words: *the acceleration is proportional to the displacement and directed towards the rest position.*

The solution, found in the next unit, is a sine or a cosine of ω₀t. One full oscillation takes the time in which ω₀t grows by 2π:

$$
P=\frac{2\pi}{\omega_0}=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac1P=\frac{\omega_0}{2\pi}
$$

[[sim:hmspring]]

**Physical significance.** ω₀ is a contest between two properties. The spring constant k says how strongly the body is pulled back, so a stiff spring gives a fast oscillation. The mass m says how hard it is to change the motion, so a heavy body oscillates slowly. **The amplitude is not in the formula.** A larger pull means a longer way, but also a larger force, and the two effects cancel exactly.

> **SRK's tip:** To test whether a motion is SHM, find the force (or torque) for a displacement x. If it is −(constant) × x, it is SHM, and ω₀² = constant/mass. You never need to solve the equation again.

## 3. A mass that hangs

Hang the mass on the spring. Gravity stretches it by s, where ks = mg. Measure x from this new rest position. The force is then −k(s + x) + mg = −kx, the same as before. **Gravity moves the rest position. It does not change the period.**

Since k/m = g/s, the period can be found from the stretch alone: P = 2π√(s/g).

## 4. Two springs

- **Side by side**, or one on each side of the block: both have the same x, so the forces add and k = k₁ + k₂.
- **End to end:** both carry the same force, so the stretches add and 1/k = 1/k₁ + 1/k₂.

If a spring is cut into two equal halves, each half has the constant 2k.

## 5. Why we meet this equation everywhere

Look at any potential energy curve V(x) near its lowest point x₀. A small piece of the curve looks like a parabola:

$$
V(x)\approx V(x_0)+\tfrac12V''(x_0)\,(x-x_0)^2,\qquad \omega_0=\sqrt{\frac{V''(x_0)}{m}}
$$

So **every** body near a stable rest position is a mass on a spring, if the motion is small. This holds for a boat, a bridge, or an atom in a molecule.

## 6. Worked examples

### Example A: Calicut April 2026

A mass of 5 kg is on a spring of stiffness 2000 N/m. It is displaced by 20 mm and released from rest.

- ω₀ = √(2000/5) = **20 rad/s**, and f = 20/2π = **3.18 Hz**.
- Largest speed ω₀A = 20 × 0.020 = **0.40 m/s**.
- Energy ½kA² = ½ × 2000 × (0.020)² = **0.40 J**.

### Example B: a stretch gives the period

A load stretches a spring by 5.0 cm. Then P = 2π√(0.050/9.8) = **0.45 s**. We needed neither the mass nor k.

### Example C: a vibrating molecule

In the HCl molecule the hydrogen atom (m = 1.63 × 10⁻²⁷ kg, reduced mass) vibrates with f = 8.66 × 10¹³ Hz. The bond has k = 4π²f²m = **480 N/m**. A chemical bond is about as stiff as an ordinary laboratory spring.

## 7. Summary

> **Summary:** A restoring force F = −kx gives simple harmonic motion with ω₀ = √(k/m) and P = 2π√(m/k). The period does not depend on the amplitude. Gravity only shifts the rest position. Near any minimum of V the motion is SHM with k = V″(x₀).
