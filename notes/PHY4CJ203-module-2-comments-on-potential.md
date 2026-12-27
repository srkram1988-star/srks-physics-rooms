---
title: "Comments on Potential"
date: 2026-12-27
order: 9
unit: 7
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.3.2 (Example 2.7, Problems 2.21 – 2.24). This note explains the ideas in my own words.

## 1. The name

"Potential" is an unfortunate name, because it sounds like **potential energy**. They are related (section 2.4) but they are **different things**: V is energy **per unit charge**. A surface on which V is constant is called an **equipotential**.

## 2. How can one scalar hold three components?

E has three components; V is a single function. How can V carry all the information in E? Because the components of E are **not independent**: ∇ × E = 0 ties them together,

$$
\frac{\partial E_x}{\partial y}=\frac{\partial E_y}{\partial x},\qquad \frac{\partial E_z}{\partial y}=\frac{\partial E_y}{\partial z},\qquad \frac{\partial E_x}{\partial z}=\frac{\partial E_z}{\partial x}
$$

The potential uses this to turn a vector problem into a scalar one.

## 3. The reference point

The choice of O is arbitrary. Moving it from O to O′ adds a **constant** K to V everywhere:

$$
V^{\prime}(\mathbf{r})=-\int_{\mathcal{O}^{\prime}}^{\mathbf{r}}\mathbf{E}\cdot d\mathbf{l}=-\int_{\mathcal{O}^{\prime}}^{\mathcal{O}}\mathbf{E}\cdot d\mathbf{l}-\int_{\mathcal{O}}^{\mathbf{r}}\mathbf{E}\cdot d\mathbf{l}=K+V(\mathbf{r})
$$

A constant changes neither potential **differences** nor the **gradient**, so every choice of O gives the same field E. The value of V at one point has no physical meaning; only differences do.

**Mechanics comparison.** This is like altitude. The height of a hill station "above sea level" depends on choosing sea level as zero. We could measure from any other place; every height would shift by the same amount, but the **difference** in height between two places, which decides how fast a ball rolls between them, would not change.

The natural reference in electrostatics is **infinity**: V(∞) = 0. This fails only when the charge itself extends to infinity (an infinite plane or line). Then V comes out infinite, and we choose some other reference point, for example on the plane or at a fixed distance from the line.

> **SRK's tip:** Choosing a reference point is the same as choosing where V = 0. For an infinite wire or plane, never put it at infinity.

[[sim:vref]]

## 4. Superposition and units

Since E = E₁ + E₂ + …, integrating from the common reference point gives

$$
V=V_1+V_2+\cdots
$$

an **ordinary sum** of numbers, not a vector sum. This is the main practical advantage of V.

**Units.** V is force per charge times distance: N m/C = J/C, which is called the **volt** (V). So E can also be measured in V/m.

## 5. Example: a spherical shell (Griffiths Example 2.7)

A shell of radius R carries total charge q spread uniformly. Find V inside and outside, with O at infinity.

From Gauss's law, E = (1/4πε₀)(q/r²) r̂ outside and E = 0 inside.

**Outside (r > R):**

$$
V(r)=-\int_{\infty}^{r}\frac{1}{4\pi\epsilon_0}\frac{q}{r^{\prime2}}\,dr^{\prime}=\frac{1}{4\pi\epsilon_0}\frac{q}{r}
$$

**Inside (r < R):** split the integral at R, using the field that holds in each region:

$$
V(r)=-\frac{1}{4\pi\epsilon_0}\int_{\infty}^{R}\frac{q}{r^{\prime2}}\,dr^{\prime}-\int_{R}^{r}0\,dr^{\prime}=\frac{1}{4\pi\epsilon_0}\frac{q}{R}
$$

The field inside is zero, but the **potential is not zero**: it is constant, so ∇V = 0. You must always work inwards **from the reference point**. V inside depends on what is outside too: a second, larger shell around the first would raise V inside without changing E there.

> **SRK's tip:** E = 0 in a region means V is **constant** there, not that V is zero.

## 6. Example with numbers: a solid ball (Griffiths Problem 2.21)

A uniform ball of radius R holds charge q. Outside, V = q/(4πε₀r). Inside, integrate in from R using E = qr/(4πε₀R³):

$$
V(r)=\frac{1}{4\pi\epsilon_0}\frac{q}{R}-\int_R^r\frac{1}{4\pi\epsilon_0}\frac{qr^{\prime}}{R^3}\,dr^{\prime}=\frac{1}{4\pi\epsilon_0}\frac{q}{2R}\left(3-\frac{r^2}{R^2}\right)
$$

For q = 3 nC and R = 1 m: V(surface) = 27.0 V and V(centre) = 40.4 V, one and a half times larger.

## 7. Summary

> **Summary:** Potential is not potential energy: it is energy per unit charge, in volts. One scalar V holds all of E because ∇ × E = 0 links the components. Moving the reference point adds a constant, which changes nothing physical; use infinity unless the charge extends to infinity. Potentials add as plain numbers. Inside a charged shell E = 0 but V = q/(4πε₀R).
