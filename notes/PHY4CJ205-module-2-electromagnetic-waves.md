---
title: "Review of Electromagnetic Waves"
date: 2027-01-01
order: 1
unit: 10
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.1. This note explains the ideas in my own words.

In this module we shall see that light behaves like a stream of particles. Before that we must know exactly what the **wave** theory says, so that we can see where it fails.

## 1. The plane wave

A charge at rest has an electric field. A steady current has a magnetic field. An **accelerated** charge sends out an electromagnetic wave, in which **E** and **B** change with place and time. The simplest one is the **plane wave** that travels along z:

$$
\mathbf{E}=\mathbf{E}_0\sin(kz-\omega t),\qquad \mathbf{B}=\mathbf{B}_0\sin(kz-\omega t)
$$

- k = 2π/λ is the wave number and ω = 2πf the angular frequency.
- c = λf = ω/k.
- The direction of **E**₀ is called the **polarization**.

### How the directions and sizes are related

**E**, **B** and the direction of travel are at right angles to one another, and **E** × **B** points along the direction of travel. If **E** is along x and the wave goes along z, then **B** is along y. The sizes are related by

$$
B_0=\frac{E_0}{c}
$$

[[sim:ptwave]]

## 2. Energy carried by the wave

The flow of energy per unit area and time is the **Poynting vector**

$$
\mathbf{S}=\frac{1}{\mu_0}\,\mathbf{E}\times\mathbf{B}
$$

Put a detector of area A across the wave. It receives the power

$$
P=SA=\frac{1}{\mu_0}E_0B_0A\sin^2(kz-\omega t)=\frac{1}{\mu_0c}E_0^2A\sin^2(kz-\omega t)
$$

The power goes up and down with the frequency 2f. For visible light this is about 10¹⁵ times a second. No eye can follow this. We notice only the **average**. The average of sin² over many cycles is 1/2:

$$
\boxed{I=\frac{P_{av}}{A}=\frac{E_0^2}{2\mu_0c}}
$$

I is the **intensity**, in W/m².

## 3. Physical significance

- The intensity is proportional to the **square of the amplitude**. This is true for every kind of wave. We shall meet it again in Module 3, where the square of a matter wave gives a probability.
- In the wave picture the energy is spread **evenly and continuously** over the wave front.
- The intensity has nothing to do with the frequency. Dim blue light and bright red light differ in the energy they bring only through E₀.

Remember the last two points. The photoelectric effect contradicts both of them.

> **SRK's tip:** I ∝ E₀². If the intensity becomes 9 times larger, the field becomes only 3 times larger.

## 4. Worked examples

### Example A: sunlight

Sunlight brings about 1360 W/m² to the top of the atmosphere. The amplitude of the field is

$$
E_0=\sqrt{2\mu_0cI}=\sqrt{2(4\pi\times10^{-7})(3\times10^8)(1360)}=1.01\times10^3\ \text{V/m}
$$

and B₀ = E₀/c = **3.4 × 10⁻⁶ T**, much weaker than the field of the Earth.

### Example B: a laser pointer

A beam of 1.0 mW has a cross-section of 4.0 mm². I = 10⁻³/(4.0 × 10⁻⁶) = **250 W/m²** and E₀ = √(2μ₀cI) = **434 V/m**.

### Example C: power on a detector

A wave with E₀ = 600 V/m falls on a plate of 4.0 cm². I = 600²/(2μ₀c) = 478 W/m², and the plate receives 478 × 4.0 × 10⁻⁴ = **0.19 W**.

## 5. Summary

> **Summary:** In a plane wave E and B are at right angles to each other and to the direction of travel, and B₀ = E₀/c. The Poynting vector S = E × B/μ₀ gives the flow of energy. The average intensity is I = E₀²/2μ₀c, proportional to the square of the amplitude and independent of the frequency.
