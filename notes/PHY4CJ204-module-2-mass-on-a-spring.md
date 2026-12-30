---
title: "The Mass on a Spring"
date: 2026-12-30
order: 2
unit: 9
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.1. This note explains the ideas in my own words.

## 1. What is an oscillator?

Pull a swing to one side and let it go. It comes back, passes the lowest point, goes up on the other side, and comes back again. Anything that does this is an **oscillator**. Two things are needed:

- a **force that pulls the body back** to its rest position (a restoring force), and
- the **inertia** of the body, which carries it through the rest position to the other side.

The simplest oscillator is a mass on a spring. Everything in this module grows out of it.

## 2. Derivation of the equation of motion (as in the book)

A block of mass m slides on a frictionless horizontal surface. It is tied to a spring of constant k. Let x be its distance from the rest position.

**With the Lagrangian.** The energies are T = ½mẋ² and V = ½kx². So

$$
L=T-V=\tfrac12m\dot x^2-\tfrac12kx^2
$$

Lagrange's equation is

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot x}-\frac{\partial L}{\partial x}=0
$$

Here ∂L/∂ẋ = mẋ, its time derivative is mẍ, and ∂L/∂x = −kx. Therefore mẍ + kx = 0, or

$$
\ddot x+\frac km\,x=0\tag{11.1}
$$

**With Newton's law.** The force is F = −kx, and F = mẍ gives the same equation at once. The next section looks at this force.

## 3. The force and the equation of motion

A block of mass m can slide without friction. It is tied to a spring of constant k. Let x be the stretch of the spring. **Hooke's law** gives the force:

$$
F=-k\,x
$$

The minus sign carries the physics: the force is always directed towards x = 0. Newton's second law is then

$$
m\frac{d^2x}{dt^2}=-k\,x\qquad\text{or}\qquad \frac{d^2x}{dt^2}+\omega_0^2\,x=0,\qquad \omega_0=\sqrt{\frac{k}{m}}
$$

A motion that obeys this equation is called **simple harmonic motion (SHM)**. In words: *the acceleration is proportional to the displacement and directed towards the rest position.*

The solution, found in the next unit, is a sine or a cosine of ω₀t. One full oscillation takes the time in which ω₀t grows by 2π:

$$
P=\frac{2\pi}{\omega_0}=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac1P=\frac{\omega_0}{2\pi}
$$

[[sim:hmspring]]

**Physical significance.** ω₀ is a contest between two properties. The spring constant k says how strongly the body is pulled back, so a stiff spring gives a fast oscillation. The mass m says how hard it is to change the motion, so a heavy body oscillates slowly. **The amplitude is not in the formula.** A larger pull means a longer way, but also a larger force, and the two effects cancel exactly.

> **SRK's tip:** To test whether a motion is SHM, find the force (or torque) for a displacement x. If it is −(constant) × x, it is SHM, and ω₀² = constant/mass. You never need to solve the equation again.

## 4. Checking the solution

The book gives the solution

$$
x(t)=A\cos(\omega t+\beta),\qquad\omega=\sqrt{\frac km}\tag{11.4}
$$

Let us prove it by substitution (Exercise 11.1). Differentiate twice:

$$
\begin{aligned}
\dot x&=-A\omega\sin(\omega t+\beta)\\
\ddot x&=-A\omega^2\cos(\omega t+\beta)=-\omega^2x
\end{aligned}
$$

Put this into Eq. 11.1: −ω²x + (k/m)x = 0. This is true at every moment if ω² = k/m. ∎

**The period.** The cosine repeats when its angle has grown by 2π. So ω(t + P) + β = ωt + β + 2π, which gives ωP = 2π and

$$
P=\frac{2\pi}{\omega}=2\pi\sqrt{\frac mk}
$$

A is the **amplitude**. β is the **phase constant**. At t = 0 the position is x(0) = A cos β, so β is fixed by the start.

## 5. The three equations of this module

Section 11.1 also adds the other forces that we shall meet.

**A retarding force** in proportion to the velocity: F = −kx − bẋ. Newton's law mẍ = −kx − bẋ gives

$$
m\ddot x+b\dot x+kx=0\tag{11.6}
$$

This is the **damped** oscillator (Unit 11).

**An external force** F_e as well:

$$
m\ddot x+b\dot x+kx=F_e\tag{11.7}
$$

This is the **forced, damped** oscillator (Unit 12). All of them are linear, ordinary differential equations of second order with constant coefficients.

## 6. A mass that hangs

Hang the mass on the spring. Gravity stretches it by s, where ks = mg. Measure x from this new rest position. The force is then −k(s + x) + mg = −kx, the same as before. **Gravity moves the rest position. It does not change the period.**

Since k/m = g/s, the period can be found from the stretch alone: P = 2π√(s/g).

## 7. Two springs

**Side by side** (or one on each side of the block). Both springs have the same x. The forces add: F = −k₁x − k₂x = −(k₁ + k₂)x. So

$$
\displaystyle k=k_1+k_2
$$

**End to end.** Both springs carry the same force F. The stretches are x₁ = F/k₁ and x₂ = F/k₂, and x = x₁ + x₂. So

$$
\frac Fk=\frac F{k_1}+\frac F{k_2}\quad\Rightarrow\quad\frac1k=\frac1{k_1}+\frac1{k_2}
$$

If a spring is cut into two equal halves, each half has the constant 2k.

## 8. Why we meet this equation everywhere

Look at any potential energy curve V(x) near its lowest point x₀. Expand it in a Taylor series, with u = x − x₀:

$$
V(x)=V(x_0)+V'(x_0)\,u+\tfrac12V''(x_0)\,u^2+\cdots
$$

- V(x₀) is a constant. It gives no force.
- V′(x₀) = 0, because x₀ is a minimum.
- For small u the terms with u³ and higher are too small to matter.

What is left is ½V″(x₀)u². This is the energy of a spring with k = V″(x₀). So

$$
\omega_0=\sqrt{\frac{V''(x_0)}{m}}
$$

**Every** body near a stable rest position is a mass on a spring, if the motion is small. This holds for a boat, a bridge, or an atom in a molecule.

## 9. Worked examples

### Example A: Calicut April 2026

A mass of 5 kg is on a spring of stiffness 2000 N/m. It is displaced by 20 mm and released from rest.

- ω₀ = √(2000/5) = **20 rad/s**, and f = 20/2π = **3.18 Hz**.
- Largest speed ω₀A = 20 × 0.020 = **0.40 m/s**.
- Energy ½kA² = ½ × 2000 × (0.020)² = **0.40 J**.

### Example B: a stretch gives the period

A load stretches a spring by 5.0 cm. Then P = 2π√(0.050/9.8) = **0.45 s**. We needed neither the mass nor k.

### Example C: a vibrating molecule

In the HCl molecule the hydrogen atom (m = 1.63 × 10⁻²⁷ kg, reduced mass) vibrates with f = 8.66 × 10¹³ Hz. The bond has k = 4π²f²m = **480 N/m**. A chemical bond is about as stiff as an ordinary laboratory spring.

## 10. Summary

> **Summary:** A restoring force F = −kx gives simple harmonic motion with ω₀ = √(k/m) and P = 2π√(m/k). The period does not depend on the amplitude. Gravity only shifts the rest position. Near any minimum of V the motion is SHM with k = V″(x₀).
