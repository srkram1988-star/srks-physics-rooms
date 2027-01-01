---
title: "Torque on a Current Loop in a Uniform Magnetic Field"
order: 11
unit: 21
---

Syllabus: Module 4, Unit 21. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 10, sections 10.10 and 10.11. This note explains the ideas in my own words. See also Griffiths, section 6.1.2 (Eq. 6.1), for τ = m × B.

## 1. Force on a straight wire

A straight wire of length **l** with a current I in a uniform field **B** feels the force

$$
\mathbf{F}=I\,(\mathbf{l}\times\mathbf{B}),\qquad F=BIl\sin\phi
$$

where φ is the angle between the wire and the field. This was found in Module 3.

## 2. A rectangular loop

Let PQRS be a rectangular loop that carries a current I in a uniform field **B**.

- The sides of length **b** are parallel to the axis of rotation and perpendicular to **B**.
- The sides of length **a** join them.
- θ is the angle between the **normal** to the loop and **B**.

### Forces on the sides of length a

These two forces are equal and opposite, and they act along the **same line** (the axis). They cancel, and they give no torque. They only try to stretch the loop.

### Forces on the sides of length b

Each side is at right angles to **B**, so each force is

$$
F=BIb
$$

The two forces are opposite in direction but act along **different lines**. They form a couple. The perpendicular distance between the lines is a sin θ.

### The torque

$$
\tau=\text{force}\times\text{arm}=BIb\cdot a\sin\theta
$$

The area of the loop is A = ab, so τ = BIA sin θ. For a coil of N turns

$$
\boxed{\tau=NIAB\sin\theta}
$$

[[sim:looptq]]

## 3. The magnetic moment

Define the **magnetic dipole moment** of the coil as a vector along the normal, in the direction given by the right-hand rule (fingers along the current, thumb along **m**):

$$
\mathbf{m}=NI\mathbf{A},\qquad m=NIA\ \ (\text{A m}^2)
$$

Then the size and the direction of the torque are both given by

$$
\boxed{\boldsymbol{\tau}=\mathbf{m}\times\mathbf{B}}
$$

The torque always tries to turn **m** into the direction of **B**.

| Position of the coil | θ | Torque |
|---|---|---|
| Plane parallel to B | 90° | Largest: NIAB |
| Plane perpendicular to B, m along B | 0° | Zero, stable |
| Plane perpendicular to B, m against B | 180° | Zero, unstable |

> **SRK's tip:** Read the question carefully. If the angle α is given between the **plane** of the coil and B, then θ = 90° − α and τ = NIAB **cos** α.

## 4. The net force is zero

In a uniform field the forces on the four sides add up to zero: there is a torque but no net force. The coil turns without moving away. A net force appears only if the field is not uniform.

## 5. A loop of any shape

Divide a plane loop into many thin rectangular strips, each with the current I round its edge. Along every inner edge two neighbouring strips carry opposite currents, which cancel. Only the outer edge is left, and that is the real loop. Each strip of area dA feels the torque IB sin θ dA. Add them:

$$
\tau=IB\sin\theta\int dA=IAB\sin\theta
$$

So only the **area** matters, not the shape.

## 6. Energy of the loop

The work done against the field to turn the coil from θ₁ to θ₂ is

$$
W=\int_{\theta_1}^{\theta_2}NIAB\sin\theta\,d\theta=mB(\cos\theta_1-\cos\theta_2)
$$

If the energy is taken as zero at θ = 90°,

$$
U=-mB\cos\theta=-\mathbf{m}\cdot\mathbf{B}
$$

**Mechanics comparison.** A pendulum displaced by θ feels the torque −mgl sin θ. Here mgl is replaced by NIAB. So a loop displaced by a small angle and let go **oscillates**. If J is its moment of inertia,

$$
J\frac{d^2\theta}{dt^2}=-NIAB\,\theta\quad\Rightarrow\quad T=2\pi\sqrt{\frac{J}{NIAB}}
$$

## 7. The step to the galvanometer: a radial field

In a galvanometer the torque should not depend on the angle. The pole pieces are made **cylindrical**, and a soft iron cylinder is fixed inside the coil. The field lines in the gap then point along the radius, so the plane of the coil is always parallel to **B**. In every position

$$
\tau=NIAB
$$

and the scale of the instrument is uniform.

## 8. Worked examples

### Example A: a rectangular coil

100 turns, 5 cm × 4 cm, I = 2 A, B = 0.3 T:

$$
m=100\times2\times(0.05\times0.04)=0.4\ \text{A m}^2,\qquad\tau_{max}=0.4\times0.3=0.12\ \text{N m}
$$

If the plane makes 60° with the field, θ = 30° and τ = 0.12 × sin 30° = 0.06 N m.

### Example B: circle or square?

A wire of length L is bent into a loop of one turn. As a circle A = L²/4π; as a square A = L²/16. The circle has the larger area, so it feels the larger torque, in the ratio 16/4π = 1.27.

### Example C: an electron in an orbit

A charge e goes round a circle of radius r with speed v. The current is I = ev/2πr, so

$$
m=\frac{ev}{2\pi r}\,\pi r^2=\frac{evr}{2}
$$

## 9. Summary

> **Summary:** In a uniform field the net force on a closed loop is zero, but there is a couple τ = NIAB sin θ, or τ = m × B with m = NIA. It is largest when the plane of the coil is parallel to B. The energy is U = −m·B. In a radial field τ = NIAB at every angle.
