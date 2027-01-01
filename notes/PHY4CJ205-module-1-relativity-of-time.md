---
title: "The Relativity of Time"
date: 2027-01-01
order: 4
unit: 3
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.4 (the relativity of time). This note explains the ideas in my own words.

## 1. A clock made of light

Take two mirrors a distance L₀ apart. A flash of light goes up to the second mirror and comes back. Each return is one **tick**. This is the simplest clock for our purpose, because the second postulate tells us exactly how light moves.

[[sim:mrclock]]

### The clock at rest

For the observer O′ who carries the clock, the light goes a distance 2L₀ at the speed c:

$$
\Delta t_0=\frac{2L_0}{c}
$$

### The moving clock

Observer O sees the clock move sideways at the speed u. While the light goes up and comes back, the clock moves on. So for O the light follows a slanted path, up and down the sides of a triangle. Let Δt be the time of one tick for O. In the time Δt/2

- the light travels cΔt/2 along the slanted side,
- the clock moves uΔt/2 sideways,
- the height is still L₀, because lengths across the motion do not change.

Pythagoras gives

$$
\left(\frac{c\,\Delta t}{2}\right)^2=L_0^2+\left(\frac{u\,\Delta t}{2}\right)^2
$$

Put L₀ = cΔt₀/2 and multiply by 4:

$$
c^2\Delta t^2=c^2\Delta t_0^2+u^2\Delta t^2\quad\Rightarrow\quad \Delta t^2(c^2-u^2)=c^2\Delta t_0^2
$$

$$
\boxed{\Delta t=\frac{\Delta t_0}{\sqrt{1-u^2/c^2}}}
$$

This is **time dilation**. The factor 1/√(1 − u²/c²) is often called γ. It is never smaller than 1, so Δt is never shorter than Δt₀.

## 2. Proper time

**Proper time** Δt₀ is the time between two events that happen **at the same place** for the observer. Only one clock is needed to measure it. Every other observer, who sees the events happen at two different places, measures a longer time.

> **SRK's tip:** To find the proper time, ask: for whom do the two events happen at the same place? A muon carries its own birth and death with it, so the life of the muon at rest is the proper time.

## 3. Physical significance

- It is not a fault of the light clock. If a wrist watch beside the light clock kept another time, the crew could tell that they were moving, and this would break the first postulate. So **every** process slows down: atoms, heart beats, decays and growing old.
- It works both ways. Each observer finds that the **other** clock runs slow.
- A person who travels with the clock notices nothing. The own clock always looks right.
- At everyday speeds the effect is far too small to notice. For u much smaller than c,

$$
\Delta t-\Delta t_0\approx\frac{1}{2}\frac{u^2}{c^2}\,\Delta t_0
$$

| u/c | γ | 1 hour of the moving clock |
|---|---|---|
| 0.1 | 1.005 | 60.3 min |
| 0.5 | 1.155 | 69.3 min |
| 0.8 | 1.667 | 100 min |
| 0.9 | 2.294 | 138 min |
| 0.99 | 7.09 | 7 h 5 min |

## 4. Muons, clocks from the sky

Cosmic rays make **muons** high in the atmosphere. A muon at rest lives about 2.2 μs. In this time even light goes only 660 m. Yet muons made many kilometres up reach the ground in great numbers. For us their life is stretched.

[[sim:mrmuon m=rel f=E]]

## 5. Worked examples

### Example A: a muon that crosses 100 km

Muons are made 100 km up. What is the smallest speed with which one can reach the ground if it lives 2.2 μs in its own frame?

The speed will be very close to c, so for us the journey takes Δt = 100 km/c = 333 μs. This must be the dilated life:

$$
333\ \mu\text{s}=\frac{2.2\ \mu\text{s}}{\sqrt{1-u^2/c^2}}\quad\Rightarrow\quad \sqrt{1-\frac{u^2}{c^2}}=6.6\times10^{-3},\qquad u=0.999978\,c
$$

### Example B: pions in the laboratory

Pions at rest live 26.0 ns. They are observed in flight at 0.913c. Here γ = 1/√(1 − 0.913²) = 2.451, so their life in the laboratory is 2.451 × 26.0 = **63.7 ns**. This is the value that was measured. In this time they travel 0.913c × 63.7 ns = **17.4 m**. Without time dilation it would be only 7.1 m.

### Example C: a car journey

A car drives 50 h at 100 km/h. Here u/c = 9.3 × 10⁻⁸ and the driver ages less by ½(u/c)²(50 h) = **7.7 × 10⁻¹⁰ s**. Nobody will notice.

### Example D: a long journey

An astronaut wants to visit a planet 200 light-years away and be 10 years older on return. For the Earth the time is 400/β years (β = u/c). Then 10 = (400/β)√(1 − β²), which gives β = 1/√(1 + (10/400)²) = **0.99969**.

## 6. Summary

> **Summary:** A clock that moves at the speed u runs slow: Δt = Δt₀/√(1 − u²/c²). Δt₀ is the proper time, measured by the observer for whom both events happen at the same place. The effect is real for every process, and it is seen with muons and pions every day.
