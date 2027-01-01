---
title: "Standing Waves as a Special Case of Travelling Waves"
order: 9
unit: 19
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.5. This note explains the ideas in my own words.

## 1. The question

Every solution of the wave equation is made of functions of kx ± ωt. But the standing wave of Eq. 13.4,

$$
y=A\sin kx\cos\omega t+B\sin kx\sin\omega t\tag{13.7}
$$

does not look like that. Are they the same? Yes: **a standing wave is the sum of two travelling waves that move in opposite directions.**

## 2. Derivation

**Step 1.** Two sinusoidal waves, one to the right and one to the left:

$$
y=A\sin(kx-\omega t)+B\sin(kx+\omega t)+C\cos(kx-\omega t)+D\cos(kx+\omega t)
$$

**Step 2. Boundary condition y = 0 at x = 0:**

$$
0=(B-A)\sin\omega t+(C+D)\cos\omega t
$$

At all times this needs **B = A** and **D = −C**. So

$$
y=A[\sin(kx-\omega t)+\sin(kx+\omega t)]+C[\cos(kx-\omega t)-\cos(kx+\omega t)]
$$

**Step 3. Use the identities**

$$
\begin{aligned}
\sin\alpha+\sin\beta&=2\sin\tfrac12(\alpha+\beta)\cos\tfrac12(\alpha-\beta)\\
\cos\alpha-\cos\beta&=-2\sin\tfrac12(\alpha+\beta)\sin\tfrac12(\alpha-\beta)
\end{aligned}
$$

**Step 4.**

$$
\boxed{\ y=[2A\sin kx]\cos\omega t+[2C\sin kx]\sin\omega t\ }
$$

This is Eq. 13.7 with other names for the constants. ∎

**Step 5. Boundary condition y = 0 at x = L.** It needs sin kL = 0, so again k = nπ/L and ω = nπv/L.

[[sim:wave]]

Turn on "parts" in the panel. You see the two travelling waves and their sum.

## 3. Why does it stand still?

The factor sin kx does not contain t. The places where it is zero never move.

- **Nodes:** sin kx = 0, x = 0, λ/2, λ, … There the two waves always cancel.
- **Antinodes:** sin kx = ±1, x = λ/4, 3λ/4, … There the amplitude is 2A, twice that of one wave.

The distance between two neighbouring nodes is λ/2, from a node to the next antinode λ/4.

**On a real string** the second wave is the *reflected* one. A fixed end turns the wave upside down and sends it back. The wave and its reflection make the standing wave.

> **SRK's tip:** In a travelling wave every point has the same amplitude but another phase. In a standing wave every point between two nodes has the same phase but another amplitude. This is a favourite 3-mark question.

## Worked examples

### Example A: split it

y = 4 sin 3x cos 60t (cm, x in m). 2A = 4. So y = **2 sin(3x − 60t) + 2 sin(3x + 60t)**. Each wave has the speed 60/3 = 20 m/s.

### Example B: IIT-JAM 2020

y₁ = 5 cos(kx − ωt) and y₂ = 5 cos(kx + ωt), with v = 20 m/s, on a string of 5 m with fixed ends. The smallest frequency is f = v/2L = 20/10 = **2 Hz**. (With fixed ends at 0 and L the signs must be opposite: y₁ − y₂ = 10 sin kx sin ωt.)

### Example C: find λ

Neighbouring nodes are 12 cm apart and the frequency is 250 Hz. λ = 24 cm, v = λf = **60 m/s**.

> **Summary:** sin(kx − ωt) + sin(kx + ωt) = 2 sin kx cos ωt. Two equal waves in opposite directions make a standing wave. Nodes are λ/2 apart.
