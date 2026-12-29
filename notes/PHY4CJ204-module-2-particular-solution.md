---
title: "Obtaining the Particular Solution"
date: 2026-12-29
order: 11
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.3. This note explains the ideas in my own words.

There is no single recipe for x_p. But for the forces of this course three simple cases are enough. The idea is always the same: **try a function that looks like the force.**

## 1. A constant force

Hang a mass on the spring. With x measured downwards from the unstretched position,

$$
m\frac{d^2x}{dt^2}+b\frac{dx}{dt}+kx=mg
$$

The force is a constant, so try x_p = constant. Its derivatives are zero, and

$$
x_p=\frac{mg}{k}
$$

This is just the stretch of the spring when the mass hangs at rest. The full motion, for light damping, is

$$
x=A\,e^{-\gamma t}\cos(\omega_1t+\theta)+\frac{mg}{k}
$$

the usual damped motion about the new rest position.

[[sim:hmparts]]

**Physical significance.** The middle graph shows what the force does for ever. The top graph is what is left over from the start. The mass on the bench moves as the sum. When the top graph has died out, only the work of the force remains.

If the mass is let go suddenly with no damping, it falls to 2mg/k, twice the rest stretch, before it turns. A load put on *suddenly* strains a rope up to twice as much as the same load put on gently.

## 2. Trick 1: an exponential force

For F = F₀e^(at) try x_p = Ce^(at). Every derivative brings down a factor a:

$$
(ma^2+ba+k)\,C=F_0\qquad\Rightarrow\qquad x_p=\frac{F_0\,e^{at}}{ma^2+ba+k}
$$

It fails if ma² + ba + k = 0, that is, if e^(at) is itself a free motion. Then try Cte^(at).

## 3. Trick 2: a sine or cosine force

Sine and cosine are parts of a complex exponential: cos ωt is the real part of e^(iωt), sin ωt the imaginary part. So:

1. Replace F₀ cos ωt by F₀e^(iωt).
2. Use Trick 1 with a = iω. This gives a complex x_p.
3. Take the **real part** for a cosine force, or the **imaginary part** for a sine force.

This is allowed because the equation is linear and m, b, k are real. The real part of x then depends only on the real part of F.

$$
x_p=\operatorname{Re}\left[\frac{F_0\,e^{i\omega t}}{k-m\omega^2+ib\omega}\right]
$$

> **SRK's tip:** With damping, trying x_p = C cos ωt alone does not work, because the term bx′ makes a sine. If you do not like complex numbers, try C cos ωt + D sin ωt and compare the coefficients. You get the same answer with more writing.

## 4. More than one force

If F = F₁ + F₂, find x_p for each and add them. This is superposition again. It is the reason why sines are so important. Any periodic force can be written as a sum of sines (Fourier series, Module 3), and we can solve for each one.

## 5. Worked examples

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

## 6. Summary

> **Summary:** Try an x_p that looks like the force. Constant force: x_p = F/k. Force e^(at): x_p = F₀e^(at)/(ma² + ba + k). Sine or cosine: use e^(iωt) and take the imaginary or real part. If the trial is already a free motion, multiply it by t.
