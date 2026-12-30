---
title: "Forced Motion with Damping"
date: 2026-12-30
order: 14
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.5. This note explains the ideas in my own words.

## 1. The equation

Now the real case: spring, resistance and a sine force. Divide Eq. 11.17 by m:

$$
\ddot x+\frac bm\dot x+\frac km\,x=\frac{F_0}m\sin\omega_dt
$$

We take an underdamped oscillator. So x_g = Ae^(−γt) cos(ω₁t + θ), from Eq. 11.15.

## 2. Derivation of the particular solution

**Step 1.** Replace the sine by e^(iω_d t) and try ξ_p = Ce^(iω_d t):

$$
C\left(-\omega_d^2+i\omega_d\frac bm+\omega_0^2\right)e^{i\omega_dt}=\frac{F_0}m\,e^{i\omega_dt}
$$

**Step 2.** Solve for C:

$$
C=\frac{F_0/m}{(\omega_0^2-\omega_d^2)+i\omega_db/m}
$$

**Step 3.** C is complex. Multiply above and below by the complex conjugate of the denominator:

$$
C=\frac{(F_0/m)\left[(\omega_0^2-\omega_d^2)-i\omega_db/m\right]}{(\omega_0^2-\omega_d^2)^2+(\omega_db/m)^2}
$$

**Step 4.** Multiply by e^(iω_d t) = cos ω_d t + i sin ω_d t and take the **imaginary part**. Only two of the four products contain i:

$$
x_p=\frac{F_0}m\;\frac{(\omega_0^2-\omega_d^2)\sin\omega_dt-(\omega_db/m)\cos\omega_dt}{(\omega_0^2-\omega_d^2)^2+(\omega_db/m)^2}\tag{11.26}
$$

The full motion is x = x_g + x_p. The first part dies out as e^(−γt), and only x_p is left.

## 3. Derivation of the amplitude and the phase

Use the identity

$$
P\sin\omega t+R\cos\omega t=\sqrt{P^2+R^2}\,\cos(\omega t-\phi),\qquad\tan\phi=\frac PR
$$

(Check it: cos(ωt − φ) = cos ωt cos φ + sin ωt sin φ, with cos φ = R/√(P² + R²) and sin φ = P/√(P² + R²).)

Call the denominator of Eq. 11.26 N. Then P = (F₀/m)(ω₀² − ω_d²)/N and R = −(F₀/m)(ω_d b/m)/N. So

$$
\sqrt{P^2+R^2}=\frac{F_0}m\,\frac{\sqrt N}N=\frac{F_0/m}{\sqrt N}
$$

Take m into the root:

$$
x_p=\frac{F_0}{\sqrt{m^2(\omega_0^2-\omega_d^2)^2+\omega_d^2b^2}}\,\cos(\omega_dt-\phi)\tag{11.27}
$$

$$
\phi=\tan^{-1}\left[\frac{\omega_0^2-\omega_d^2}{-\omega_db/m}\right]
$$

This phase is Worked Example 11.5 of the book.

## 4. The lag behind the force

The force is a *sine*, and the book writes x as a *cosine*. To see the lag directly, write both as sines. Put φ = 90° + δ. Then cos(ω_d t − φ) = sin(ω_d t − δ), and with b/m = 2γ

$$
x_p=A\sin(\omega_dt-\delta),\qquad\tan\delta=\frac{\omega_db/m}{\omega_0^2-\omega_d^2}=\frac{2\gamma\omega_d}{\omega_0^2-\omega_d^2}
$$

$$
A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega_d^2)^2+4\gamma^2\omega_d^2}}
$$

From here on A is this steady amplitude. It is the same as in Eq. 11.27. The angle δ says how far x is behind F.

[[sim:hmdriven]]

## 5. What the steady state looks like

- It has the frequency of the **force**, ω_d.
- Its amplitude is **fixed**. The energy given by the force in each swing is equal to the energy lost.
- It **lags** behind the force by the angle δ, between 0° and 180°.
- It does **not** depend on how the motion was started.

## 6. The lag

| ω_d | δ | reason |
|---|---|---|
| far below ω₀ | near 0° | the spring decides: x follows F |
| **at ω₀** | **exactly 90°** | F is along the velocity |
| far above ω₀ | near 180° | the mass decides: x is opposite to F |

**Physical significance.** At ω₀ the spring force and the mass times acceleration cancel at every moment. The outside force has only the resistance to overcome: F = b dx/dt. So it points along the velocity all the time and gives as much energy as it can.

> **SRK's tip:** Take care with tan δ. Above ω₀ it is negative, and a calculator gives an angle between −90° and 0. Add 180°. At ω₀ exactly, δ is 90°. The rule is that sin δ is always positive. In the book's Worked Example 11.5 the arctangent needs the same care.

## 7. Derivation of the power

The power of the force at any moment is

$$
Fv=F_0\sin\omega_dt\cdot A\omega_d\cos(\omega_dt-\delta)
$$

Write cos(ω_d t − δ) = cos ω_d t cos δ + sin ω_d t sin δ. Over a full period the average of sin·cos is zero and the average of sin² is ½. So

$$
\langle P\rangle=\tfrac12F_0\,\omega_dA\sin\delta
$$

From the formulas for A and tan δ, sin δ = bω_dA/F₀. Therefore

$$
\langle P\rangle=\tfrac12b\,\omega_d^2A^2
$$

This is exactly the average of bẋ², the loss by the resistance. **In the steady state the force gives as much energy as the damping takes.** The power is largest at ω_d = ω₀ exactly, where it is F₀²/2b.

## 8. Worked examples

### Example A

m = 0.5 kg, k = 10 N/m, b = 0.4 kg/s, F₀ = 0.14 N. ω₀² = 20 s⁻², γ = 0.4 s⁻¹, F₀/m = 0.28 m/s².

- At ω_d = 2 rad/s: √(16² + 1.6²) = 16.1, so A = **1.7 cm**, δ = arctan(1.6/16) = **5.7°**.
- At ω_d = ω₀ = 4.47 rad/s: A = 0.28/(2 × 0.4 × 4.47) = **7.8 cm**, δ = **90°**.
- At ω_d = 8 rad/s: ω₀² − ω_d² = −44, 2γω_d = 6.4. A = 0.28/44.5 = **0.63 cm**. tan δ = −0.145, so δ = 180° − 8.3° = **171.7°**.

### Example B: how long does the start last?

In the same oscillator x_g falls as e^(−0.4t). After 5/γ = **12.5 s** it is below 1 %.

### Example C: amplitude at resonance

At ω_d = ω₀, A = F₀/(bω₀). With m = 1 kg, k = 100 N/m, b = 0.5 kg/s and F₀ = 1 N: A = 1/(0.5 × 10) = **0.2 m**. The static stretch would be only 1 cm.

## 9. Summary

> **Summary:** After the transient has died, x = A sin(ω_d t − δ) with A = (F₀/m)/√((ω₀² − ω_d²)² + 4γ²ω_d²). The lag δ goes from 0° through 90° at ω₀ to 180°. At ω₀ the force is along the velocity and gives the most power.
