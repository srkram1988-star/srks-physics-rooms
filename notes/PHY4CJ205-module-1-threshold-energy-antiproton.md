---
title: "Collisions that Make New Particles"
date: 2027-01-01
order: 15
unit: 8
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.8 (Example 2.18). This note explains the ideas in my own words.

## 1. The idea of a threshold

In a collision kinetic energy can be used to make new particles. How much kinetic energy is needed at least? This smallest value is the **threshold kinetic energy**.

It is tempting to say: it is the rest energy of the new particles. This is wrong when the target is at rest. The beam brings in momentum, and after the collision something must still carry it. So part of the kinetic energy cannot be used.

At the threshold the products have no energy to spare for flying apart. They **move on together as one unit**.

## 2. Making an antiproton

The antiproton p̄ has the same rest energy as the proton and the opposite charge. It was first made by the reaction

$$
p+p\rightarrow p+p+p+\bar p
$$

Accelerated protons hit protons at rest. Two protons become four particles, each with rest energy m_pc² = 938 MeV.

### Derivation

Let E_p and p_p belong to the incoming proton, and E_p′ and p_p′ to each of the four products at threshold.

Energy: E_p + m_pc² = 4E_p′. Momentum: p_p = 4p_p′.

Write the momentum equation with (pc)² = E² − (mc²)² and square it:

$$
E_p^2-(m_pc^2)^2=16\left[E_p'^2-(m_pc^2)^2\right]
$$

From the energy equation 16E_p′² = (E_p + m_pc²)². Put it in:

$$
E_p^2-(m_pc^2)^2=E_p^2+2E_pm_pc^2+(m_pc^2)^2-16(m_pc^2)^2
$$

E_p² cancels, and 2E_p m_pc² = 14(m_pc²)²:

$$
\boxed{E_p=7m_pc^2},\qquad K_{\text{th}}=E_p-m_pc^2=6m_pc^2=5.628\ \text{GeV}
$$

To make two particles of 0.94 GeV each, the beam must have 5.6 GeV. Only a third of this goes into new rest energy. The Bevatron at Berkeley was built for just this energy. Segrè and Chamberlain found the antiproton there and received the Nobel Prize of 1959.

[[sim:mrthresh]]

## 3. The general threshold formula

E² − (pc)² of a whole system has the same value for every observer, just as for one particle. Work it out twice.

- **Before, in the laboratory:** beam of mass m₁ with energy E₁, target m₂ at rest. E = E₁ + m₂c² and p = p₁:

$$
E^2-(pc)^2=(E_1+m_2c^2)^2-(p_1c)^2=(m_1c^2)^2+(m_2c^2)^2+2E_1m_2c^2
$$

- **After, in the frame where the products are at rest:** (ΣMc²)², where ΣM is the sum of the product masses.

Set them equal and use K = E₁ − m₁c²:

$$
\boxed{K_{\text{th}}=\frac{(\Sigma Mc^2)^2-(m_1c^2+m_2c^2)^2}{2m_2c^2}}
$$

Check: (4² − 2²)m_pc²/2 = 6m_pc².

## 4. Physical significance: why colliders are built

If two protons of equal energy meet **head-on**, the total momentum is zero. The products can be at rest and **all** the kinetic energy can be used. Each proton then needs only K = m_pc² = 0.938 GeV instead of 5.6 GeV. At higher energies the gain is much larger. That is why the big machines today let two beams collide.

> **SRK's tip:** At threshold the products are at rest **only in the frame of zero total momentum**. In the laboratory they still move. A common mistake is to put them at rest in the laboratory.

## 5. Worked examples

### Example A: speed of the products

At threshold the system moves with v/c = pc/E. Here E = 8m_pc² and pc = √(7² − 1)m_pc² = 6.93m_pc², so v = **0.866c**.

### Example B: a neutral pion

Find the threshold for p + p → p + p + π⁰ (135.0 MeV) with a target at rest. The sum of the products is 2(938.3) + 135.0 = 2011.6 MeV:

$$
K_{\text{th}}=\frac{2011.6^2-1876.6^2}{2(938.3)}=280\ \text{MeV}
$$

This is about twice the rest energy of the pion.

### Example C: a heavy particle from a head-on collision

A particle of 9700 MeV/c² is to be made by a proton and an antiproton that meet head-on with equal speed. Each must bring E = 4850 MeV, so γ = 4850/938.3 = 5.17 and v = **0.981c**.

### Example D: electrons into muons

An electron and a positron meet head-on, each at 0.99999c. γ = 223.6 and each has E = 114.3 MeV. They turn into two muons (105.7 MeV each), which fly apart. Each muon has K = 114.3 − 105.7 = **8.6 MeV**.

## 6. Summary

> **Summary:** At the threshold the products move together as one unit. For p + p → p + p + p + p̄ with a target at rest E_p = 7m_pc² and K = 6m_pc² = 5.63 GeV. In a head-on collision only m_pc² per proton is needed, because no energy is tied up in the motion of the whole system.
