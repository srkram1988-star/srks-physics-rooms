---
title: "Experimental Evidence: Particle Diffraction"
date: 2026-12-27
order: 2
unit: 17
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.2 (particle diffraction experiments). This note explains the ideas in my own words.

Diffraction is the test for a wave. If λ = h/p is right, electrons, protons and neutrons must give diffraction patterns, and the wavelength read from the pattern must equal h/p.

## 1. Davisson and Germer (1927)

Electrons were accelerated through V volts and sent straight onto a **nickel crystal**. A movable detector counted the electrons that came back at each angle φ. With V = 54 V there was a strong peak at φ = 50°.

[[sim:debroglie m=dg]]

**Analysis.** The rows of atoms on the surface act like a diffraction grating of spacing d = 0.215 nm. Waves from neighbouring rows add up when

$$
d\sin\phi=n\lambda
$$

With n = 1, λ = 0.215 × sin 50° = **0.165 nm**. De Broglie’s formula for 54 V electrons gives λ = 1.226/√54 = **0.167 nm**. The two agree within about 1 %.

When the voltage was changed, the peak moved to a new angle, and the wavelengths agreed again. One lucky number proves little. Agreement at every voltage is strong evidence.

> **SRK's tip:** Remember the three numbers **54 V, 50°, 0.165 nm**. They are asked again and again.

## 2. G. P. Thomson (1927)

Thomson sent faster electrons, of many keV, through a thin metal foil. A foil is made of a great many tiny crystals pointing in all directions. For every direction some of them are at the right angle, so the pattern is a set of **rings**, just like the X-ray powder pattern. A single crystal gives **spots**.

[[sim:ringdiff]]

For a ring of radius r on a screen at distance L, the total bending angle is 2θ with 2d sin θ = λ. For small angles

$$
r\approx\frac{L\lambda}{d}
$$

So r falls as 1/√V. J. J. Thomson was given the Nobel Prize for showing that the electron is a particle. His son G. P. Thomson shared one with Davisson for showing that it is a wave. Both were right.

## 3. Neutrons, protons and other particles

- **Neutrons.** Slow neutrons from a reactor have λ of about 0.1 nm. They give Laue spots from crystals just like X-rays. They pass easily through heavy atoms and are scattered well by hydrogen, so they show things that X-rays miss.
- **Protons on nuclei.** Protons of 1 GeV have λ = 0.73 fm, smaller than a nucleus. A nucleus acts as a small round disc and gives a diffraction pattern with a bright middle and dark rings. The first minimum is at

$$
\sin\theta=\frac{1.22\,\lambda}{D}
$$

where D is the diameter of the nucleus. So the pattern measures the size of the nucleus.
- Whole atoms and molecules also give diffraction patterns.

**Mechanics comparison.** Stand behind a pole in a pond and watch waves come past. Long waves bend round the pole as if it were not there. Short ripples leave a clear shadow with a pattern at its edge, and from that pattern you could work out the width of the pole. Fast protons are the short ripples, and the nucleus is the pole.

## 4. Three pieces of evidence, side by side

| Experiment | Particle | Target | What is seen |
|---|---|---|---|
| Davisson–Germer | electrons, 54 eV | nickel crystal | peak at 50° |
| G. P. Thomson | electrons, keV | thin foil | rings |
| Neutron diffraction | slow neutrons | crystal | Laue spots |
| Proton scattering | protons, 1 GeV | nuclei | bright centre, dark rings |

Double-slit experiments, in the next note, are the most direct evidence of all.

## 5. Worked examples

### Example A: where is the peak at 65 V?

λ = 1.226/√65 = 0.152 nm. sin φ = 0.152/0.215 = 0.707, so φ = **45°**. A higher voltage moves the peak to a smaller angle.

### Example B: a ring from gold

Electrons of 20 keV have λ = 8.59 pm (relativistic). For the gold planes with d = 0.2355 nm and a screen at L = 20 cm, r = 200 mm × 0.00859/0.2355 = **7.3 mm**.

### Example C: the size of the oxygen nucleus

Protons of 1 GeV have pc = √(1000² + 2 × 1000 × 938.3) = 1696 MeV, so λ = 1240 MeV fm/1696 MeV = **0.73 fm**. An oxygen nucleus of radius 3 fm has D = 6 fm. Then sin θ = 1.22 × 0.73/6 = 0.149, so the first dark ring is at **8.5°**.

## 6. Summary

> **Summary:** Electrons reflected from a nickel crystal give a peak at 50° for 54 V, so λ = 0.165 nm, and h/p gives 0.167 nm. Thin foils give rings with r ≈ Lλ/d. Neutrons, protons, atoms and molecules are diffracted too. In every case the measured wavelength is h/p.
