---
title: "Obtaining the Particular Solution"
date: 2026-12-30
order: 12
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.3. This note explains the ideas in my own words.

There is no single recipe for x_p. But for the forces of this course three simple cases are enough. The idea is always the same: **try a function that looks like the force.**

## 1. A constant force

Hang a mass on the spring. With x measured downwards from the unstretched position,

$$
m\ddot x+b\dot x+kx=mg\tag{11.18}
$$

**Step 1.** Without mg this is the damped oscillator. If it is underdamped, Eq. 11.15 gives x_g = Ae^(−γt) cos(ω₁t + θ).

**Step 2.** Try x_p = constant. Then ẋ_p = 0 and ẍ_p = 0, and only kx_p = mg is left:

$$
x_p=\frac{mg}k
$$

**Step 3.** Add them (Rule 3):

$$
x(t)=Ae^{-\gamma t}\cos(\omega_1t+\theta)+\frac{mg}k
$$

This is the usual damped motion about a new, lower rest position. The weight has only stretched the spring.

[[sim:hmparts]]

**Physical significance.** The middle graph shows what the force does for ever. The top graph is what is left over from the start. The mass on the bench moves as the sum. When the top graph has died out, only the work of the force remains.

If the mass is let go suddenly with no damping, it falls to 2mg/k, twice the rest stretch, before it turns. A load put on *suddenly* strains a rope up to twice as much as the same load put on gently.

## 2. The method that always works: integrate twice

Guessing is not always possible. This method always works for a second-order equation. Write it with D = d/dt:

$$
(a_2D^2+a_1D+a_0)\,x=f(t)\tag{11.20}
$$

If p₁ and p₂ are the roots of the auxiliary equation, the bracket can be written as a product. (The book calls the roots b₁ and b₂. I write p₁ and p₂, so that you do not mix them with the damping constant b.) After division by a₂:

$$
(D-p_1)(D-p_2)\,x=f(t)\tag{11.21}
$$

**Step 1.** Call u = (D − p₂)x. Then (D − p₁)u = f(t). This is an equation of *first* order for u.

**Step 2.** Multiply by the **integrating factor** e^(−p₁t). The left side becomes one derivative:

$$
\frac d{dt}\left(u\,e^{-p_1t}\right)=f(t)\,e^{-p_1t}
$$

Integrate, and u is known.

**Step 3.** Now solve (D − p₂)x = u(t) in the same way, with the factor e^(−p₂t).

The two integrations bring two constants. So this method gives x_g and x_p at the same time.

## 3. The method at work (Worked Example 11.4)

Solve (D² − 4)x = 2 − 8t, with x = 0 and ẋ = 5 at t = 0.

**Step 1.** Factorise: (D − 2)(D + 2)x = 2 − 8t. Put u = (D + 2)x. Then

$$
\frac{du}{dt}-2u=2-8t
$$

**Step 2.** Multiply by e^(−2t):

$$
\frac d{dt}\left(ue^{-2t}\right)=2e^{-2t}-8te^{-2t}
$$

Integrate. By parts, ∫8te^(−2t) dt = −4te^(−2t) − 2e^(−2t). So

$$
\begin{aligned}
ue^{-2t}&=-e^{-2t}+4te^{-2t}+2e^{-2t}+C_1\\
u&=C_1e^{2t}+4t+1
\end{aligned}
$$

**Step 3.** Since u = ẋ + 2x, multiply by e^(+2t):

$$
\frac d{dt}\left(xe^{2t}\right)=C_1e^{4t}+4te^{2t}+e^{2t}
$$

Integrate, and use ∫4te^(2t) dt = 2te^(2t) − e^(2t):

$$
xe^{2t}=\tfrac14C_1e^{4t}+2te^{2t}-e^{2t}+\tfrac12e^{2t}+C_2
$$

$$
x=\tfrac14C_1e^{2t}+C_2e^{-2t}+2t-\tfrac12
$$

The first two terms are x_g. The rest, 2t − ½, is x_p.

**Step 4.** The start. x(0) = 0 gives ¼C₁ + C₂ = ½. ẋ(0) = 5 gives ½C₁ − 2C₂ + 2 = 5. So C₁ = 4 and C₂ = −½:

$$
x(t)=e^{2t}-\tfrac12e^{-2t}+2t-\tfrac12
$$

**Check:** ẍ − 4x = −4(2t − ½) = 2 − 8t. ✓

The method is safe but long. The book therefore gives two “tricks” that find x_p quickly.

## 4. Trick 1: an exponential force

For a force of the form Ke^(at) write

$$
(D-p_1)(D-p_2)\,x=Ke^{at}\tag{11.22}
$$

The particular solution is

$$
x_p=\begin{cases}Ce^{at}&a\ne p_1,\ a\ne p_2\\[3pt]Cte^{at}&a=p_1\text{ or }a=p_2,\ p_1\ne p_2\\[3pt]Ct^2e^{at}&a=p_1=p_2\end{cases}\tag{11.23}
$$

C is found by putting x_p back into the equation.

**Derivation of the first line.** D acting on e^(at) gives ae^(at). So (D − p₁)(D − p₂)Ce^(at) = (a − p₁)(a − p₂)Ce^(at), and

$$
C=\frac K{(a-p_1)(a-p_2)}
$$

**Why the first line can fail.** If a = p₁, the denominator is zero. Then e^(at) is itself a free motion, so the left side gives 0 and never Ke^(at). Now try Cte^(at). Since (D − p₁)te^(p₁t) = e^(p₁t), we get C = K/(p₁ − p₂).

For the oscillator, mẍ + bẋ + kx = F₀e^(at), the first line gives

$$
x_p=\frac{F_0\,e^{at}}{ma^2+ba+k}
$$

**A polynomial times an exponential.** If the right side is e^(at)P_n(t), with a polynomial of degree n, try e^(at)(A + Bt + Ct² + …) up to t^(n). Compare the coefficients of each power of t. With a = 0 this gives the 2t − ½ of the last section in two lines: put x_p = A + Bt into ẍ − 4x = 2 − 8t. Then −4B = −8 and −4A = 2.

## 5. Trick 2: a sine or cosine force

This trick is built on the first one. By Euler's formula

$$
Ke^{i\alpha t}=K\cos\alpha t+iK\sin\alpha t
$$

So K cos αt is the **real part** of Ke^(iαt), and K sin αt is the **imaginary part**.

1. Replace the force by Ke^(iαt), and x by a complex function ξ(t) (Eq. 11.24 of the book):

$$
(D-p_1)(D-p_2)\,\xi=Ke^{i\alpha t}
$$

2. Use Trick 1 with a = iα. This gives ξ_p.
3. Take x_p = Re(ξ_p) for a cosine, or x_p = Im(ξ_p) for a sine.

**Why this is allowed.** Write ξ = x₁ + ix₂. The equation is linear and its coefficients are real, so real and imaginary parts do not mix:

$$
\begin{aligned}
m\ddot x_1+b\dot x_1+kx_1&=F_0\cos\alpha t\\
m\ddot x_2+b\dot x_2+kx_2&=F_0\sin\alpha t
\end{aligned}
$$

We solve two real problems with one complex equation, and keep the one we want.

> **SRK's tip:** With damping, trying x_p = C cos αt alone does not work, because the term bẋ makes a sine. If you do not like complex numbers, try C cos αt + D sin αt and compare the coefficients. You get the same answer with more writing.

## 6. More than one force

If F = F₁ + F₂, find x_p for each and add them. This is superposition again. It is the reason why sines are so important. Any periodic force can be written as a sum of sines (Fourier series, Module 3), and we can solve for each one.

## 7. Worked examples

### Example A: exponential

x″ + 3x′ + 2x = 12e^t. a = 1: 1 + 3 + 2 = 6. So x_p = **2e^t**.

### Example B: cosine

x″ + 2x′ + 5x = 10 cos t. Here k − mω² = 4 and bω = 2.

$$
\frac{10}{4+2i}=\frac{10(4-2i)}{20}=2-i
$$

Re[(2 − i)(cos t + i sin t)] = **2 cos t + sin t**. Check the size: 10/√20 = 2.24 = √(2² + 1²).

### Example C: the trick fails

x″ − x = 4e^t. Here a = 1 is a root of p² − 1 = 0. Try Cte^t: x″ = C(2 + t)e^t, so 2C = 4 and x_p = **2te^t**.

## 8. Summary

> **Summary:** Try an x_p that looks like the force. Constant force: x_p = F/k. Force e^(at): x_p = F₀e^(at)/(ma² + ba + k). Sine or cosine: use e^(iωt) and take the imaginary or real part. If the trial is already a free motion, multiply it by t.
