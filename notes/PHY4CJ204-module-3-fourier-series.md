---
title: "Fourier Series"
order: 4
unit: 17
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.2.1. This note explains the ideas in my own words.

## 1. Fourier's theorem

Any periodic function can be written as a sum of sines and cosines. For a function f(x) on the interval −π < x < π:

$$
f(x)=\frac{a_0}2+\sum_{n=1}^\infty a_n\cos nx+\sum_{n=1}^\infty b_n\sin nx\tag{13.3}
$$

**The conditions (Dirichlet's conditions).** The series converges to f(x) if, within one period, f

1. is single-valued and finite,
2. has only a finite number of finite jumps,
3. has only a finite number of maxima and minima.

At a jump the series gives the value halfway between the two sides.

**Why do we need it?** The solution of the wave equation is a sum of sines and cosines with unknown constants. The start of a plucked string is some *shape*. To match the two, write the shape as a Fourier series. Then read off the constants.

## 2. The orthogonality integrals

For whole numbers m and n (not zero):

$$
\begin{aligned}
\int_{-\pi}^{\pi}\sin nx\cos mx\,dx&=0\quad\text{always}\\
\int_{-\pi}^{\pi}\sin nx\sin mx\,dx&=\pi\ (n=m),\quad0\ (n\neq m)\\
\int_{-\pi}^{\pi}\cos nx\cos mx\,dx&=\pi\ (n=m),\quad0\ (n\neq m)
\end{aligned}
$$

They work like the dot product of perpendicular unit vectors: each integral picks out one term.

## 3. Derivation of the coefficients

**Step 1. a₀.** Integrate Eq. 13.3 from −π to π. Every sine and cosine gives zero over its full periods:

$$
\int_{-\pi}^\pi f(x)dx=\frac{a_0}2\cdot2\pi\quad\Rightarrow\quad a_0=\frac1\pi\int_{-\pi}^{\pi}f(x)\,dx
$$

So a₀/2 is the **average** of f(x).

**Step 2. a_m.** Multiply by cos mx and integrate. Only the term n = m of the cosines is left, and it gives a_m π:

$$
a_m=\frac1\pi\int_{-\pi}^\pi f(x)\cos mx\,dx
$$

**Step 3. b_m.** Multiply by sin mx and integrate:

$$
b_m=\frac1\pi\int_{-\pi}^\pi f(x)\sin mx\,dx
$$

## 4. Any interval

For a function on −l < x < l replace x by πx/l:

$$
a_m=\frac1l\int_{-l}^{l}f(x)\cos\frac{m\pi x}{l}dx,\qquad b_m=\frac1l\int_{-l}^{l}f(x)\sin\frac{m\pi x}{l}dx
$$

## 5. The square wave

f = −π/2 for −π < x < 0 and f = +π/2 for 0 < x < π. It repeats after 2π.

**Step 1.** f is odd, so all a_n = 0.

**Step 2.** f sin nx is even, so the integral is twice the integral from 0 to π:

$$
b_n=\frac2\pi\int_0^\pi\frac\pi2\sin nx\,dx=\left[-\frac{\cos nx}{n}\right]_0^\pi=\frac{1-\cos n\pi}{n}
$$

**Step 3.** It is 2/n for odd n and 0 for even n:

$$
f(x)=2\sin x+\frac23\sin3x+\frac25\sin5x+\dots
$$

[[sim:fourier]]

Add more terms and the sum gets closer to the square. Right at the jump it always shoots over by about 9 % of the jump (the Gibbs phenomenon).

> **SRK's tip:** Look at the average first. If f has as much area above as below the axis, a₀ = 0 and you save one integral.

## Worked examples

### Example A: f(x) = x on −π < x < π

Odd, so a_n = 0. b_n = (2/π)∫₀^π x sin nx dx = (2/π)(−π cos nπ/n) = **2(−1)^(n+1)/n**. x = 2(sin x − ½ sin 2x + ⅓ sin 3x − …).

### Example B: a series for π

Put x = π/2 in the square wave: π/2 = 2(1 − 1/3 + 1/5 − 1/7 + …). So **π/4 = 1 − 1/3 + 1/5 − 1/7 + …**

### Example C: IIT-JAM 2017

f(x) = 0 for −π < x < 0 and 1 for 0 < x < π. b_n = (1/π)∫₀^π sin nx dx = (1 − cos nπ)/nπ = 2/nπ for odd n. So b₁/b₃ = **3**.

> **Summary:** f = a₀/2 + Σa_n cos nx + Σb_n sin nx. Multiply by the sine or cosine you want and integrate: a_m = (1/π)∫f cos mx dx, b_m = (1/π)∫f sin mx dx. The square wave has only odd sines, falling as 1/n.
