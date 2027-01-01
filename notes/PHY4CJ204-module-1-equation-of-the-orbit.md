---
title: "The Equation of the Orbit"
order: 10
unit: 6
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.7. This note explains the ideas in my own words.

## 1. What we want

Not the position at a given time, but the path: r = r(θ).

## 2. Brute force method

**Step 1.** Chain rule with θ̇ = l/mr²:

$$
\frac{dr}{dt}=\frac{dr}{d\theta}\dot\theta=\frac{l}{mr^2}\frac{dr}{d\theta}\tag{10.14}
$$

**Step 2.** Put this into Eq. 10.13 and solve for dr/dθ:

$$
\frac{dr}{d\theta}=\left[\frac{2mE}{l^2}r^4+\frac{2GMm^2}{l^2}r^3-r^2\right]^{1/2}=\left[\alpha r^2+\beta r^3+\gamma r^4\right]^{1/2}
$$

**Step 3.** Separate and integrate:

$$
\int d\theta=\int\frac{dr}{r\,(\alpha+\beta r+\gamma r^2)^{1/2}}\tag{10.15}
$$

Here α = −1, β = 2GMm²/l² and γ = 2mE/l². The integral is in the tables. Then the result must be turned round.

## 3. Sophisticated technique

**Step 1.** Start from the radial equation (10.8):

$$
\ddot r-\frac{l^2}{m^2r^3}=-\frac{GM}{r^2}
$$

**Step 2.** New variable u = 1/r. Then dr = −(1/u²)du, and

$$
\frac{dr}{dt}=-\frac1{u^2}\frac{du}{d\theta}\dot\theta=-r^2\dot\theta\frac{du}{d\theta}=-\frac lm\frac{du}{d\theta}
$$

since r²θ̇ = l/m.

**Step 3.** Differentiate by time once more:

$$
\ddot r=-\frac lm\frac{d^2u}{d\theta^2}\dot\theta=-\frac lm\frac{d^2u}{d\theta^2}\cdot\frac{l}{mr^2}=-\frac{l^2u^2}{m^2}\frac{d^2u}{d\theta^2}
$$

**Step 4.** Put it into the radial equation, with 1/r³ = u³ and 1/r² = u²:

$$
-\frac{l^2u^2}{m^2}\frac{d^2u}{d\theta^2}-\frac{l^2u^3}{m^2}=-GMu^2
$$

Divide by −l²u²/m²:

$$
\boxed{\ \frac{d^2u}{d\theta^2}+u=\frac{GMm^2}{l^2}\ }\tag{10.16}
$$

**Step 5.** The right side is a constant. Take w = u − GMm²/l². Then d²w/dθ² = d²u/dθ² and

$$
\frac{d^2w}{d\theta^2}+w=0
$$

This is the equation of simple harmonic motion, with θ in the place of t and the frequency 1. Its solution is w = A cos(θ − θ₀).

**Step 6.** Go back to r = 1/u and divide top and bottom by GMm²/l²:

$$
r=\frac{l^2/GMm^2}{1+\dfrac{Al^2}{GMm^2}\cos(\theta-\theta_0)}\tag{10.17}
$$

This is the equation of every possible orbit: circle, ellipse, parabola and hyperbola.

[[sim:conic]]

> **SRK's tip:** The frequency of w in θ is exactly 1. So r comes back after θ = 2π: the orbit closes. For other forces the frequency is usually not 1, and the orbit is a rosette that does not close.

## 4. Any central force

For the force f(r) the same steps give

$$
\frac{d^2u}{d\theta^2}+u=-\frac{m}{l^2u^2}f\!\left(\frac1u\right)
$$

Use it backwards: from a known orbit find the force. (Hamill's Eq. 10.28 is this equation, with f standing for the size of an *attractive* force and so with a plus sign.)

## Worked examples

### Example A: Worked Example 10.5, an ellipse needs 1/r²

u = (1 + e cos θ)/p. d²u/dθ² = −(e cos θ)/p. The sum is 1/p, so f = −(l²u²/m)(1/p) = **−(l²/mp)·1/r²**.

### Example B: Problem 10.20, a spiral

r = Ae^(bθ), so u = (1/A)e^(−bθ) and d²u/dθ² = b²u. f = −(l²u²/m)(b² + 1)u = −(l²(1 + b²)/m)·**1/r³**.

### Example C: Problem 10.19, a circle through the centre

r = A cos θ, u = 1/(A cos θ). d²u/dθ² + u = 2/(A cos³θ) = 2A²u³. So f = −(2A²l²/m)·**1/r⁵**.

> **Summary:** With u = 1/r the radial equation becomes u″ + u = GMm²/l². Its solution is u = GMm²/l² + A cos(θ − θ₀), a conic section.
