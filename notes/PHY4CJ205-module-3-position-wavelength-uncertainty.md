---
title: "Classical Waves: Position and Wavelength"
date: 2026-12-27
order: 5
unit: 18
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.3 (first part). This note explains the ideas in my own words.

This unit has nothing to do with quantum theory. It is about **every** wave: water, sound, a rope. When it is joined with λ = h/p in the next unit, the Heisenberg relations follow at once.

## 1. Two questions about a wave

- **What is its wavelength?** A long, regular wave answers this well.
- **Where is it?** A long wave has no good answer, because it is everywhere. A short pulse answers this well, but then it is hard to give its wavelength.

So a wave cannot have both a sharp position and a sharp wavelength.

## 2. Measuring a wavelength

Take a train of N waves. Lay a ruler along it. The length is x = Nλ, so λ = x/N. The length also tells how far the wave is spread out, so we call it the uncertainty in position:

$$
\Delta x\approx N\lambda
$$

Where exactly does the train begin and end? We can easily be wrong by a small part ε of one wave (say ε = 0.1). The error in the total length is about ελ. Divide by N to get the error in one wavelength:

$$
\Delta\lambda\approx\frac{\varepsilon\lambda}{N}
$$

Multiply the two. The number N cancels:

$$
\Delta x\,\Delta\lambda\approx\varepsilon\lambda^2
$$

[[sim:wavemeasure]]

## 3. Physical significance

The right side is fixed for a given wave. If Δx is made smaller, Δλ grows, and the other way round. A better ruler does not help, because the limit comes from the wave itself.

> **SRK's tip:** ε is not an exact number. It depends on how carefully you judge the ends, and 0.1 is a typical value. So this is an **estimate** of the smallest product. It gives the right size, not the exact answer.

**Mechanics comparison.** Shake a long rope once with a jerk. A single hump runs along it. You can point at the hump, so its position is clear, but ask for its wavelength and there is no sensible answer. Now shake the rope steadily for a minute. You can measure the wavelength to a millimetre, but “where is the wave?” has only the answer “all along the rope”.

## 4. The same in terms of the wave number

Often k = 2π/λ is used in place of λ. Then Δk = 2πΔλ/λ² and the relation becomes

$$
\Delta x\,\Delta k\approx 2\pi\varepsilon
$$

The wavelength has disappeared. For the best possible shape of pulse, the exact mathematics of waves gives Δx Δk = 1/2, and no pulse can do better. Unit 20 uses this form.

## 5. Worked examples

### Example A: water waves

Ten wave cycles are counted in 196 cm. So λ = 19.6 cm. With ε = 0.1,

$$
\Delta\lambda\approx\frac{\varepsilon\lambda^2}{\Delta x}=\frac{0.1\times19.6^2}{196}=0.2\ \text{cm}
$$

The result is λ = (19.6 ± 0.2) cm.

### Example B: a better measurement

How many waves must be measured to know the same wavelength to 0.05 cm? N = ελ/Δλ = 0.1 × 19.6/0.05 = 39.2, so about **40 waves**. The wave is then 7.8 m long.

### Example C: a flash of light

A flash of green light (500 nm) is 0.05 mm long. It holds N = 50 μm/0.5 μm = 100 waves. Its wavelength is uncertain by at least 0.1 × 500/100 = **0.5 nm**. A short flash can never have one pure colour.

## 6. Summary

> **Summary:** For any wave Δx Δλ ~ ελ², where ε (about 0.1) is the fraction of a cycle that cannot be judged. A short wave has a poorly known wavelength, and a wave with a sharp wavelength must be long. In terms of k = 2π/λ, Δx Δk ≈ 2πε, and never less than 1/2.
