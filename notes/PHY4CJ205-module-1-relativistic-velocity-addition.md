---
title: "Relativistic Velocity Addition"
date: 2027-01-01
order: 6
unit: 3
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.4 (relativistic velocity addition). This note explains the ideas in my own words.

## 1. The problem

A ship moves at u relative to the Earth and fires a missile forward at v′, measured on the ship. Classical physics gives v = v′ + u on the Earth. With u = 0.8c and v′ = 0.6c this is 1.4c, which cannot be right. We now find the correct rule from time dilation and length contraction.

## 2. Derivation

Use one more special clock. At the back of a tube of proper length L₀ a source sends out a **particle** at the speed v′ (for O′, who is at rest relative to the tube). When the particle reaches the front, a **light flash** is sent back at once. Its arrival at the source is one tick.

### For O′

$$
\Delta t_0=\frac{L_0}{v'}+\frac{L_0}{c}
$$

### For O

The tube moves at u and has the length L. The particle moves at the unknown speed v. On the way out it has to catch up with the front end, and the light on its way back meets the source:

$$
v\,\Delta t_1=L+u\,\Delta t_1,\qquad c\,\Delta t_2=L-u\,\Delta t_2
$$

$$
\Delta t=\Delta t_1+\Delta t_2=\frac{L}{v-u}+\frac{L}{c+u}
$$

### Join the two

Put Δt = Δt₀/√(1 − u²/c²) and L = L₀√(1 − u²/c²). Divide by L₀√(1 − u²/c²):

$$
\frac{1}{v-u}+\frac{1}{c+u}=\frac{1}{1-u^2/c^2}\left(\frac{1}{v'}+\frac{1}{c}\right)=\frac{c^2}{c^2-u^2}\,\frac{1}{v'}+\frac{c}{c^2-u^2}
$$

Since 1/(c + u) = (c − u)/(c² − u²), take it to the right side:

$$
\frac{1}{v-u}=\frac{c^2/v'+u}{c^2-u^2}=\frac{c^2+uv'}{v'(c^2-u^2)}
$$

Turn this over and add u:

$$
v=u+\frac{v'(c^2-u^2)}{c^2+uv'}=\frac{uc^2+u^2v'+v'c^2-u^2v'}{c^2+uv'}
$$

$$
\boxed{v=\frac{v'+u}{1+v'u/c^2}}
$$

Here v′ is measured by O′ and v by O. If the missile goes the other way, v′ is negative.

[[sim:mrvadd]]

## 3. Physical significance

- **Slow speeds.** When v′u is much smaller than c², the bottom is 1 and the old rule comes back.
- **Light.** Put v′ = c:

$$
v=\frac{c+u}{1+cu/c^2}=\frac{c+u}{(c+u)/c}=c
$$

Every observer finds c for light, whatever u is. The second postulate is built in.

- **No body passes c.** If v′ and u are both below c, v is also below c. No addition of speeds can bring a body to c.

> **SRK's tip:** Name the frames first. O is the observer who asks, O′ is the moving “platform”, u is the speed of O′ for O. Then put the signs: everything that moves to the left is negative.

## 4. Worked examples

### Example A: the ship and the missile

u = 0.80c and v′ = 0.60c:

$$
v=\frac{0.60c+0.80c}{1+(0.60)(0.80)}=\frac{1.40c}{1.48}=0.95c
$$

### Example B: fired backwards

The same ship fires the missile backwards, v′ = −0.60c. Then v = 0.20c/(1 − 0.48) = **0.38c**. The missile still moves away from the Earth, but slowly.

### Example C: two ships that approach the Earth

Ship A comes from the left at 0.753c and ship B from the right at 0.851c. For B the speed of A is

$$
v=\frac{0.753c+0.851c}{1+(0.753)(0.851)}=0.978c
$$

The simple sum would be 1.60c. For an observer on the Earth the gap does close at 1.60c, but this is not the speed of one ship for the other.

### Example D: one rocket behind another

Rocket A leaves a station at 0.826c, rocket B later in the same direction at 0.635c. For B the speed of A is (0.826 − 0.635)c/(1 − 0.826 × 0.635) = **0.402c**, not 0.191c.

## 5. Summary

> **Summary:** v = (v′ + u)/(1 + v′u/c²). For small speeds it becomes v′ + u. For light it gives c for every u. No combination of speeds below c can reach c.
