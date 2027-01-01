---
title: "The Relativistic Doppler Effect"
date: 2027-01-01
order: 7
unit: 3
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.4 (the relativistic Doppler effect). This note explains the ideas in my own words.

## 1. Sound and light are different

For **sound** the change of pitch depends on who moves, the source or the listener, because both speeds are measured relative to the air. For **light** there is no medium. Only the relative velocity of source and observer can count. The classical formula cannot be right for light.

## 2. Derivation

Let the source be at rest in the frame of O′ and give out waves of frequency f. Observer O sees the source **move away** at the speed u.

### The number of waves

In a time Δt₀ of its own clock the source sends out N waves, N = fΔt₀. Everybody counts the same number N.

### The wavelength for O

For O this takes the longer time Δt = Δt₀/√(1 − u²/c²). In this time the first wave travels cΔt towards O, and the source moves uΔt the other way. So the N waves fill the length cΔt + uΔt:

$$
\lambda'=\frac{c\,\Delta t+u\,\Delta t}{N}=\frac{(c+u)\,\Delta t}{f\,\Delta t_0}
$$

### The frequency for O

Light has the speed c for O, so f′ = c/λ′:

$$
f'=f\,\frac{c}{c+u}\,\frac{\Delta t_0}{\Delta t}=f\,\frac{\sqrt{1-u^2/c^2}}{1+u/c}
$$

Write 1 − u²/c² = (1 − u/c)(1 + u/c) and simplify:

$$
\boxed{f'=f\sqrt{\frac{1-u/c}{1+u/c}}}\qquad\text{(moving apart)}
$$

If source and observer come closer, change the sign of u:

$$
f'=f\sqrt{\frac{1+u/c}{1-u/c}}\qquad\text{(coming closer)}
$$

Since λ = c/f, the wavelength changes in the opposite way.

[[sim:mrdop]]

## 3. Physical significance

- **Moving away:** longer wavelength, a **redshift**.
- **Coming closer:** shorter wavelength, a **blueshift**.
- The result has two parts. The factor 1/(1 + u/c) is the classical crowding or stretching of waves. The factor √(1 − u²/c²) is time dilation: the source is a slow clock.
- Even a source that moves **across** the line of sight shows the second part, f′ = f√(1 − u²/c²). This transverse effect does not exist in classical physics.
- The light of nearly all far galaxies is shifted to the red. This is the evidence that the universe expands.

> **SRK's tip:** Decide first whether the result must be redder or bluer. Then choose the signs so that you get it. Moving apart: smaller number on top.

## 4. Worked examples

### Example A: the speed of a galaxy

A galaxy sends out hydrogen light of 434 nm. On the Earth it arrives with 600 nm. Since f = c/λ,

$$
\frac{434}{600}=\sqrt{\frac{1-u/c}{1+u/c}}\quad\Rightarrow\quad \frac{1-u/c}{1+u/c}=0.523
$$

u/c = (1 − 0.523)/(1 + 0.523) = **0.31**. The galaxy moves away at 0.31c.

### Example B: ultraviolet made visible

The hydrogen line of 122 nm arrives from a galaxy with 366 nm, three times as long. Then (1 + u/c)/(1 − u/c) = 9 and u/c = 8/10 = **0.80**. If the galaxy came towards us at this speed, the line would arrive at 122/3 = **40.7 nm**.

### Example C: the professor and the red light

A professor says that the red lamp (650 nm) looked green (550 nm) because of the motion of the car. Then (1 + u/c)/(1 − u/c) = (650/550)² = 1.397 and u = **0.166c**, about 5 × 10⁷ m/s. The fine for speeding would be larger than the one for the red lamp.

### Example D: small speeds

For u much smaller than c the formula becomes Δλ/λ ≈ u/c. A star that moves away at 30 km/s shifts a line of 500 nm by 500 × 10⁻⁴ = **0.05 nm**.

## 5. Summary

> **Summary:** For a source that moves away, f′ = f√((1 − u/c)/(1 + u/c)). For one that comes closer, u changes its sign. The formula holds the stretching of the waves and the time dilation of the source. Only the relative velocity counts.
