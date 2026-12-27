---
title: "The Motion of a Wave Packet: Phase and Group Speed"
date: 2026-12-27
order: 11
unit: 20
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.6 (first part). This note explains the ideas in my own words.

## 1. Two speeds

A travelling wave y = A cos(kx − ωt) has crests that move with the **phase speed**

$$
v_{phase}=\frac{\omega}{k}=\lambda f
$$

Now add two waves with slightly different k and ω:

$$
y=2A\cos\!\left(\frac{\Delta k}{2}x-\frac{\Delta\omega}{2}t\right)\cos\!\left(\frac{k_1+k_2}{2}x-\frac{\omega_1+\omega_2}{2}t\right)
$$

The rapid part moves with the phase speed. The envelope, the hump, moves with its own speed, the **group speed**:

$$
v_{group}=\frac{\Delta\omega}{\Delta k}\quad\longrightarrow\quad v_{group}=\frac{d\omega}{dk}
$$

[[sim:groupmove]]

## 2. How they are related

Since ω = kv_phase,

$$
v_{group}=v_{phase}+k\frac{dv_{phase}}{dk}=v_{phase}-\lambda\frac{dv_{phase}}{d\lambda}
$$

- If all wavelengths travel at the same speed, dv/dλ = 0 and the group moves with the waves. Light in vacuum does this. The packet keeps its shape.
- If long waves are faster (dv/dλ > 0, **normal dispersion**), the group is **slower** than the waves. Sea waves and light in glass do this.
- If short waves are faster (dv/dλ < 0), the group is **faster** than the waves. Small ripples and matter waves do this.

| | Phase speed | Group speed |
|---|---|---|
| What moves | one crest | the whole hump |
| Formula | ω/k | dω/dk |
| Needs | one wavelength | a range of wavelengths |
| Carries the energy or the particle | no | yes |

> **SRK's tip:** On a graph of ω against k, the phase speed is the slope of the line **from the origin** to the point. The group speed is the slope of the **tangent** at the point.

**Mechanics comparison.** Watch the road from a hill when cars slow down behind a slow lorry. The bunch of cars moves with the lorry at 30 km/h. Yet each car comes up quickly from behind, passes through the bunch, overtakes the lorry and speeds away. The bunch is the group, and the cars are the crests. Crests are born at the back of a group of water waves, run through it and vanish at the front.

## 3. Worked examples

### Example A: a surprising group

Two waves have λ₁ = 9 and λ₂ = 11 units, with speeds v₁ = 6 and v₂ = 4. Then k₁ = 0.698, k₂ = 0.571, ω₁ = 4.19, ω₂ = 2.28.

$$
v_{group}=\frac{4.19-2.28}{0.698-0.571}=15
$$

The hump moves at 15, faster than either wave.

### Example B: waves on the deep sea

Here v_phase = √(gλ/2π), so ω = √(gk). Then

$$
v_{group}=\frac{d\omega}{dk}=\frac12\sqrt{\frac gk}=\frac12\,v_{phase}
$$

For λ = 100 m, v_phase = 12.5 m/s and v_group = 6.2 m/s. A storm 1000 km away sends its swell to the beach in about 45 hours. A sailor who used the phase speed would expect it in 22 hours.

### Example C: light in glass

If n = 1.52 and λ dn/dλ = −0.03 at some colour, then v_group = c/(n − λ dn/dλ) = c/1.55. The pulse is a little slower than the crests (c/1.52).

## 4. Summary

> **Summary:** Crests move with v_phase = ω/k. The packet moves with v_group = dω/dk = v_phase − λ dv_phase/dλ. The two are equal only when all wavelengths have the same speed. Energy and information travel with the group. For deep-sea waves v_group is half of v_phase.
