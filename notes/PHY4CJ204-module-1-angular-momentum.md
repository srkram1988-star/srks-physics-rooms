---
title: "Angular Momentum under a Central Force"
order: 3
unit: 2
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.3. This note explains the ideas in my own words.

## 1. Derivation: l is constant

By definition **l** = **r** × **p**. Differentiate:

$$
\frac{d\mathbf l}{dt}=\frac{d\mathbf r}{dt}\times\mathbf p+\mathbf r\times\frac{d\mathbf p}{dt}
=\mathbf v\times m\mathbf v+\mathbf r\times\mathbf F
$$

The first term is zero, since **v** is parallel to itself. Put in **F** = f(r) r̂ and **r** = r r̂:

$$
\frac{d\mathbf l}{dt}=r\hat{\mathbf r}\times f(r)\hat{\mathbf r}=r\,f(r)\,(\hat{\mathbf r}\times\hat{\mathbf r})=0
$$

So for **any** central force

$$
\boxed{\ \mathbf l=\mathbf r\times\mathbf p=\text{constant}\ }
$$

in size *and* in direction. In words: a central force has no torque about its centre.

## 2. The same from the Lagrangian

In polar coordinates T = ½m(ṙ² + r²θ̇²), and V(r) = −∫f(r)dr. So

$$
L=\tfrac12m\dot r^2+\tfrac12mr^2\dot\theta^2+\int f(r)\,dr
$$

θ itself does not appear in L. Such a coordinate is called **ignorable**. Lagrange's equation for θ is then

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot\theta}\right)=\frac{\partial L}{\partial\theta}=0
\quad\Rightarrow\quad
\frac{\partial L}{\partial\dot\theta}=mr^2\dot\theta=l=\text{constant}
$$

> **SRK's tip:** Write l = mr²θ̇ in the margin. It is used in every derivation of this chapter, always to remove θ̇.

## 3. What it means

- At the nearest and the farthest point **v** is perpendicular to **r**, so l = mvr there, and r₁v₁ = r₂v₂.
- At any other point l = mrv sin α, with α the angle between **r** and **v**.
- **r** and **v** can never become parallel if l ≠ 0 (Exercise 10.4). So a planet with l ≠ 0 can never fall straight into the Sun.

[[sim:central]]

## Worked examples

### Example A: Calicut April 2026 (Worked Example 10.1)

A particle moves in a circle under the attractive force f(r) = −k/r³. Find the angular momentum and show that it is conserved.

**Step 1.** Newton's second law in polar coordinates, with the acceleration **r̈** = (r̈ − rθ̇²) r̂ + (rθ̈ + 2ṙθ̇) θ̂.

**Step 2.** For a circle ṙ = 0 and r̈ = 0. The two components are

$$
-mr\dot\theta^2=-\frac{k}{r^3},\qquad mr\ddot\theta=0
$$

**Step 3.** The second gives θ̈ = 0, so θ̇ is constant. The first gives mr⁴θ̇² = k.

**Step 4.** Since l = mr²θ̇, we have l² = m²r⁴θ̇² = mk, and

$$
l=\sqrt{mk}
$$

m and k are constants, so **l is constant**. It does not even depend on the radius: for this force circles of every radius have the same l.

### Example B: Exercise 10.3

A planet in a circle of radius r₀: GMm/r₀² = mv²/r₀, so v = √(GM/r₀) and **l = m√(GMr₀)**.

### Example C: GATE 2014

For V = −k/r and a circle of radius r₀: mv²/r₀ = k/r₀², so mv² r₀ = k and l = mvr₀ = **√(mkr₀)**.

> **Summary:** d**l**/dt = **r** × **F** = 0 for a central force. So l = mr²θ̇ is constant. From the Lagrangian: θ is ignorable, so ∂L/∂θ̇ is constant.
