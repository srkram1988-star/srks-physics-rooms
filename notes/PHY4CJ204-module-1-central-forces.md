---
title: "Central Forces"
order: 2
unit: 2
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.3. This note explains the ideas in my own words.

## 1. Definition

A **central force** is directed toward or away from a fixed point, and its size depends only on the distance from that point. With the fixed point as origin:

$$
\mathbf F=f(r)\,\hat{\mathbf r}
$$

f(r) < 0 is an attraction, f(r) > 0 a repulsion.

- **Gravitation:** $\displaystyle \mathbf F=-\frac{GMm}{r^2}\hat{\mathbf r}$
- **Electrostatic force:** $\displaystyle \mathbf F=\frac{1}{4\pi\epsilon_0}\frac{q_1q_2}{r^2}\hat{\mathbf r}$
- **A spring tied to the origin:** F = −kr r̂
- **The Lennard-Jones force** between two molecules: a repulsion at short distance plus an attraction at larger distance.

[[sim:central]]

## 2. The motion is in a plane

**Proof 1 (with the acceleration).**

**Step 1.** At one moment the vectors **r** and **v** define a plane. The particle is in it.

**Step 2.** It can leave this plane only if its acceleration has a component perpendicular to the plane.

**Step 3.** The force is along **r**, so the acceleration **a** = **F**/m is along **r** too. It lies *in* the plane.

There is no perpendicular component. So the particle stays in the plane. ∎

**Proof 2 (with the angular momentum).** The next note shows that **l** = m**r** × **v** is constant. By the rule of the cross product **r** is perpendicular to **l** at all times:

$$
\mathbf r\cdot\mathbf l=m\,\mathbf r\cdot(\mathbf r\times\mathbf v)=0
$$

All points with **r** · **l** = 0 lie in one plane through the origin, perpendicular to the constant vector **l**. ∎

This is why two coordinates are enough: r and θ.

> **SRK's tip:** In the exam write both words: the *direction* of **l** is constant, so the motion is in a plane. The *size* of **l** is constant, so the areal velocity is constant.

## 3. Is the Sun really at rest?

Both bodies go round their common centre of mass. But if M is much larger than m, the centre of mass is almost at the centre of M, and M may be taken at rest. To be exact, replace m by the reduced mass μ and let **r** be the vector from one body to the other:

$$
\mu=\frac{m_1m_2}{m_1+m_2}
$$

[[sim:twobody]]

## 4. The fixed line in space

The angle θ needs a fixed direction to start from. Astronomers use the line from the Earth to the Sun at the vernal equinox, called the **First Point in Aries** (♈). Because the axis of the Earth turns slowly (once in about 25 000 years), this point is now in the constellation Pisces.

## Worked examples

### Example A: central or not?

(a) F = −(k/r³) r̂: central. (b) F = −kx x̂: not central, since it depends on x alone and points along x. (c) F = (k/r) θ̂: not central, since it does not point along **r**. It has a torque.

### Example B: the plane of the motion

A particle under a central force is at **r** = (1, 2, 0) m with **v** = (0, 1, 1) m/s. **r** × **v** = (2, −1, 1). The motion stays in the plane 2x − y + z = 0. Check: 2·1 − 2 + 0 = 0.

> **Summary:** F = f(r) r̂. The force has no component out of the plane of **r** and **v**, so the motion is in a fixed plane through the centre, perpendicular to **l**.
