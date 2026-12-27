---
title: "De Broglie’s Hypothesis"
date: 2026-12-27
order: 1
unit: 16
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.1. This note explains the ideas in my own words.

## 1. The idea

Module II showed that light, which we thought was a wave, also behaves like a stream of particles. In 1924 Louis de Broglie asked the opposite question. **Do particles, such as electrons, also behave like waves?** Nature is often symmetric, so he proposed that every moving object has a wave connected with it.

For a photon, E = hf and p = h/λ. De Broglie used the same two relations for everything that moves:

$$
\lambda=\frac{h}{p},\qquad f=\frac{E}{h}
$$

This λ is the **de Broglie wavelength**. On the left of λ = h/p is a wave property. On the right is a particle property. Planck’s constant h = 6.626 × 10⁻³⁴ J s joins them.

## 2. Physical significance

- The wavelength is fixed by the **momentum**, not by the kind of particle. An electron, a neutron and a photon with equal momentum have equal wavelengths.
- More momentum means a shorter wavelength.
- h is very small. So the wavelength of a large body is far too small to notice, and the wave nature shows only for tiny things.

> **SRK's tip:** A wave shows itself (by diffraction or interference) only when it meets an opening or an obstacle of about its own size. Always compare λ with the **size of the thing it passes through**.

[[sim:debroglie]]

## 3. Useful forms

For a particle of kinetic energy K much smaller than mc², p = √(2mK). A charge q accelerated from rest through V volts has K = qV. So

$$
\lambda=\frac{h}{\sqrt{2mK}}=\frac{h}{\sqrt{2mqV}}
$$

For electrons, putting in the numbers gives λ = **1.226/√V nm**, with V in volts.

If K is not small compared with mc² (0.511 MeV for the electron, 938 MeV for the proton), use the relativistic momentum:

$$
pc=\sqrt{K^2+2K\,mc^2},\qquad \lambda=\frac{hc}{pc},\qquad hc=1240\ \text{eV nm}
$$

| Moving object | λ | Compare with |
|---|---|---|
| Car, 1000 kg at 100 m/s | 6.6 × 10⁻³⁹ m | nothing is this small |
| Bullet, 10 g at 500 m/s | 1.3 × 10⁻³⁴ m | nothing is this small |
| Smoke particle, 10⁻⁹ g at 1 cm/s | 6.6 × 10⁻²⁰ m | far smaller than a nucleus |
| Electron of 1 eV | 1.2 nm | a few atoms |
| Electron of 100 MeV | 12 fm | a nucleus |

So electrons of a few eV can show atoms, and electrons of 100 MeV can show nuclei. No experiment can show the wave of a bullet.

**Mechanics comparison.** Throw a ball through a doorway and it goes straight on. A water wave that enters the same doorway spreads out on the other side, because its wavelength is about the size of the door. The ball also has a wavelength, but it is about 10³⁴ times smaller than the door, so its spreading can never be seen. Newton’s mechanics is safe for balls.

## 4. What is waving?

De Broglie’s relation does not tell us what the wave is made of. It is not a wave of matter spread through space, and the electron does not wiggle like a snake. In Unit 21 we shall see that the wave tells us the **probability** of finding the particle.

## 5. Worked examples

### Example A: electron through 100 V

λ = 1.226/√100 = **0.123 nm**. This is about the spacing of atoms in a crystal, so a crystal should diffract these electrons. The next note shows that it does.

### Example B: thermal neutron

A neutron in a room at 300 K has K = (3/2)k_BT = 0.0388 eV. With mc² = 939.6 MeV,

$$
\lambda=\frac{hc}{\sqrt{2mc^2K}}=\frac{1240\ \text{eV nm}}{\sqrt{2(939.6\times10^{6})(0.0388)}\ \text{eV}}=0.145\ \text{nm}
$$

Slow neutrons also suit crystals.

### Example C: electron, proton and alpha of the same energy

λ ∝ 1/√m at the same K. The proton is 1836 times heavier than the electron, so its wavelength is √1836 = **42.8 times shorter**. The alpha has 4 times the proton mass, so its wavelength is half that of the proton.

### Example D: a fast electron

For K = 100 MeV, K is much larger than mc², so pc ≈ K and λ = 1240 eV nm/10⁸ eV = 1.24 × 10⁻⁵ nm = **12 fm**. The formula h/√(2mK) would give 123 fm, ten times too much.

> **SRK's tip:** Check K against mc² **before** choosing the formula. For electrons above about 20 keV the simple formula is already 1 % wrong.

## 6. Summary

> **Summary:** Every moving particle has a wavelength λ = h/p and a frequency f = E/h. For slow particles λ = h/√(2mK); for electrons λ = 1.226/√V nm. The wave shows only when λ is about the size of the opening. That happens for electrons, atoms and neutrons, not for everyday objects.
