---
title: "The Foucault Pendulum: Solution and Precession"
order: 11
unit: 26
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.6 (Worked Examples 15.4 and 15.5). This note explains the ideas in my own words.

## 1. A neat trick: one complex equation

**Step 1.** Define ζ = x + iy. Multiply the second of Eqs. 15.11 by i and add it to the first. The middle terms give −2Kẏ + 2iKẋ = 2iK(ẋ + iẏ) = 2iKζ̇:

$$
\ddot\zeta+2iK\dot\zeta+\omega^2\zeta=0
$$

It looks like the equation of a damped oscillator.

**Step 2.** Try ζ = e^(pt):

$$
p^2+2iKp+\omega^2=0\quad\Rightarrow\quad p=-iK\pm i\sqrt{K^2+\omega^2}
$$

**Step 3.** K ≪ ω, so K² under the root can be left out: p = −i(K ± ω). The solution is

$$
\zeta(t)=Ae^{-i(K+\omega)t}+Be^{-i(K-\omega)t}\tag{15.12}
$$

With the complex constants A = a + ib and B = c + id:

$$
\zeta(t)=(a+ib)e^{-i(K+\omega)t}+(c+id)e^{-i(K-\omega)t}\tag{15.13}
$$

## 2. Worked Example 15.4: released from rest at x = A₀, y = 0

**Step 1.** Write the constants as ½Ce^(∓iβ):

$$
\zeta=\tfrac12Ce^{-iKt}\left[e^{-i(\omega t+\beta)}+e^{+i(\omega t+\beta)}\right]=Ce^{-iKt}\cos(\omega t+\beta)
$$

**Step 2.** e^(−iKt) = cos Kt − i sin Kt. Take the real and the imaginary part:

$$
x=C\cos Kt\cos(\omega t+\beta),\qquad y=-C\sin Kt\cos(\omega t+\beta)
$$

**Step 3.** The start gives C = A₀ and β = 0:

$$
\boxed{\ \begin{aligned}x(t)&=[A_0\cos(\Omega t\cos\lambda)]\cos\omega t\\y(t)&=-[A_0\sin(\Omega t\cos\lambda)]\cos\omega t\end{aligned}\ }
$$

**Meaning.** y/x = −tan Kt. At every moment the bob is on a line that makes the angle ψ = −Kt with the x axis. So the **plane of swing turns with the rate**

$$
\left|\frac{d\psi}{dt}\right|=\Omega\cos\lambda
$$

The minus sign says: **clockwise** in the northern hemisphere, seen from above.

[[sim:foucault]]

## 3. A more general way

Try x = Ae^(pt) and y = Be^(pt) in Eqs. 15.11:

$$
A(p^2+\omega^2)-B(2Kp)=0,\qquad A(2Kp)+B(p^2+\omega^2)=0
$$

A solution that is not zero needs a zero determinant:

$$
(p^2+\omega^2)^2+(2Kp)^2=0\quad\Rightarrow\quad p^2+\omega^2=\pm2iKp
$$

So p = ±iK ± i√(K² + ω²). The book lists the two roots

$$
p=-iK\pm i\sqrt{K^2+\omega^2}\tag{15.14}
$$

which are those of the trick above. The other two are their complex conjugates and give the same real motion.

## 4. Worked Example 15.5: a frame that turns with the plane

Look at the pendulum from a frame that turns with the rate K, just like the plane of swing. There the bob moves on a fixed line. Call its position on the line s:

$$
x=s\cos Kt,\qquad y=-s\sin Kt
$$

Add the two Eqs. 15.11:

$$
\ddot x+\ddot y+2K(\dot x-\dot y)+\omega^2(x+y)=0\tag{15.15}
$$

Put in x and y. (Exercise 15.9: ẍ + ÿ = s̈(cos − sin) − 2Kṡ(sin + cos) − K²s(cos − sin), and 2K(ẋ − ẏ) = 2Kṡ(cos + sin) + 2K²s(cos − sin).) The ṡ terms cancel, and

$$
\ddot s+(K^2+\omega^2)s=0\tag{15.16}
$$

With K ≪ ω this is simple harmonic motion, s̈ + ω²s = 0. So in the turning frame the pendulum just swings to and fro. For us the plane turns with K = Ω cos λ. ∎

## 5. The time for one full turn

$$
\tau_F=\frac{2\pi}{\Omega\cos\lambda}=\frac{23.93\ \text{h}}{\cos\lambda}=\frac{23.93\ \text{h}}{\sin(\text{latitude})}
$$

| Place | Latitude | λ | Rate | One turn |
| --- | --- | --- | --- | --- |
| North Pole | 90° | 0° | 15.04°/h | 23.9 h |
| Paris | 48.85° | 41.15° | 11.3°/h | 31.8 h |
| Delhi | 28.6° | 61.4° | 7.2°/h | 50 h |
| Kerala | 11° | 79° | 2.9°/h | 125 h |
| Equator | 0° | 90° | 0 | never |

> **SRK's tip:** Neither the length nor the mass is in the formula. A long wire is used only because it swings slowly and for a long time.

## Worked examples

### Example A: Calicut April 2026

Colatitude 45°. Rate Ω cos 45° = 7.292 × 10⁻⁵ × 0.7071 = **5.16 × 10⁻⁵ rad/s**. In 12 h (43200 s): 2.227 rad = **127.6°**. One full turn: 2π/5.156 × 10⁻⁵ = 1.22 × 10⁵ s = **33.9 h**.

### Example B: Exercise 15.11

San Francisco, latitude 37.77°, so λ = 52.23°. Rate = 15.04 × cos 52.23° = **9.2°/h**. (The book prints 11.9°/h. That is 15.04 × cos 37.77°, with the latitude put in for the colatitude.)

### Example C: Exercise 15.8

At t = 0 the bob passes the origin with the velocity v₀ along +x. Then cos(ωt + β) becomes sin ωt, and **x = (v₀/ω) sin ωt cos Kt, y = −(v₀/ω) sin ωt sin Kt**.

> **Summary:** With ζ = x + iy the two equations become one. The solution is a fast swing cos ωt on a line that turns with Ω cos λ. Clockwise in the north, no turning at the equator.
