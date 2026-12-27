---
title: "Wave Function, Wave Packets and Uncertainty"
date: 2026-12-27
order: 5
unit: 1
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, sections 5.3.3 and 5.3.4 (Eqs. 5.18 – 5.34, exercises 4 – 7). This note explains the ideas in my own words.

## 1. The wave function

The wave of a particle is described by a **wave function** ψ(**r**, t). In general it is a complex number and cannot be measured itself. What it gives is a probability:

$$
P(\mathbf{r},t)=\psi^*\psi=|\psi|^2
$$

P dx dy dz is the chance of finding the particle in the small volume dx dy dz. The particle must be somewhere, so the total is 1. This is **normalisation**:

$$
\iiint|\psi|^2\,dx\,dy\,dz=1
$$

## 2. A free particle

A beam of particles with one exact momentum is a travelling wave:

$$
\psi(x,t)=\frac{1}{\sqrt{L}}\,e^{i(kx-\omega t)}=\frac{1}{\sqrt{L}}\,e^{i(px-Et)/\hbar}
$$

with p = ħk and E = ħω. Its |ψ|² = 1/L is the same everywhere. We know the momentum exactly and know **nothing** about the position.

Its crests move at the **phase velocity** ω/k. Using E = mc² and p = mv,

$$
v_{ph}=\frac{\omega}{k}=\frac{E}{p}=\frac{c^2}{v}>c
$$

Faster than light! This breaks no law, because a crest of an endless wave carries no particle and no signal. To describe a particle that is *somewhere*, we must add waves.

## 3. Wave packets

Add two waves with slightly different k and ω:

$$
\psi=2A\cos\left(\frac{\Delta k}{2}x-\frac{\Delta\omega}{2}t\right)\cos(\bar kx-\bar\omega t)
$$

The first factor is a slow **envelope** that divides the fast wave into groups. It moves at the **group velocity**

$$
v_g=\frac{d\omega}{dk}
$$

For a free particle ħω = ħ²k²/2m, so

$$
v_g=\frac{\hbar k}{m}=\frac{p}{m}=v
$$

The envelope moves with the particle. That is the velocity that means something.

[[sim:wavepacket]]

**Mechanics comparison.** Drop a stone into a pond and watch the ring of ripples. The ring moves out at one speed while the small crests inside it move at another. The energy goes with the ring.

> **SRK's tip:** Counting energy as p²/2m, the crests move at v/2. Counting it as mc², they move at c²/v. The two differ only by a choice of zero of energy. The **group velocity is v in both cases**, which shows again that only v_g is physical.

## 4. The uncertainty principle

With two waves, neighbouring nodes of the envelope are Δx = 2π/Δk apart, so ΔxΔk = 2π and, with Δp = ħΔk, ΔxΔp = h. The best possible packet has a bell-shaped (Gaussian) spread of k. It reaches the smallest product allowed:

$$
\Delta x\,\Delta p\geq\frac{\hbar}{2}
$$

This is not a fault of our instruments. A narrow packet **needs** a wide spread of wavelengths. Try it in the panel: raise Δk and the packet gets narrower.

**What it means for nanostructures.** Squeeze an electron into a width Δx and its momentum must spread by at least ħ/(2Δx). A trapped electron can never be at rest, and the smaller the trap, the larger its energy. This is quantum confinement in one sentence.

## 5. Worked examples

### Example A: exercise 6, finding an electron to within 0.2 Å

$$
\Delta v=\frac{\hbar}{2m\,\Delta x}=\frac{1.055\times10^{-34}}{2(9.11\times10^{-31})(0.2\times10^{-10})}=2.9\times10^6\ \text{m/s}
$$

This is more than the electron's speed in hydrogen. If we see the electron that sharply, we knock it out of its orbit.

### Example B: exercise 4

From p = h/λ, Δp = hΔλ/λ². Put this in ΔxΔp ≥ h/4π to get

$$
\Delta\lambda\,\Delta x\geq\frac{\lambda^2}{4\pi}
$$

### Example C: an estimate of confinement energy

An electron held within Δx = 1 nm has p of at least about ħ/(2Δx) = 5.3 × 10⁻²⁶ kg m/s, so its kinetic energy is at least p²/2m = 1.5 × 10⁻²¹ J, or about 0.01 eV. The exact answer for a hard-walled box 1 nm wide is 0.376 eV. The estimate is only a lower limit, but it goes as 1/(size)², which is the right rule.

## 6. Summary

> **Summary:** |ψ|² is the probability density and its integral over all space is 1. A single wave has exact p and no position. A wave packet is localised and moves at v_g = dω/dk = v. The price of localisation is a spread of momentum: Δx Δp ≥ ħ/2, so a confined electron always has kinetic energy.
