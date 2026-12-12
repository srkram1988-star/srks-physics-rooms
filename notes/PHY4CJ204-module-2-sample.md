---
title: Sample note: what to remember about damping
date: 2026-12-12
---

*This is a sample to show how a teacher's note looks on the site. Edit it or delete it.*

## Three regimes, one number

Everything about the damped oscillator follows from comparing the damping rate γ = b/m with the natural frequency ω₀ = √(k/m):

$$
γ < 2ω₀ : underdamped
γ = 2ω₀ : critically damped
γ > 2ω₀ : overdamped
$$

- **Underdamped:** it still oscillates, but the amplitude dies as e^(−γt/2).
- **Critically damped:** returns to rest fastest without overshooting. This is what a shock absorber or a galvanometer is tuned to.
- **Overdamped:** returns to rest slowly, like a door closer.

> In the exam, always state the condition first, then sketch x against t for all three on the same axes.

## Common mistakes

1. Writing the damped frequency as ω₀ − γ. It is ω₁ = √(ω₀² − γ²/4).
2. Forgetting that energy decays twice as fast as amplitude (e^(−γt) against e^(−γt/2)).
3. Treating Q = ω₀/γ as the number of oscillations. The energy falls to 1/e in about Q/2π swings. Check this in the simulator: set b = 0.3 and count.
