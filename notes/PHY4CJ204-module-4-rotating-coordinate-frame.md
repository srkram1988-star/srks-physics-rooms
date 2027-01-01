---
title: "A Rotating Coordinate Frame"
order: 2
unit: 22
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.2. This note explains the ideas in my own words.

## 1. Sitting still, and yet accelerating

An ant stands still on a turning basketball. It goes round in a circle, so its velocity changes direction all the time. It is accelerated toward the axis. We on the Earth are in the same position.

A coordinate system fixed to a rotating body is therefore an accelerated frame, even if the rotation is perfectly steady.

## 2. Two frames with the same origin

- (x, y, z) is at rest with respect to the fixed stars.
- (x′, y′, z′) is fixed to the Earth and turns with it with the angular velocity **Ω** along the common z axis.

Both have the origin at the centre of the Earth.

## 3. Derivation of the rule

**Step 1. A point at rest on the Earth.** In the rotating frame (d**r**/dt)_rot = 0. But seen from space the point goes round the axis. In the time dt the tip of **r** moves by r sin θ · Ωdt, perpendicular to **Ω** and **r**. So

$$
\left[\frac{d\mathbf r}{dt}\right]_{\text{inertial}}=\boldsymbol\Omega\times\mathbf r
$$

**Step 2. A person who walks** with the velocity (d**r**/dt)_rot = **v_r** relative to the Earth. Both velocities add:

$$
\left[\frac{d\mathbf r}{dt}\right]_{\text{inertial}}=\mathbf v_r+\boldsymbol\Omega\times\mathbf r
$$

**Step 3. Any vector U.** Write it with the rotating unit vectors: **U** = U₁**e**₁ + U₂**e**₂ + U₃**e**₃. Seen from space, both the components and the unit vectors change, and d**e_i**/dt = **Ω** × **e_i** by step 1:

$$
\frac{d\mathbf U}{dt}=\sum_i\frac{dU_i}{dt}\mathbf e_i+\sum_iU_i\,(\boldsymbol\Omega\times\mathbf e_i)
$$

The first sum is the change that an observer in the rotating frame sees. So

$$
\boxed{\ \left[\frac{d\mathbf U}{dt}\right]_{\text{inertial}}=\left[\frac{d\mathbf U}{dt}\right]_{\text{rot}}+\boldsymbol\Omega\times\mathbf U\ }\tag{15.3}
$$

As an **operator equation**:

$$
\left[\frac d{dt}\right]_{\text{inertial}}=\left[\frac d{dt}\right]_{\text{rot}}+\boldsymbol\Omega\times\tag{15.4}
$$

[[sim:frame]]

> **SRK's tip:** The same vector must stand in all three places. If you differentiate **v_i** on the left, then **v_i** must also stand on the right, not **v_r**.

## 4. Ω is the same for both (Exercise 15.2)

Put **U** = **Ω** into Eq. 15.3. **Ω** × **Ω** = 0, so (d**Ω**/dt)_inertial = (d**Ω**/dt)_rot.

## Worked examples

### Example A: Exercise 15.1, a merry-go-round

A child sits on a wooden horse at the distance R. (a) Velocity in the rotating frame: **0**. (b) In the inertial frame: **Ω** × **r** = **ΩR φ̂**. (c) Apparent acceleration in the rotating frame: **0**. (d) Inertial acceleration, by Eq. 15.3 with **U** = **v_i** = ΩR φ̂, which is constant in the rotating frame: **Ω** × ΩRφ̂ = **−Ω²R ρ̂**. ✓ It is the centripetal acceleration.

### Example B: your speed in this room

Ω = 7.292 × 10⁻⁵ rad/s, R = 6.37 × 10⁶ m. At the equator ΩR = **465 m/s**. In Kerala (latitude 11°) ΩR cos 11° = **456 m/s** toward the east.

### Example C: IIT-JAM 2021

A particle is at the origin at t = 0 and moves with the constant velocity V î in an inertial frame. A second frame turns anticlockwise with ω about z, and its axes coincide with the first ones at t = 0. Find the velocity in the rotating frame at t = π/2ω.

At that moment **r** = (πV/2ω) î, so **ω** × **r** = (πV/2) ĵ and **v_r** = **v** − **ω** × **r** = V î − (πV/2) ĵ. The frame has turned by 90°, so î = −ĵ′ and ĵ = î′. The components in the rotating frame are **(−πV/2, −V)**.

> **Summary:** (d**U**/dt)_inertial = (d**U**/dt)_rot + **Ω** × **U** for every vector **U**. For the position: **v_i** = **v_r** + **Ω** × **r**.
