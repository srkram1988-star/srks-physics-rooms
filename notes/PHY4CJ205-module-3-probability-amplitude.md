---
title: "The Probability Amplitude"
date: 2026-12-27
order: 14
unit: 21
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.7 (second part). This note explains the ideas in my own words.

## 1. What is waving?

For a water wave the height of the water changes. For sound it is the pressure, and for light the electric field. For a de Broglie wave the thing that changes is the **probability amplitude**. It is not a thing we can touch or measure directly. Its use is this:

$$
\text{probability of finding the particle}\ \propto\ |\text{amplitude}|^2
$$

Compare with light. The brightness, which is the number of photons that arrive, is proportional to the **square** of the electric field. In the same way the number of electrons that arrive is proportional to the square of the amplitude of their wave.

- The amplitude can be positive or negative (in the full theory it is a complex number). So amplitudes can **cancel**.
- The probability is a square, so it is never negative.

In the course on quantum mechanics this amplitude gets a name, the wave function ψ, and an equation, Schrödinger’s equation.

## 2. The rule for two paths

If a particle can reach a point in two ways, and the experiment does not tell which was used:

$$
P=|A_1+A_2|^2=A_1^2+A_2^2+2A_1A_2\cos\delta
$$

**Add the amplitudes first, then square.** δ is the phase difference, 2π × (path difference)/λ. The last term gives the fringes.

If the experiment tells which way was used:

$$
P=\left|A_1\right|^2+\left|A_2\right|^2
$$

**Square first, then add.** No fringes.

[[sim:psiamp]]

> **SRK's tip:** “Paths not known: add, then square. Paths known: square, then add.” With A₁ = A₂ = A, the first gives anything from 0 to 4A², the second always 2A². The average is 2A² in both cases, so no electron is lost or gained. They are only moved from dark places to bright ones.

## 3. The spots and the wave

In 1989 Akira Tonomura and his group in Japan filmed electrons in a two-path experiment, one electron at a time. After about 100 electrons the screen showed scattered spots. After 3000 the fringes began to show. After 70 000 they were clear. Each electron arrived as one whole spot. The amplitude wave of each electron, going both ways, decided the chances.

[[sim:eslit lg=2]]

**Mechanics comparison.** Two people push a swing. If they push in step, the amplitudes add and the energy, which goes as the square, is **four** times that of one push. If they push out of step, the swing does not move at all. Amplitudes add, energies do not. It is the same rule.

## 4. A packet is a map of chances

For a wave packet, the square of the amplitude at x tells the probability of finding the particle there. Where the packet is large, the particle is likely to be found. Where it is zero, the particle is never found. When a measurement finds the particle at one place, the old packet is no longer the right description, and a new, narrow one takes its place.

## 5. Worked examples

### Example A: 3 and 4

Slit 1 alone gives an amplitude of 3 units at a point, slit 2 alone gives 4 units.

- In step (δ = 0): P = (3 + 4)² = **49**.
- Out of step (δ = 180°): P = (4 − 3)² = **1**.
- With a which-slit detector: P = 9 + 16 = **25**.

### Example B: contrast of the fringes

For intensities I₁ = 9 and I₂ = 16 the ratio of brightest to darkest is 49 : 1. The visibility is (49 − 1)/(49 + 1) = **0.96**. Even quite unequal slits give clear fringes.

### Example C: a quarter of a wave

Equal amplitudes, path difference λ/4: δ = 90°, so P = A² + A² + 0 = **2A²**, the classical value.

## 6. Summary

> **Summary:** A de Broglie wave is a wave of probability amplitude. The probability is the square of its size. If a particle can go two ways and nobody can tell which, add the amplitudes and then square, and fringes appear. If the way is known, add the probabilities, and there are none.
