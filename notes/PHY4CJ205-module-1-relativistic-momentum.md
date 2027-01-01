---
title: "Relativistic Dynamics: Momentum"
date: 2027-01-01
order: 12
unit: 6
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.7 (relativistic momentum). This note explains the ideas in my own words.

## 1. Does p = mv still work?

Kinematics has changed, so dynamics must be checked too. The first postulate asks that a law that holds for one inertial observer must hold for all. Let us test the conservation of momentum with the classical definition **p** = m**v**.

### A collision seen by O′

A particle of mass m moves at −0.75c and hits a particle of mass 2m that is at rest for O′. The collision is elastic. Observer O sees O′ move at u = 0.55c.

With the classical laws of collision the final velocities for O′ are v_heavy = −0.50c and v_light = +0.25c. The total momentum for O′ is

- before: m(−0.75c) = −0.75 mc
- after: 2m(−0.50c) + m(0.25c) = −0.75 mc

It is conserved.

### The same collision seen by O

Now take all four velocities over to O with the relativistic rule v = (v′ + u)/(1 + v′u/c²):

| | for O′ | for O |
|---|---|---|
| light, before | −0.75c | −0.340c |
| heavy, before | 0 | +0.550c |
| light, after | +0.25c | +0.703c |
| heavy, after | −0.50c | +0.069c |

- before: 2(0.550) − 0.340 = **+0.760 mc**
- after: 2(0.069) + 0.703 = **+0.841 mc**

For O momentum is **not** conserved. A law that depends on the observer is no law. We do not want to give up conservation of momentum, so we must change the definition of momentum.

[[sim:mrcoll]]

## 2. The relativistic definition

$$
\boxed{\mathbf{p}=\frac{m\mathbf{v}}{\sqrt{1-v^2/c^2}}}
$$

m is the mass of the particle, the same for all observers. v is the speed **of the particle** in the chosen frame. Do not confuse v with the speed u between the two frames.

In components, the **whole** speed stands under the root:

$$
p_x=\frac{mv_x}{\sqrt{1-v^2/c^2}},\qquad p_y=\frac{mv_y}{\sqrt{1-v^2/c^2}},\qquad v^2=v_x^2+v_y^2+v_z^2
$$

### Checking it with the collision

With the new definition (and with conservation of relativistic energy) the final velocities for O′ are −0.585c for the heavy and +0.294c for the light particle. Then

- for O′: before −1.134 mc, after −1.134 mc
- for O (velocities −0.051c and +0.727c): before +0.956 mc, after +0.956 mc

Both observers find that momentum is conserved. This is why we use this definition.

## 3. Physical significance

- For v much smaller than c the root is 1, and p = mv comes back.
- As v comes near c, p grows without limit. A constant force F = dp/dt can push for ever, p grows steadily, but v only creeps towards c. **No body can be brought to the speed c.**
- In older books the formula is written p = m(v)·v with a “relativistic mass” that grows with speed. Our book, and most physicists today, use one mass m, the rest mass, and put the change into the formula for p.

> **SRK's tip:** In particle physics give momentum in **MeV/c**. Work out pc = mc²·(v/c)/√(1 − v²/c²) in MeV, then write “/c” behind it. You never need kilograms.

## 4. Worked examples

### Example A: a fast proton

Find the momentum of a proton (mc² = 938 MeV) at 0.86c.

$$
p=\frac{mv}{\sqrt{1-v^2/c^2}}=\frac{(1.67\times10^{-27}\ \text{kg})(0.86)(3.00\times10^8\ \text{m/s})}{\sqrt{1-0.86^2}}=8.44\times10^{-19}\ \text{kg m/s}
$$

In the other units, pc = 938 × 0.86/0.510 = 1580 MeV, so p = **1580 MeV/c**. The classical formula would give only 807 MeV/c.

### Example B: when is mv good enough?

The error of p = mv is less than 1 % if γ < 1.01. This gives v < **0.14c**.

### Example C: the speed from the momentum

Solve p = γmv for v: with b = p/mc, v/c = b/√(1 + b²). For p = mc this is 1/√2, so v = **0.707c**.

### Example D: two components

A particle has v_x = 0.6c and v_y = 0.6c. Then v² = 0.72c² and γ = 1/√0.28 = 1.89, so p_x = 1.89 × 0.6 mc = **1.13 mc**. It would be wrong to use only v_x under the root, which gives 0.75 mc.

## 5. Summary

> **Summary:** With p = mv, momentum conservation holds for one observer and fails for another. The definition p = mv/√(1 − v²/c²) saves the law for all. It becomes mv at low speed and grows without limit as v approaches c.
