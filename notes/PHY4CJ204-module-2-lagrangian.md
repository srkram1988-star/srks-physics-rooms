---
title: "The Lagrangian and Lagrange’s Equation"
date: 2026-12-30
order: 1
unit: 9
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.1, with sections 4.3, 4.4 and 4.7. This note explains the ideas in my own words.

Section 11.1 of the book begins with one line: *“the Lagrangian for the system is L = T − V”*. It then finds the equation of motion of the spring and of the pendulum from it. This note collects what you need for that step, from sections 4.3 and 4.4 of the same book. You also meet it in Module 1 of this course.

A dot means a derivative with respect to time, as in the book: $\dot x=dx/dt$ and $\ddot x=d^2x/dt^2$.

## 1. The Lagrangian

Let T be the kinetic energy and V the potential energy of a system. The **Lagrangian** is their *difference*:

$$
L=T-V\tag{4.2}
$$

Do not confuse it with the total energy, which is the *sum* E = T + V. The energy of an oscillator stays the same. Its Lagrangian changes all the time.

We describe the system with a **generalized coordinate** q. This is any quantity that fixes the position: the stretch x of a spring, or the angle θ of a pendulum. Choose as few coordinates as possible. The rate $\dot q$ is the **generalized velocity**.

## 2. Lagrange's equation

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot q}\right)-\frac{\partial L}{\partial q}=0\tag{4.8}
$$

There is one such equation for each coordinate. The result is the equation of motion.

**How to take the derivatives.** In ∂L/∂q̇ treat q as a constant. In ∂L/∂q treat q̇ as a constant. Only in the last step, d/dt, do both change with time.

**What the two parts mean.** ∂L/∂q̇ is the **generalized momentum**. For the spring it is the momentum mẋ. For the pendulum it is the angular momentum ml²θ̇. ∂L/∂q is the **generalized force**: the force −kx, or the torque −mgl sin θ. So the equation says: *the rate of change of momentum is equal to the force.* It is Newton's second law, written with energies.

## 3. The four steps

1. Choose the coordinate q.
2. Write T and V, first in x and y if that is easier, then in q and q̇.
3. Write L = T − V.
4. Find ∂L/∂q̇, then d/dt of it, then ∂L/∂q, and put them into the equation.

## 4. Derivation 1: the mass on a spring

The coordinate is x, measured from the rest position. The surface is horizontal and has no friction.

$$
T=\tfrac12m\dot x^2,\qquad V=\tfrac12kx^2
$$

$$
L=T-V=\tfrac12m\dot x^2-\tfrac12kx^2\tag{4.5}
$$

The three derivatives are

$$
\begin{aligned}
\frac{\partial L}{\partial\dot x}&=m\dot x\\[4pt]
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot x}\right)&=m\ddot x\\[4pt]
\frac{\partial L}{\partial x}&=-kx
\end{aligned}
$$

Put them into Lagrange's equation:

$$
m\ddot x-(-kx)=0\quad\Rightarrow\quad m\ddot x+kx=0
$$

Divide by m:

$$
\ddot x+\frac km\,x=0\tag{11.1}
$$

[[sim:hmlag]]

The lower graph shows the two parts of Lagrange’s equation. One is found from the momentum, the other from the stretch. The two curves lie on each other at every moment.

## 5. Derivation 2: the simple pendulum

Take the point of support as the origin, with y upwards. The bob is at

$$
x=l\sin\theta,\qquad y=-l\cos\theta
$$

Differentiate. The length l is constant:

$$
\dot x=l\dot\theta\cos\theta,\qquad\dot y=l\dot\theta\sin\theta
$$

**Kinetic energy:**

$$
\begin{aligned}
T&=\tfrac12m(\dot x^2+\dot y^2)\\
&=\tfrac12m\left(l^2\dot\theta^2\cos^2\theta+l^2\dot\theta^2\sin^2\theta\right)\\
&=\tfrac12ml^2\dot\theta^2
\end{aligned}
$$

**Potential energy:** V = mgy = −mgl cos θ. So

$$
L=T-V=\tfrac12ml^2\dot\theta^2+mgl\cos\theta\tag{4.4}
$$

**The derivatives:**

$$
\begin{aligned}
\frac{\partial L}{\partial\dot\theta}&=ml^2\dot\theta\\[4pt]
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot\theta}\right)&=ml^2\ddot\theta\\[4pt]
\frac{\partial L}{\partial\theta}&=-mgl\sin\theta
\end{aligned}
$$

**Lagrange's equation:**

$$
ml^2\ddot\theta+mgl\sin\theta=0\tag{11.2}
$$

For θ below about 20° put sin θ ≈ θ and divide by ml²:

$$
\ddot\theta+\frac gl\,\theta=0\tag{11.3}
$$

[[sim:hmlagp]]

**Physical significance.** We never needed the tension in the string. It does no work, so it is not in T or V. With Newton's law we would have to draw it, resolve it, and then show that it drops out. This is the great advantage of the method. For a simple pendulum the gain is small. For a double pendulum it is enormous.

> **SRK's tip:** Two mistakes cost marks. (1) Writing L = T + V. (2) Forgetting the *second* minus sign: V = −mgl cos θ makes L = T **+** mgl cos θ.

## 6. What about damping and outside forces?

L = T − V needs a potential energy. A spring and gravity have one. Friction has none. So for the damped oscillator the book goes back to Newton's second law and adds −bẋ to the force.

If you want to stay with Lagrange, put the force that has no potential energy on the right side (section 4.7):

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot x}\right)-\frac{\partial L}{\partial x}=Q^{nc}\tag{4.12}
$$

With $Q^{nc}=-b\dot x+F_e$ this gives

$$
m\ddot x+b\dot x+kx=F_e\tag{11.7}
$$

the equation of the forced, damped oscillator. It is the same as from Newton's law.

## 7. Worked examples

### Example A: a mass that hangs on a spring

Let x be the stretch, measured downwards from the unstretched position. V = ½kx² − mgx. L = ½mẋ² − ½kx² + mgx. Then ∂L/∂x = −kx + mg, and

$$
m\ddot x+kx=mg
$$

This is Eq. 11.18 of the book without damping. The mass oscillates about x = mg/k.

### Example B: a damped oscillator with a Lagrangian (CSIR-NET December 2014)

L = e^(γt)[½mẋ² − V(x)]. Here time appears in L itself. ∂L/∂ẋ = e^(γt)mẋ. Its time derivative has two parts, e^(γt)(mẍ + γmẋ). ∂L/∂x = −e^(γt)V′. After dividing by e^(γt):

$$
m\ddot x+\gamma m\dot x+\frac{dV}{dx}=0
$$

This is a damped motion with b = γm. (Here γ is the symbol of the question. It is not b/2m.)

### Example C: a swinging rod

A uniform rod of mass m and length l swings about its end. T = ½(ml²/3)θ̇², and V = −mg(l/2) cos θ. Lagrange gives (ml²/3)θ̈ + mg(l/2) sin θ = 0. For small angles ω = **√(3g/2l)**. The method is the same; only T and V have changed.

## 8. Summary

> **Summary:** L = T − V. The equation of motion is d/dt(∂L/∂q̇) − ∂L/∂q = 0. Spring: L = ½mẋ² − ½kx² gives ẍ + (k/m)x = 0. Pendulum: L = ½ml²θ̇² + mgl cos θ gives ml²θ̈ + mgl sin θ = 0, and for small angles θ̈ + (g/l)θ = 0. Forces without a potential energy go on the right side.
