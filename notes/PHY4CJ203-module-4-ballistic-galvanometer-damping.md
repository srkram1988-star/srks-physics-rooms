---
title: "Ballistic Galvanometer: Damping Correction and Uses"
order: 13
unit: 22
---

Syllabus: Module 4, Unit 22. Prescribed book: R. Murugeshan, *Electricity and Magnetism* (10th edn.), chapter 10, sections 10.10 and 10.11. This note explains the ideas in my own words.

## 1. Why a correction is needed

The formula q = (T/2π)(c/NAB)θ needs the throw that the coil would have **without damping**. The real first throw θ₁ is smaller, because energy is lost in two ways:

- **Air damping:** friction between the coil and the air.
- **Electromagnetic damping:** the moving coil cuts the field lines. If the circuit is closed, an induced current flows, and by Lenz's law it opposes the motion.

## 2. The logarithmic decrement

Let θ₁, θ₂, θ₃, … be the successive throws on the **two sides** of zero, one after the other. Experiment shows that each is the same fraction of the one before:

$$
\frac{\theta_1}{\theta_2}=\frac{\theta_2}{\theta_3}=\frac{\theta_3}{\theta_4}=\dots=d
$$

The constant d is the **decrement**, and its natural logarithm is the **logarithmic decrement**:

$$
\boxed{\lambda=\ln d=\ln\frac{\theta_1}{\theta_2}}\quad\Rightarrow\quad d=e^{\lambda}
$$

### Where it comes from

With a damping torque b dθ/dt the equation of motion of the coil is

$$
J\frac{d^2\theta}{dt^2}+b\frac{d\theta}{dt}+c\,\theta=0
$$

For small damping its solution, starting from zero with a kick, is

$$
\theta=\theta_0\,e^{-\gamma t}\sin\omega_1t,\qquad\gamma=\frac{b}{2J}
$$

Two successive throws on opposite sides are half a period T/2 apart. So their ratio is

$$
\frac{\theta_1}{\theta_2}=e^{\gamma T/2}\quad\Rightarrow\quad\lambda=\frac{\gamma T}{2}
$$

which is a constant.

## 3. The corrected throw

The coil takes half a period T/2 from one throw to the next, and in this time the swing falls by the factor e^λ. From zero to the **first** throw it takes only a **quarter** of a period, T/4. So in this time the swing falls by the factor e^(λ/2):

$$
\frac{\theta_0}{\theta_1}=e^{\lambda/2}
$$

Expand, for small λ:

$$
\theta_0=\theta_1\,e^{\lambda/2}\approx\theta_1\left(1+\frac{\lambda}{2}\right)
$$

The corrected formula is

$$
\boxed{q=\frac{T}{2\pi}\cdot\frac{c}{NAB}\,\theta_1\left(1+\frac{\lambda}{2}\right)}
$$

[[sim:bgthrow]]

## 4. How to measure λ

One pair of throws is not accurate. Read the 1st and the 11th throws. Between them there are 10 steps:

$$
\frac{\theta_1}{\theta_{11}}=\frac{\theta_1}{\theta_2}\cdot\frac{\theta_2}{\theta_3}\cdots\frac{\theta_{10}}{\theta_{11}}=e^{10\lambda}
$$

$$
\lambda=\frac{1}{10}\ln\frac{\theta_1}{\theta_{11}}=\frac{2.303}{10}\log_{10}\frac{\theta_1}{\theta_{11}}
$$

> **SRK's tip:** The 1st and the **11th** throws are on the **same side** of zero, and there are **10** intervals between them, not 11.

**Mechanics comparison.** A pendulum in air loses the same fraction of its amplitude in every swing. The logarithmic decrement is used in the same way for pendulums and springs in Mechanics II, where it is often defined for a **full** period. Then its value is twice the λ used here.

## 5. Uses of the ballistic galvanometer

### Comparison of two capacitances

Charge C₁ to the voltage V and discharge it through the B.G.: the first throw is θ₁. Repeat with C₂ and the same V: the throw is θ₂. With the same damping the correction cancels:

$$
\frac{C_1}{C_2}=\frac{q_1}{q_2}=\frac{\theta_1}{\theta_2}
$$

### Capacitance in absolute measure

Charge C to a voltage V. Then q = CV:

$$
CV=\frac{T}{2\pi}\cdot\frac{c}{NAB}\,\theta_1\left(1+\frac{\lambda}{2}\right)
$$

Now pass a small steady current I and read the steady deflection φ. This gives c/NAB = I/φ, so

$$
C=\frac{T}{2\pi}\cdot\frac{I}{V}\cdot\frac{\theta_1}{\phi}\left(1+\frac{\lambda}{2}\right)
$$

There is no need to know N, A, B or c.

### Magnetic flux

If the flux through a coil of n turns joined to the B.G. changes by ΔΦ, the charge that flows is q = nΔΦ/R, where R is the total resistance of the circuit. So the throw measures the change of flux.

## 6. Worked examples

### Example A: λ and the correction

The 1st throw is 250 mm and the 11th is 152 mm:

$$
\lambda=\frac{1}{10}\ln\frac{250}{152}=0.0498,\qquad1+\frac{\lambda}{2}=1.025
$$

The corrected first throw is 256.2 mm. Without the correction the charge would be 2.4% too small.

### Example B: a capacitance

T = 8 s. A steady current of 2 μA gives a steady deflection of 100 mm. The capacitor is charged to 2 V, and the first throw is 150 mm with λ = 0.06:

$$
C=\frac{8}{2\pi}\cdot\frac{2\times10^{-6}}{2}\cdot\frac{150}{100}\,(1.03)=1.97\ \mu\text{F}
$$

### Example C: how good is the approximation?

For λ = 0.16, e^(λ/2) = 1.0833 while 1 + λ/2 = 1.08. The difference is only 0.3%. In the panel, raise the damping and watch the difference between the two charges grow.

## 7. Summary

> **Summary:** Successive throws fall in a constant ratio d = e^λ. The first throw is reached after a quarter period, so θ₀ = θ₁e^(λ/2) ≈ θ₁(1 + λ/2), and q = (T/2π)(c/NAB)θ₁(1 + λ/2). λ = (1/10) ln(θ₁/θ₁₁). The B.G. compares capacitances, measures a capacitance absolutely, and measures changes of flux.
