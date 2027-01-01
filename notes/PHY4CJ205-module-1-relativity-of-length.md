---
title: "The Relativity of Length"
date: 2027-01-01
order: 5
unit: 3
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.4 (the relativity of length). This note explains the ideas in my own words.

## 1. How a moving length is measured

To measure the length of something that moves you must mark the positions of its **two ends at the same time**. Time is relative, so length must be relative too.

The **proper length** L₀ is the length measured by an observer who is at rest relative to the object. The **relativistic length** L (contracted length) is measured by an observer for whom the object moves.

## 2. Derivation: the light clock on its side

Lay the light clock of the last note down, so that the light runs **along** the motion. Let the clock move at the speed u for O.

### Out and back

The flash leaves the back mirror. It reaches the front mirror after the time Δt₁. In this time the front mirror has moved on by uΔt₁:

$$
c\,\Delta t_1=L+u\,\Delta t_1\quad\Rightarrow\quad \Delta t_1=\frac{L}{c-u}
$$

On the way back the back mirror comes to meet the light:

$$
c\,\Delta t_2=L-u\,\Delta t_2\quad\Rightarrow\quad \Delta t_2=\frac{L}{c+u}
$$

The full tick for O is

$$
\Delta t=\Delta t_1+\Delta t_2=\frac{2Lc}{c^2-u^2}=\frac{2L}{c}\,\frac{1}{1-u^2/c^2}
$$

### Compare with time dilation

The clock must tick at the same rate whether it stands or lies. So Δt is also

$$
\Delta t=\frac{\Delta t_0}{\sqrt{1-u^2/c^2}}=\frac{2L_0}{c}\,\frac{1}{\sqrt{1-u^2/c^2}}
$$

Set the two equal:

$$
\boxed{L=L_0\sqrt{1-\frac{u^2}{c^2}}}
$$

This is **length contraction**. The moving object is shorter than the object at rest.

[[sim:mrlen]]

## 3. Physical significance

- Only the length **along** the motion shrinks. Width and height do not change.
- The effect works both ways. To the crew of the rocket, the platform is the short one.
- Nothing presses on the object. No atom in it is squeezed for the crew. The two observers simply do not agree about which marks were made at the same time.
- Time dilation and length contraction tell the same story from two sides. We say that the muon lives long enough to cross the 15 km of air. The muon says that it lives only 2.2 μs, but that the air is thin.

> **SRK's tip:** Time gets **longer**, so divide by √(1 − u²/c²). Length gets **shorter**, so multiply by it. The square root is always less than 1.

## 4. Worked examples

### Example A: the muon’s own view

For the muon of Example 2.4, with u = 0.999978c, the 100 km of air have the length

$$
L=100\ \text{km}\times\sqrt{1-(0.999978)^2}=100\ \text{km}\times0.0066=0.66\ \text{km}=660\ \text{m}
$$

At nearly the speed of light this takes 2.2 μs, just the life of the muon at rest. Both observers agree that it reaches the ground.

### Example B: rocket and platform

An observer on a platform 65 m long sees a rocket pass at 0.80c. Front and back of the rocket line up with the ends of the platform at one instant.

**(a) Time for the rocket to pass a fixed point of the platform.** In the frame of O the rocket is 65 m long, so Δt₀ = 65 m/0.80c = **0.27 μs**. This is a proper time, because O uses one clock at one place.

**(b) Rest length of the rocket.** L₀ = 65/√(1 − 0.64) = 65/0.60 = **108 m**.

**(c) Length of the platform for the crew.** The platform moves for them: 65 × 0.60 = **39 m**.

**(d) Time for the whole rocket to pass the observer, by the clocks of the crew.** The observer must pass 108 m at 0.80c: **0.45 μs**. This agrees with time dilation: 0.27/0.60 = 0.45 μs.

**(e) Do the ends line up at one instant for the crew?** No. For them the rocket is 108 m and the platform 39 m. The time between the two “line-ups” is (108 − 39) m/0.80c = **0.29 μs**.

### Example C: half the length

How fast must an object move to appear half as long? √(1 − u²/c²) = 1/2 gives u²/c² = 3/4, so u = **0.866c**.

### Example D: a particle that lives 100 ns

A particle with a proper lifetime of 100.0 ns moves at 0.960c, γ = 3.571. In the laboratory it lives **357 ns** and travels 0.960c × 357 ns = **103 m**. For an observer who rides with the particle this path is 103/3.571 = **28.8 m**.

## 5. Summary

> **Summary:** The proper length L₀ is measured at rest relative to the object. An observer for whom it moves at u measures L = L₀√(1 − u²/c²), and only along the motion. Length contraction and time dilation describe the same events in two frames.
