---
title: "Energy and the Effective Potential Energy"
order: 7
unit: 4
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 10.5. This note explains the ideas in my own words.

## 1. Derivation

Gravitation is conservative, so the total energy is constant:

$$
E=T+V=\tfrac12m(\dot r^2+r^2\dot\theta^2)-\frac{GMm}{r}
$$

Use θ̇ = l/mr². Then ½mr²θ̇² = ½mr²·l²/m²r⁴ = l²/2mr²:

$$
E=\tfrac12m\dot r^2+\frac{l^2}{2mr^2}-\frac{GMm}{r}\tag{10.9}
$$

The first term depends on the radial velocity. The other two depend on r only. So E looks like the energy of a particle that moves on a line, with the kinetic energy ½mṙ² and with the **effective potential energy**

$$
\boxed{\ V_{eff}=\frac{l^2}{2mr^2}-\frac{GMm}{r}\ }\tag{10.10}
$$

## 2. The two terms

- **l²/2mr²** is positive. It is also called the centrifugal potential energy. It is not a potential energy at all: it is the kinetic energy ½mr²θ̇² of the turning motion, written with r.
- **−GMm/r** is the true potential energy of gravitation. It is negative.

**Shape of the curve.** For r → 0 the first term wins, since 1/r² grows faster than 1/r: V_eff → +∞. For r → ∞ the second term wins: V_eff → 0 from below. In between there is one minimum.

[[sim:effpot]]

## 3. The minimum

$$
\frac{dV_{eff}}{dr}=-\frac{l^2}{mr^3}+\frac{GMm}{r^2}=0\quad\Rightarrow\quad r_4=\frac{l^2}{GMm^2}
$$

Put it back into Eq. 10.10:

$$
V_{min}=-\frac{(GMm)^2m}{2l^2}
$$

At the minimum the particle moves in a circle of this radius. (The book calls it r₄.)

**Force meaning.** −dV_eff/dr = l²/mr³ − GMm/r² is exactly the right side of the radial equation mr̈. So V_eff gives the correct radial force.

> **SRK's tip:** V_eff depends on l. A different angular momentum means a different curve. Draw a new curve if the planet gets a sideways push.

## 4. Any central force

$$
V_{eff}=\frac{l^2}{2mr^2}+V(r)
$$

For an electron and a proton: V_eff = l²/2mr² − e²/4πε₀r.

## 5. Small radial oscillations

Near the minimum V_eff looks like a spring with k_eff = V_eff″(r₄). For gravitation V_eff″(r₄) = 3l²/mr₄⁴ − 2GMm/r₄³ = l²/mr₄⁴, so ω = l/mr₄² = θ̇. The radial oscillation takes as long as one turn. That is why the orbit closes after one turn.

## Worked examples

### Example A: numbers

Take m = 1 kg, l = 2 kg m²/s, GMm = 4 N m². V_eff = 2/r² − 4/r. The minimum is at r = l²/(m·GMm) = 4/4 = **1 m**, and V_min = 2 − 4 = **−2 J**.

### Example B: CSIR-NET December 2018

V = −k/r − β/r³. V_eff = l²/2mr² − k/r − β/r³. dV_eff/dr = 0 gives kr² − (l²/m)r + 3β = 0. It has real roots only for l⁴/m² ≥ 12kβ. So the centrifugal barrier is there only for l > l_c = **(12km²β)^(1/4)**.

### Example C: GATE 2020

F = −(k/r³) r̂. V = −∫F dr = **−k/2r²**.

> **Summary:** E = ½mṙ² + V_eff with V_eff = l²/2mr² − GMm/r. It is large and positive near the centre, has one minimum at r = l²/GMm², and goes to zero from below.
