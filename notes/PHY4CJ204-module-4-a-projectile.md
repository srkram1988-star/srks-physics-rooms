---
title: "A Projectile"
order: 9
unit: 25
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.5.2 (Worked Example 15.3, Problem 15.6). This note explains the ideas in my own words.

## 1. The problem

A cannon at the colatitude λ fires a shell with the speed v₀. The direction is φ east of north, and the elevation angle is θ. How does the rotation of the Earth change the path? We leave out the air.

[[sim:maproj]]

## 2. Worked Example 15.3

**(a) The unperturbed velocity.** At the start

$$
v_{0x}=v_0\cos\theta\sin\phi,\qquad v_{0y}=v_0\cos\theta\cos\phi,\qquad v_{0z}=v_0\sin\theta
$$

and without rotation v_x and v_y are constant, and v_z = v₀ sin θ − gt.

**(b) The accelerations.** Put these into Eq. 15.7:

$$
\begin{aligned}
a_x&=2v_0\Omega\cos\lambda\cos\theta\cos\phi-2\Omega\sin\lambda\,(v_0\sin\theta-gt)\\
a_y&=-2v_0\Omega\cos\lambda\cos\theta\sin\phi\\
a_z&=2v_0\Omega\sin\lambda\cos\theta\sin\phi-g
\end{aligned}
$$

**(c) The velocities.** Integrate once:

$$
\begin{aligned}
v_x&=v_0\cos\theta\sin\phi+(2v_0\Omega\cos\lambda\cos\theta\cos\phi)t-(2v_0\Omega\sin\lambda\sin\theta)t+gt^2\Omega\sin\lambda\\
v_y&=v_0\cos\theta\cos\phi-(2v_0\Omega\cos\lambda\cos\theta\sin\phi)t\\
v_z&=v_0\sin\theta-gt+(2v_0\Omega\sin\lambda\cos\theta\sin\phi)t
\end{aligned}
$$

**(d) The sideways deflection of a shell fired north** (φ = 0). Integrate v_x:

$$
x=v_0\Omega\cos\lambda\cos\theta\,t^2-v_0\Omega\sin\lambda\sin\theta\,t^2+\tfrac13gt^3\Omega\sin\lambda
$$

It lands at t_f = 2v₀ sin θ/g. Put it in:

$$
\boxed{\ x=\Omega\cos\lambda\,(v_0\cos\theta)\,t_f^2-\frac43\,\Omega\sin\lambda\,\frac{(v_0\sin\theta)^3}{g^2}\ }
$$

The first part is the usual deflection to the right (east). The second part comes from the vertical motion and points west. It is *not* zero, although v_z is as often up as down. On the way up the shell gets a velocity to the west. On the way down the push is to the east, but it only takes this velocity away again. So the shell moves west all the time.

## 3. Fired east

φ = 90°. a_y = −2v₀Ω cos λ cos θ: to the south, again right. a_z is a little less negative. So the shell stays longer in the air and the **range grows**. Fired west, the range gets smaller. (This is the Eötvös effect.)

> **SRK's tip:** At the equator cos λ = 0. A shell fired north there is *not* deflected to the right at all. Only the small western part is left. This was the question of April 2026.

## 4. Thrown straight up (Problem 15.6)

θ = 90°. The first part is zero, and

$$
x=-\frac43\,\Omega\sin\lambda\,\frac{v_0^3}{g^2}
$$

It lands to the **west**. With h = v₀²/2g this is four times the eastward deflection of a stone dropped from the same height h. At the top the stone has the velocity Ω sin λ v₀²/g to the west. The push during the fall is to the east and takes this velocity away again, but until then the stone has moved west all the time.

## Worked examples

### Example A: Calicut April 2026

A cannon fires north from the equator with v₀ = 200 m/s at 45°. Find the deflection.

λ = 90°: cos λ = 0 and sin λ = 1. v₀ sin θ = 141.4 m/s. x = −(4/3) × 7.292 × 10⁻⁵ × 141.4³/9.8² = **−2.9 m**, to the west. The range is v₀²/g = 4080 m and the time 28.9 s.

**How does it change with the colatitude?** Toward the north the first part Ω cos λ v₀ cos θ t_f² = 8.6 m × cos λ grows, and the second falls. At λ = 45° the sum is 6.07 − 2.02 = **+4.0 m**, to the east. It is zero at tan λ = 3, λ = 71.6° (latitude 18.4°).

### Example B: a ball thrown up

v₀ = 30 m/s at λ = 79°. It rises to 46 m. x = −(4/3) × 7.292 × 10⁻⁵ × 0.982 × 27000/96 = **−2.7 cm**.

### Example C: a cricket ball

30 m/s, 1 s in the air, at the latitude 30° (λ = 60°). Sideways: Ω cos λ v t² = 7.292 × 10⁻⁵ × 0.5 × 30 = **1.1 mm**. No need to aim differently.

> **Summary:** Put the unperturbed velocities into Eq. 15.7 and integrate. Fired north: x = Ω cos λ v₀ cos θ t_f² − (4/3)Ω sin λ (v₀ sin θ)³/g². Thrown straight up: lands to the west.
