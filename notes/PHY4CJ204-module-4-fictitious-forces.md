---
title: "Fictitious Forces: Centrifugal and Coriolis"
order: 3
unit: 23
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.3. This note explains the ideas in my own words.

## 1. What we want

Newton's second law holds with the *inertial* acceleration. But we live on the rotating Earth and measure **v_r** and **a_r**. So we must write **a_i** with these.

## 2. Derivation

**Step 1. Velocity,** from the operator equation with **U** = **r**:

$$
\mathbf v_i=\mathbf v_r+\boldsymbol\Omega\times\mathbf r
$$

**Step 2. Acceleration.** Use the operator equation again, now on **v_i**:

$$
\mathbf a_i=\left[\frac{d\mathbf v_i}{dt}\right]_{\text{inertial}}=\left[\frac d{dt}(\mathbf v_r+\boldsymbol\Omega\times\mathbf r)\right]_{\text{rot}}+\boldsymbol\Omega\times(\mathbf v_r+\boldsymbol\Omega\times\mathbf r)
$$

**Step 3.** Differentiate the product:

$$
\mathbf a_i=\mathbf a_r+\frac{d\boldsymbol\Omega}{dt}\times\mathbf r+\boldsymbol\Omega\times\mathbf v_r+\boldsymbol\Omega\times\mathbf v_r+\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)
$$

**Step 4.** The Earth turns steadily: d**Ω**/dt = 0. The two equal terms add up:

$$
\mathbf a_i=\mathbf a_r+2\boldsymbol\Omega\times\mathbf v_r+\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)
$$

**Step 5.** In the inertial frame **a_i** = **F**/m, with the real force **F**. Solve for **a_r**:

$$
\mathbf a_r=\frac{\mathbf F}m-2\boldsymbol\Omega\times\mathbf v_r-\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)\tag{15.5}
$$

**Step 6.** Or in the form of a second law:

$$
\boxed{\ \mathbf F-2m\,\boldsymbol\Omega\times\mathbf v_r-m\,\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r)=m\mathbf a_r\ }\tag{15.6}
$$

## 3. The two fictitious forces

| | Centrifugal force | Coriolis force |
| --- | --- | --- |
| Formula | −m**Ω** × (**Ω** × **r**) | −2m**Ω** × **v_r** |
| Size | mΩ²ρ, with ρ the distance from the axis | 2mΩv_r sin(angle between **Ω** and **v_r**) |
| Direction | away from the axis | perpendicular to **Ω** and to **v_r** |
| Acts on | every body, also at rest | only on a body that *moves* in the rotating frame |
| Work | can do work (potential energy −½mΩ²ρ²) | never, it is perpendicular to the velocity |

A **real** force is an interaction between two bodies. A **fictitious** force comes only from the acceleration of the coordinate system. In the inertial frame it is not there.

[[sim:frame]]

> **SRK's tip:** For directions use the right hand: fingers from **Ω** to **v_r**, the thumb gives **Ω** × **v_r**. The Coriolis force is the *opposite* of the thumb.

## 4. Why two times?

One **Ω** × **v_r** comes from the turning of the direction of **v_r**. The other comes from the change of **Ω** × **r**: when you walk outward, you come to places that move faster.

## Worked examples

### Example A: IIT-JAM 2019

The Coriolis force −2m**ω** × **v** is a cross product. So it is perpendicular to **both** the velocity and the axis of rotation.

### Example B: a particle at rest in space

A particle sits at rest in an inertial frame at the distance R from the axis of a frame that rotates with ω. In the rotating frame it goes round *backward* with v_r = ωR. Centrifugal force: **+mω²R** outward. Coriolis force: **−2mω²R**, inward. The sum is −mω²R, just the centripetal force needed for the circle. This is also GATE 2015: the Sun seen from a frame that turns with the Earth.

### Example C: how big on the Earth?

A car at 100 km/h (27.8 m/s): 2Ωv ≤ 2 × 7.29 × 10⁻⁵ × 27.8 = **4 × 10⁻³ m/s²**, 1/2400 of g. You do not feel it. But it acts on air and water for days, and makes the cyclones turn.

> **Summary:** m**a_r** = **F** − 2m**Ω** × **v_r** − m**Ω** × (**Ω** × **r**). The second term is the Coriolis force, the third the centrifugal force. The Coriolis force is zero for a body at rest in the rotating frame.
