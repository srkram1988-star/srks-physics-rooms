---
title: "The Foucault Pendulum: Equations of Motion"
order: 10
unit: 26
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.6. This note explains the ideas in my own words.

## 1. The pendulum that shows the rotation

In 1851 Foucault hung a heavy bob on a 67 m wire in the Panthéon in Paris. The pendulum swung for hours, and its plane of swing slowly turned. People came to "observe the rotation of the Earth".

**At the North Pole** it is easy to see. The plane stays fixed in space, and the Earth turns below it, once a day. An observer on the ground sees the plane turn the other way, once a day.

**At the equator** the plane does not turn at all.

**In between** we have to calculate. The result will be the rate Ω cos λ.

[[sim:foucault]]

## 2. The forces

Axes: x east, y north, z up, with the origin at the lowest point of the bob. θ is the angle of the string with the vertical. ψ is the angle of the projected path with the x axis.

Real forces: the tension T and gravity mg (with the centrifugal part in it). Fictitious: the Coriolis force.

$$
m\mathbf a=\mathbf T+m\mathbf g-2m(\boldsymbol\Omega\times\mathbf v)
$$

## 3. The components

The tension pulls back to the centre: T_x = −T sin θ cos ψ, T_y = −T sin θ sin ψ, T_z = T cos θ. With the components of −2**Ω** × **v** from Eq. 15.7:

$$
\begin{aligned}
-T\sin\theta\cos\psi+2mv_y\Omega\cos\lambda-2mv_z\Omega\sin\lambda&=ma_x&(15.8)\\
-T\sin\theta\sin\psi-2mv_x\Omega\cos\lambda&=ma_y&(15.9)\\
T\cos\theta-mg+2mv_x\Omega\sin\lambda&=ma_z&(15.10)
\end{aligned}
$$

## 4. Simplify for a long pendulum

**Step 1.** The bob hardly moves up and down, so v_z is much smaller than v_x and v_y. Leave out the term with v_z in Eq. 15.8.

**Step 2.** θ is small. The string is almost vertical and T ≈ mg.

**Step 3.** Geometry: x = l sin θ cos ψ and y = l sin θ sin ψ. So T sin θ cos ψ = mg x/l.

**Step 4.** Divide by m:

$$
-\frac glx+2v_y\Omega\cos\lambda=a_x,\qquad-\frac gly-2v_x\Omega\cos\lambda=a_y
$$

**Step 5.** Write g/l = ω² and **K = Ω cos λ**:

$$
\boxed{\ \begin{aligned}\ddot x-2K\dot y+\omega^2x&=0\\\ddot y+2K\dot x+\omega^2y&=0\end{aligned}\ }\tag{15.11}
$$

They are two harmonic oscillators, coupled by the Coriolis terms. Only the vertical part Ω cos λ of the rotation appears.

> **SRK's tip:** Keep the two rates apart. ω = √(g/l) is the fast swing, period some seconds. K = Ω cos λ is the slow turning, period a day or more. K/ω is about 10⁻⁴.

## Worked examples

### Example A: the two rates for Foucault's pendulum

l = 67 m: ω = √(9.8/67) = **0.382 rad/s**, period 16.4 s. Paris has the latitude 48.85°, λ = 41.15°: K = 7.292 × 10⁻⁵ × cos 41.15° = **5.49 × 10⁻⁵ rad/s**.

### Example B: the Coriolis force on the bob

28 kg, amplitude 3 m: largest speed ωA = 1.15 m/s. 2mvK = 2 × 28 × 1.15 × 5.49 × 10⁻⁵ = **3.5 × 10⁻³ N**. It is like the weight of a third of a gram. But it pushes to the right on every swing.

### Example C: how far to the side in one swing?

In one period of 16.4 s the plane turns by K × 16.4 = 9.0 × 10⁻⁴ rad. At 3 m from the centre this is **2.7 mm** per full swing.

> **Summary:** For a long pendulum ẍ − 2Kẏ + ω²x = 0 and ÿ + 2Kẋ + ω²y = 0, with ω² = g/l and K = Ω cos λ, λ the colatitude.
