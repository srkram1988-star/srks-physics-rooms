---
title: "Wave–Particle Duality and the de Broglie Wavelength"
date: 2026-12-27
order: 4
unit: 1
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.2 (Eqs. 5.15 – 5.17, Figs. 5.7 – 5.11, exercises 1 and 3). This note explains the ideas in my own words.

## 1. Light: a wave and a particle

**Wave.** In Young's experiment light from two slits a distance d apart gives bright fringes where the path difference is a whole number of wavelengths:

$$
d\sin\theta=n\lambda
$$

**Particle.** Planck (1900) found that hot bodies give out energy only in lumps, E = nhν. Einstein (1905) took these lumps as real particles, the **photons**, and explained the photoelectric effect:

$$
h\nu=\phi+\frac{1}{2}mv_{\max}^2
$$

Here φ is the work function of the metal. Below the frequency ν₀ = φ/h no electrons come out, however bright the light.

## 2. Matter: a particle and a wave

De Broglie (1924) turned the idea round. If waves can act as particles, particles should act as waves:

$$
\lambda=\frac{h}{p}=\frac{h}{\gamma m_0v},\qquad \gamma=\frac{1}{\sqrt{1-v^2/c^2}}
$$

The frequency follows from the total energy, ν = E/h.

An electron speeded up from rest through V volts has p²/2m = eV, so

$$
\lambda=\frac{h}{\sqrt{2meV}}=\frac{1.227}{\sqrt{V}}\ \text{nm}\qquad(V\text{ in volts})
$$

[[sim:debroglie]]

> **SRK's tip:** For electrons remember **λ = 1.227/√V nm**. At 100 V it is 0.123 nm, the size of an atom. That is why crystals can diffract electrons and why electron microscopes can see atoms.

## 3. The proof: Davisson and Germer

Davisson and Germer sent 54 eV electrons at a nickel crystal. The rows of surface atoms were 0.215 nm apart, and a strong beam came out at 50°.

- **From the experiment:** λ = d sin θ = 0.215 × sin 50° = **0.165 nm**
- **From de Broglie:** λ = 1.227/√54 = **0.167 nm**

The two agree. Electrons sent through a thin aluminium foil also give the same kind of rings as X-rays.

## 4. Why don't we see it every day? (exercise 1)

A cricket ball of 0.15 kg moving at 30 m/s has

$$
\lambda=\frac{6.63\times10^{-34}}{0.15\times30}=1.5\times10^{-34}\ \text{m}
$$

This is far smaller than a nucleus. No slit is narrow enough to show it. A wave shows itself only when it meets something of about its own size. An electron in a solid has a wavelength of a few nanometres, so **a nanostructure is just the right size to show the wave**.

## 5. Worked examples

### Example A: exercise 3, fast electrons

For a fast electron use E² = p²c² + m₀²c⁴ with kinetic energy eV. Then p²c² = (eV)² + 2(eV)m₀c², and

$$
\lambda=\frac{h}{\sqrt{2m_0eV}}\left(1+\frac{eV}{2m_0c^2}\right)^{-1/2}
$$

When eV is much less than m₀c² = 511 keV the bracket becomes 1 and we get h/√(2m₀eV) back. In a 100 kV electron microscope the simple formula gives 3.88 pm and the correct one **3.70 pm**.

### Example B: photoelectric effect

Light of 400 nm (3.10 eV) falls on potassium (φ = 2.0 eV). The fastest electrons have 3.10 − 2.0 = **1.10 eV**, so v = √(2 × 1.10 × 1.6 × 10⁻¹⁹/9.11 × 10⁻³¹) = **6.2 × 10⁵ m/s**, as in Fig. 5.8.

## 6. Summary

> **Summary:** Light and matter both show wave and particle behaviour. A particle of momentum p has wavelength λ = h/p; for an electron λ = 1.227/√V nm. Davisson and Germer measured 0.165 nm for 54 eV electrons, against 0.167 nm predicted. Electron waves are a few nanometres long or less, so they matter in nanostructures and not in everyday objects.
