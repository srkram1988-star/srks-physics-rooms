---
title: "The Equation of Motion from Newton’s Law"
order: 5
unit: 3
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.4. This note explains the ideas in my own words.

## 1. Setting it up

A planet of mass m is attracted by a body of mass M that is fixed at the origin:

$$
m\ddot{\mathbf r}=-\frac{GMm}{r^2}\hat{\mathbf r}\quad\Rightarrow\quad\ddot{\mathbf r}=-\frac{GM}{r^2}\hat{\mathbf r}\tag{10.1}
$$

The mass m of the planet has cancelled.

## 2. Acceleration in polar coordinates

The unit vectors turn with the planet: dr̂/dt = θ̇ θ̂ and dθ̂/dt = −θ̇ r̂.

**Step 1.** Differentiate **r** = r r̂:

$$
\dot{\mathbf r}=\dot r\,\hat{\mathbf r}+r\dot\theta\,\hat{\boldsymbol\theta}
$$

**Step 2.** Differentiate again:

$$
\ddot{\mathbf r}=\ddot r\hat{\mathbf r}+\dot r\dot\theta\hat{\boldsymbol\theta}+\dot r\dot\theta\hat{\boldsymbol\theta}+r\ddot\theta\hat{\boldsymbol\theta}-r\dot\theta^2\hat{\mathbf r}
$$

**Step 3.** Collect:

$$
\ddot{\mathbf r}=(\ddot r-r\dot\theta^2)\hat{\mathbf r}+(r\ddot\theta+2\dot r\dot\theta)\hat{\boldsymbol\theta}
$$

## 3. Two scalar equations

Put this into Eq. 10.1 and compare the components:

$$
\begin{aligned}
\ddot r-r\dot\theta^2&=-\frac{GM}{r^2}\\
r\ddot\theta+2\dot r\dot\theta&=0
\end{aligned}\tag{10.2}
$$

They are **coupled**: r and θ appear in both.

## 4. The θ equation says that l is constant

$$
\mathbf l=\mathbf r\times m\mathbf v=mr\hat{\mathbf r}\times(\dot r\hat{\mathbf r}+r\dot\theta\hat{\boldsymbol\theta})=mr^2\dot\theta\,\hat{\mathbf k}\tag{10.3}
$$

Differentiate, with l constant:

$$
0=\frac{d}{dt}(mr^2\dot\theta)=m(2r\dot r\dot\theta+r^2\ddot\theta)=mr(2\dot r\dot\theta+r\ddot\theta)
$$

m and r are not zero, so the bracket is zero. That *is* the second of Eqs. 10.2. We may replace it by

$$
\dot\theta=\frac{l}{mr^2}\tag{10.4}
$$

## 5. The radial equation

Put Eq. 10.4 into the first of Eqs. 10.2. The term rθ̇² becomes r·l²/m²r⁴ = l²/m²r³:

$$
\ddot r-\frac{l^2}{m^2r^3}=-\frac{GM}{r^2}\tag{10.5}
$$

Only r is left. The conservation of angular momentum has **decoupled** the equations. Solve Eq. 10.5 for r(t), then Eq. 10.4 gives θ(t).

[[sim:twobody]]

**Physical significance.** Write it as r̈ = l²/m²r³ − GM/r². The first term pushes outwards and wins at small r. The second pulls inwards and wins at large r. That is why the planet neither falls in nor escapes.

> **SRK's tip:** It is called a one-dimensional equation because it has one variable. But never forget that the planet moves in two dimensions. r̈ is *not* the radial acceleration. The radial acceleration is r̈ − rθ̇².

## 6. Any other central force

Replace −GMm/r² by f(r):

$$
m\ddot r-\frac{l^2}{mr^3}=f(r)
$$

## Worked examples

### Example A: a circle

r is constant, so r̈ = 0 and l²/m²r³ = GM/r². So r = **l²/GMm²**.

### Example B: at the nearest point

A comet is 0.5 AU from the Sun with v = 54 km/s perpendicular to **r**. r = 7.48 × 10¹⁰ m. v²/r = l²/m²r³ = 0.0390 m/s², GM/r² = 0.0237 m/s². r̈ = **+0.0153 m/s²**: the comet turns outwards again, as it must.

> **Summary:** r̈ − rθ̇² = −GM/r² and rθ̈ + 2ṙθ̇ = 0. The second is the same as l = mr²θ̇ = constant. With it, r̈ − l²/m²r³ = −GM/r².
