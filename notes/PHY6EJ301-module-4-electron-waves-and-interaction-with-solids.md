---
title: "Electron Waves and Their Interaction with a Solid"
order: 3
unit: 17
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.3 (Table 7.1, Fig. 7.5). This note explains the ideas in my own words.

## 1. Why electrons?

The resolution of light stops near 200 nm because of the wavelength. De Broglie's relation gives a wave to every particle:

$$
\lambda=\frac{h}{mv}
$$

An electron accelerated through $V$ volts has $\tfrac12mv^2=eV$, so $mv=\sqrt{2meV}$ and

$$
\lambda=\frac{h}{\sqrt{2meV}}=\frac{1.226}{\sqrt{V}}\ \text{nm}
$$

with $V$ in volts. Fast electrons move at a good part of the speed of light. Relativity changes the formula a little:

$$
\lambda=\frac{h}{\sqrt{2meV\left(1+\dfrac{eV}{2mc^2}\right)}}
$$

| V (kV) | 20 | 50 | 80 | 100 |
|---|---|---|---|---|
| simple formula (nm) | 0.0087 | 0.0055 | 0.0043 | 0.0039 |
| relativistic (nm), as Table 7.1 | 0.0086 | 0.0054 | 0.0042 | 0.0037 |

These wavelengths are smaller than an atom. Electrons have two more gifts: they carry charge, so **coils and electric plates can bend and focus them**, and they are easy to produce.

> **SRK's tip:** Remember one number: **100 kV gives about 0.004 nm**. Four times the voltage halves the wavelength.

Electrons are stopped by air, so every electron microscope needs a **vacuum**.

## 2. What happens when electrons enter a solid? (Fig. 7.5)

A fast electron meets nuclei and electrons of the solid. It is turned aside many times and slowly loses energy. Different signals come out, and each tells something else.

| Signal | Origin | What it tells |
|---|---|---|
| **Back-scattered electrons** | beam electrons turned round by nuclei; high energy | heavy or light atoms |
| **Secondary electrons** | knocked out of the solid; below 50 eV; from the top few nm | shape of the surface |
| **Auger electrons** | inner hole filled, energy given to another electron | elements at the surface |
| **X-rays** | inner hole filled, energy given as a photon | elements (EDAX) |
| **Light** (cathodoluminescence) | electron and hole meet | gap, defects |
| **Transmitted and diffracted electrons** | pass through a thin sample | TEM image and diffraction |

[[sim:nebeam]]

**What to see.** In carbon the electrons go deep. In gold they turn back soon. At low energy they stay near the surface.

## 3. The drop under the surface

The region in which the electrons wander is often drawn as a **drop**. Its depth is roughly the range given by Kanaya and Okayama:

$$
R\approx\frac{0.0276\,A\,E^{1.67}}{Z^{0.89}\,\rho}\ \mu\text{m}
$$

with $A$ in g/mol, $E$ in keV and $\rho$ in g/cm³. (This formula is not in the book. It is the usual estimate.)

So although the wavelength is some picometres, X-rays come from a region of a micrometre. **The wavelength is not the limit of a scanning microscope. The size of the region that gives the signal is.**

**Mechanics comparison.** Roll a marble into a field of pegs. Each peg turns it a little. Few light pegs: it goes far. Many heavy pegs: it comes back. The path is different each time, but the average shape is always the same.

## 4. Worked examples

### Example A: wavelength at 20 kV

$$
\lambda=\frac{1.226}{\sqrt{20000}}=0.00867\ \text{nm}
$$

The relativistic factor is $1/\sqrt{1+20/1022}=0.990$, so the exact value is 0.00859 nm.

### Example B: speed at 100 kV

$\gamma=1+\dfrac{100}{511}=1.196$ and $v/c=\sqrt{1-1/\gamma^2}=0.548$. The electron moves at more than half the speed of light.

### Example C: depth in silicon

$E=15$ keV, $A=28.09$, $Z=14$, $\rho=2.33$:

$$
R=\frac{0.0276(28.09)(15)^{1.67}}{14^{0.89}(2.33)}\approx2.9\ \mu\text{m}
$$

In gold the same electrons go only about 0.5 μm.

## 5. Summary

> **Summary:** Electrons accelerated by $V$ volts have $\lambda=1.226/\sqrt V$ nm, 0.0037 nm at 100 kV after the relativistic correction. They can be focused with coils. In a solid they scatter many times and give back-scattered, secondary and Auger electrons, X-rays and light. In a thin sample many pass through. Each signal is used by a different instrument.
