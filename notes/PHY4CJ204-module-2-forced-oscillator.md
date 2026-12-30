---
title: "The Forced Harmonic Oscillator"
date: 2026-12-30
order: 11
unit: 12
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, sections 11.4.1 and 11.4.2. This note explains the ideas in my own words.

## 1. Pushing a swing

A child on a swing stops after some time. If you want the swing to go on, you must push. A **forced** (or driven) oscillator has an outside force F(t) that depends on time:

$$
m\frac{d^2x}{dt^2}+b\frac{dx}{dt}+kx=F(t)
$$

A clock is another example. The falling weight or the wound spring gives the pendulum a small push in every swing, just enough to replace the energy lost by friction.

[[sim:hmswing]]

Try this in the panel. A push of 10 N is small compared with the weight of the child, 245 N. If it comes in step with the swing, it builds up a large motion. The same push in another rhythm does almost nothing. **The timing matters more than the strength.** This is resonance, the main idea of this unit.

**Physical significance.** The power given by a force is F times v. If F points along v all the time, every push adds energy. If the rhythm is wrong, F is sometimes along v and sometimes against it. Then the energy given in one swing is taken back in another.

## 2. The equation of motion

Three forces act along x: the spring −kx, the resistance −bẋ, and the driving force F(t). Newton's second law gives mẍ = −kx − bẋ + F(t), or

$$
m\ddot x+b\dot x+kx=F(t)\tag{11.17}
$$

**From the Lagrangian.** L = ½mẋ² − ½kx² knows only the spring. The other two forces stand on the right side of Lagrange's equation:

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot x}\right)-\frac{\partial L}{\partial x}=-b\dot x+F(t)
$$

The left side is mẍ + kx, so this is Eq. 11.17 again.

## 3. Two frequencies

Keep these apart:

- **ω₀ = √(k/m)**, the natural frequency. It belongs to the oscillator.
- **ω_d**, the driving frequency. It belongs to whoever pushes.

> **SRK's tip:** Most mistakes in this unit come from mixing ω₀ and ω_d. In the steady state the oscillator moves with the frequency of the **force**, ω_d, and not with its own.

## 4. Inhomogeneous equations: Rule 3

Write D for d/dt and D² for d²/dt². A linear homogeneous equation of order n then has the form

$$
a_nD^nx+a_{n-1}D^{n-1}x+\cdots+a_1Dx+a_0x=0
$$

If there is a function f(t) on the right instead of zero, the equation is **inhomogeneous**. Eq. 11.17 is of this kind. The old trial e^(pt) alone is not enough.

**Rule 3.** The solution of an inhomogeneous equation is the sum of the general solution of the homogeneous equation and a particular solution of the inhomogeneous equation:

$$
\displaystyle x(t)=x_g(t)+x_p(t)
$$

- **x_g, the complementary function:** the general solution *without* the force. It has two free constants.
- **x_p, a particular solution:** any one function that satisfies the full equation.

**Proof (Exercise 11.18).** By definition

$$
\begin{aligned}
m\ddot x_g+b\dot x_g+kx_g&=0\\
m\ddot x_p+b\dot x_p+kx_p&=F(t)
\end{aligned}
$$

Add the two lines:

$$
m(\ddot x_g+\ddot x_p)+b(\dot x_g+\dot x_p)+k(x_g+x_p)=F(t)
$$

So x_g + x_p satisfies the full equation. It also has two free constants, as many as the order of the equation. So it is the general solution. ∎

## 5. What the two parts mean

x_g is the free motion, which we already know from Unit 11. With damping it always dies out. It is called the **transient**. x_p is kept up by the force and stays as long as the force acts. It is the **steady state**.

Late on, the oscillator has forgotten how it was started. The start conditions are only in x_g, and x_g is gone.

## 6. The steps, in this order

1. Solve the equation with F = 0. This gives x_g with C₁ and C₂.
2. Find one x_p (next note).
3. Add them.
4. **Only now** use x(0) and v(0) to find C₁ and C₂.

> **SRK's tip:** Do not fix C₁ and C₂ in step 1. The start conditions belong to the whole x = x_g + x_p, not to x_g alone.

## 7. Worked example

x″ + 4x = 8 with x(0) = 0 and v(0) = 0.

x_g = C₁ cos 2t + C₂ sin 2t. For x_p try a constant: 4x_p = 8, x_p = 2. Then x = C₁ cos 2t + C₂ sin 2t + 2. x(0) = 0 gives C₁ = −2, and v(0) = 0 gives C₂ = 0:

$$
x=2(1-\cos2t)
$$

It oscillates between 0 and 4, about the new rest position 2. Fixing C₁ in step 1 would have given the wrong answer x = 2.

## 8. Summary

> **Summary:** mx″ + bx′ + kx = F(t). The solution is x = x_g + x_p: the free motion (transient) and a particular solution (steady state). The constants are fixed last. A small force in step with the oscillator can build up a large motion.
