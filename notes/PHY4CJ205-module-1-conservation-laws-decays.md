---
title: "Conservation Laws in Relativistic Decays"
date: 2027-01-01
order: 14
unit: 8
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.8 (Examples 2.16 and 2.17). This note explains the ideas in my own words.

## 1. The two laws

In nuclear and particle physics nearly every calculation uses only two laws.

- **Momentum:** In an isolated system of particles the total relativistic momentum stays constant.
- **Energy:** In an isolated system of particles the total relativistic energy (kinetic energy plus rest energy) stays constant.

$$
\sum\mathbf{p}_{\text{before}}=\sum\mathbf{p}_{\text{after}},\qquad \sum(K+mc^2)_{\text{before}}=\sum(K+mc^2)_{\text{after}}
$$

### What is different from classical physics

- **Kinetic energy** alone need not be conserved, and **mass** alone need not be conserved. Only the sum of kinetic and rest energy is.
- You need not ask whether a collision is elastic. Lost kinetic energy shows up as rest energy, and the law covers it.
- New particles can be made, and old ones can vanish.

## 2. The Q value of a decay

When a particle of mass M at rest breaks up into m₁ and m₂, the lost rest energy becomes kinetic energy:

$$
Q=Mc^2-m_1c^2-m_2c^2=K_1+K_2
$$

A particle can decay only if Q is positive.

### Two products from rest

The parent is at rest, so the two products fly apart with **equal and opposite momentum** p. Energy conservation gives

$$
Mc^2=E_1+E_2,\qquad E_1^2-(m_1c^2)^2=E_2^2-(m_2c^2)^2=(pc)^2
$$

Write E₁² − E₂² = (E₁ + E₂)(E₁ − E₂) = Mc²(E₁ − E₂). With the sum and the difference of E₁ and E₂,

$$
E_1=\frac{(Mc^2)^2+(m_1c^2)^2-(m_2c^2)^2}{2Mc^2}
$$

and the same for E₂ with 1 and 2 exchanged. The energies are fixed. The lighter particle gets more of the kinetic energy.

[[sim:mrdecay]]

## 3. A method that always works

1. Write down mc² for each particle, and K, E or p as far as they are given.
2. Turn everything into E and pc, using E = K + mc² and (pc)² = E² − (mc²)².
3. Write one equation for energy and one for each direction of momentum.
4. Solve. A mass comes at the end from mc² = √(E² − (pc)²).

> **SRK's tip:** Work in MeV, MeV/c and MeV/c² all the way. Then c never has to be put in as a number.

## 4. Worked examples

### Example A: find the unknown particle

A neutral K meson (497.7 MeV/c²) moves with K = 77.0 MeV. It decays into a π meson (139.6 MeV/c²) and an unknown particle. The π meson goes on in the same direction with p = 381.6 MeV/c. What is the other particle?

**K meson:** E = 77.0 + 497.7 = 574.7 MeV and pc = √(574.7² − 497.7²) = 287.4 MeV.

**π meson:** E = √(381.6² + 139.6²) = 406.3 MeV.

**Unknown particle:** p_x = 287.4 − 381.6 = **−94.2 MeV/c** (it goes backwards) and E_x = 574.7 − 406.3 = **168.4 MeV**. So

$$
m_xc^2=\sqrt{168.4^2-94.2^2}=139.6\ \text{MeV}
$$

It is a second **π meson**.

### Example B: a reaction in two dimensions

In K⁻ + p → Λ⁰ + π⁰ a K⁻ meson (493.7 MeV/c²) with K = 152.4 MeV hits a proton (938.3) at rest. The products are a lambda (1115.7) and a π⁰ (135.0) with K_π = 254.8 MeV.

**Energy** gives the kinetic energy of the lambda:

$$
K_\Lambda=152.4+493.7+938.3-1115.7-254.8-135.0=78.9\ \text{MeV}
$$

**Momenta**, from pc = √(E² − (mc²)²): p_K = 416.8, p_Λ = 426.9 and p_π = 365.7 MeV/c. Let θ be the angle of the lambda and φ that of the pion, on opposite sides of the beam:

$$
p_\Lambda\cos\theta+p_\pi\cos\phi=p_K,\qquad p_\Lambda\sin\theta=p_\pi\sin\phi
$$

Write p_Λ cos θ = p_K − p_π cos φ, square both equations and add. Then θ drops out:

$$
\cos\phi=\frac{p_K^2+p_\pi^2-p_\Lambda^2}{2\,p_K\,p_\pi}\quad\Rightarrow\quad \phi=65.7^\circ
$$

$$
\sin\theta=\frac{365.7\sin65.7^\circ}{426.9}\quad\Rightarrow\quad \theta=51.3^\circ
$$

### Example C: a π⁰ at rest

A π⁰ (135.0 MeV/c²) at rest decays into two photons. Photons have E = pc. Their momenta must be equal and opposite, so each has **67.5 MeV**, and they fly off in opposite directions.

### Example D: sticking together

A π⁺ meson (139.6 MeV) moves at 0.906c and sticks to a proton (938.3 MeV) at rest. γ = 2.363.

- E = 2.363 × 139.6 + 938.3 = 329.8 + 938.3 = **1268 MeV**
- p = 0.906 × 329.8 = **299 MeV/c**
- mc² = √(1268² − 299²) = **1232 MeV**

The new particle is heavier than the two together (1078 MeV), because kinetic energy has turned into rest energy.

## 5. Summary

> **Summary:** Total relativistic energy and total relativistic momentum are conserved in every decay and collision. Mass and kinetic energy can change into each other. Use E = K + mc² and (pc)² = E² − (mc²)² for each particle, then balance energy and each component of momentum.
