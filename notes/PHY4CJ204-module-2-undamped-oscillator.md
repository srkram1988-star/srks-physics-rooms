---
title: "The Undamped Harmonic Oscillator"
date: 2026-12-30
order: 5
unit: 10
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.2.2. This note explains the ideas in my own words.

## 1. The general solution

For the block on a spring we found (Eq. 11.8, with ω = ω₀ = √(k/m))

$$
x(t)=C_1e^{i\omega t}+C_2e^{-i\omega t}
$$

$$
\dot x(t)=i\omega C_1e^{i\omega t}-i\omega C_2e^{-i\omega t}
$$

The two constants come from the start. We follow the two cases of the book.

## 2. Derivation 1: pulled to x₀ and released from rest

The start conditions are x(0) = x₀ and ẋ(0) = 0. Put t = 0 into the two lines above. Every exponential becomes 1:

$$
\begin{aligned}
x(0)&=C_1+C_2=x_0\\
\dot x(0)&=i\omega C_1-i\omega C_2=0
\end{aligned}
$$

The second line gives C₁ = C₂. Then the first gives C₁ = C₂ = ½x₀. So

$$
x=\tfrac12x_0\left(e^{i\omega t}+e^{-i\omega t}\right)=\tfrac12x_0(2\cos\omega t)
$$

$$
x=x_0\cos\omega t
$$

The mass goes to and fro between +x₀ and −x₀. The amplitude is A = x₀. The frequency and the period are

$$
f=\frac{\omega}{2\pi}=\frac1{2\pi}\sqrt{\frac km},\qquad P=\frac1f=\frac{2\pi}\omega
$$

## 3. Derivation 2: struck at the centre with the velocity v₀

Now x(0) = 0 and ẋ(0) = v₀:

$$
\begin{aligned}
C_1+C_2&=0\\
i\omega(C_1-C_2)&=v_0
\end{aligned}
$$

So C₂ = −C₁ and C₁ = v₀/2iω. Then

$$
x=\frac{v_0}{2i\omega}\left(e^{i\omega t}-e^{-i\omega t}\right)=\frac{v_0}{2i\omega}(2i\sin\omega t)
$$

$$
x=\frac{v_0}\omega\sin\omega t\tag{11.10}
$$

**The amplitude from the energy.** At x = 0 all the energy is kinetic. At the largest displacement x₀ all of it is potential. So ½mv₀² = ½kx₀², and

$$
x_0=v_0\sqrt{\frac mk}=\frac{v_0}\omega
$$

Eq. 11.10 can therefore be written as x = x₀ sin ωt.

## 4. Derivation 3: any start

In general both constants are needed. The book writes x = x₀ sin(ωt + β), where x₀ now means the amplitude. To keep it apart from the start position we write A for the amplitude:

$$
x=A\sin(\omega t+\beta)=A\sin\beta\cos\omega t+A\cos\beta\sin\omega t
$$

Let the start be x(0) = x₀ and ẋ(0) = v₀. From x(0), A sin β = x₀. From ẋ(0) = Aω cos β, A cos β = v₀/ω. So

$$
x=x_0\cos\omega t+\frac{v_0}\omega\sin\omega t
$$

Square and add the two conditions, and then divide them:

$$
A=\sqrt{x_0^2+\frac{v_0^2}{\omega^2}},\qquad\tan\beta=\frac{\omega x_0}{v_0}
$$

[[sim:hmsho]]

> **SRK's tip:** The *system* (k and m) fixes the period. The *start* (x₀ and v₀) fixes the amplitude and the phase. If a question changes only the start, the period stays the same.

## 5. Position, velocity and acceleration

$$
x=A\cos\omega_0t,\qquad v=-A\omega_0\sin\omega_0t,\qquad a=-A\omega_0^2\cos\omega_0t=-\omega_0^2x
$$

- At the **centre** the speed is largest, Aω₀, and the acceleration is zero.
- At the **ends** the speed is zero and the acceleration is largest, Aω₀².
- v is a quarter of a period ahead of x. The acceleration is half a period ahead, that is, exactly opposite to x.

**Physical significance.** Students often think that where the body stands still nothing acts on it. It is the other way. At the end of the swing the force is at its largest. That is why the body turns round.

## 6. A picture: the shadow of a circular motion

Let a point move on a circle of radius A with the steady angular velocity ω₀. Its shadow on a diameter moves as x = A cos ω₀t. So SHM is the shadow of uniform circular motion. This is why we call ω₀ an *angular* frequency, although nothing turns.

## 7. Worked examples

### Example A (after Exercise 11.2)

m = 5 kg, k = 100 N/m, x₀ = 3.0 cm, v₀ = −5.8 cm/s. ω₀ = √20 = 4.47 rad/s, and v₀/ω₀ = −1.3 cm. So

$$
x=(3.0\cos4.47t-1.3\sin4.47t)\ \text{cm},\qquad A=\sqrt{3.0^2+1.3^2}=3.3\ \text{cm}
$$

### Example B: a bullet in a block (IIT-JAM 2016)

A 0.02 kg bullet at 200 m/s sticks in a 0.38 kg block on a spring with k = 640 N/m. Momentum: v₀ = 0.02 × 200/0.40 = 10 m/s. ω₀ = √(640/0.40) = 40 rad/s. The block was at the centre, so x = (10/40) sin 40t = **0.25 sin 40t** metres.

### Example C: largest acceleration

m = 0.2 kg, k = 100 N/m, A = 0.1 m. ω₀ = 22.4 rad/s, P = **0.281 s**, largest speed 2.24 m/s, largest acceleration ω₀²A = 500 × 0.1 = **50 m/s²**, five times g.

## 8. Summary

> **Summary:** x″ + ω₀²x = 0 has the solution x = x₀ cos ω₀t + (v₀/ω₀) sin ω₀t = A sin(ω₀t + β), with A² = x₀² + (v₀/ω₀)². The speed is largest at the centre, the acceleration at the ends. The system fixes ω₀; the start fixes A and β.
