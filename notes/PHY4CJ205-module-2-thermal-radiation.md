---
title: "Thermal Radiation and the Blackbody"
date: 2027-01-01
order: 6
unit: 12
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.3. This note explains the ideas in my own words.

## 1. Hot bodies shine

Every body sends out electromagnetic radiation because of its temperature. This is **thermal radiation**. At room temperature it lies in the infrared, and we do not see it. At about 800 K a body begins to glow dark red, at 1300 K it is orange, and the surface of the Sun at nearly 6000 K is white.

Let the radiation fall on a prism and measure it with a small detector at one wavelength after another. The intensity in the small interval from λ to λ + dλ is I(λ)dλ. I(λ) is called the **radiancy** or spectral intensity.

[[sim:ptheat]]

## 2. Two laws from experiment

### Stefan’s law

The total intensity over all wavelengths grows with the fourth power of the temperature:

$$
\boxed{I=\int_0^\infty I(\lambda)\,d\lambda=\sigma T^4},\qquad \sigma=5.67037\times10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}
$$

σ is the Stefan–Boltzmann constant.

### Wien’s displacement law

The peak of the curve moves to shorter wavelengths when the body gets hotter:

$$
\boxed{\lambda_{max}T=2.8978\times10^{-3}\ \text{m K}}
$$

> **SRK's tip:** T is always in **kelvin**. Twice the temperature gives 16 times the radiation and half the peak wavelength.

## 3. The blackbody

A real surface also reflects radiation from outside, and that spoils the measurement. We want a body that **absorbs everything** that falls on it and reflects nothing. This is a **blackbody**. Its radiation depends only on the temperature, not on the material.

### The best blackbody is a hole

Take a hollow box with a small hole. Light that enters the hole is reflected many times inside and is absorbed before it can find the way out. So the **hole** absorbs everything. It is the blackbody, not the box.

Keep the walls at the temperature T. The cavity is filled with electromagnetic waves, which the walls send out and absorb all the time. A little of this radiation escapes through the hole. Measuring it, we learn what goes on inside.

### Energy density and intensity

Let u(λ) be the energy per unit volume and per unit wavelength inside the cavity. The radiation moves at c in all directions. At any moment half of it moves towards the side of the hole, and the average over all slanted directions gives another factor 1/2. So

$$
\boxed{I(\lambda)=\frac c4\,u(\lambda)}
$$

The task of the theory is to find u(λ).

## 4. Physical significance

- Two bodies of quite different material have exactly the same spectrum if they are blackbodies of the same temperature. Such a universal law must come from something fundamental.
- The laws measure temperatures of things we cannot touch: furnaces, stars, the skin of a patient.
- The whole universe is filled with blackbody radiation of 2.725 K, left over from the Big Bang.

## 5. Worked examples

### Example A: peaks and temperatures

**(a)** At what wavelength does a room-temperature body (20 °C = 293 K) radiate most? λ_max = 2.898 × 10⁻³/293 = **9.89 μm**, in the infrared.

**(b)** To what temperature must it be heated so that the peak lies in the red at 650 nm? T = 2.898 × 10⁻³/650 × 10⁻⁹ = **4460 K**.

**(c)** How many times more radiation does it then send out? (4460/293)⁴ = **5.37 × 10⁴**.

### Example B: the Sun

With T = 6000 K, λ_max = **483 nm**, blue-green, near the wavelength where our eyes are most sensitive.

### Example C: the cosmic background

T = 2.7 K gives λ_max = **1.07 mm**, in the microwave range. A photon of this wavelength has 1240 eV nm/(1.07 × 10⁶ nm) = **1.2 × 10⁻³ eV**.

### Example D: a hole in a furnace

A cavity at 1650 K has a hole 1.00 mm in diameter. σT⁴ = 4.20 × 10⁵ W/m², and the area is 7.85 × 10⁻⁷ m². The power that escapes is **0.33 W**.

## 6. Summary

> **Summary:** Thermal radiation depends on the temperature. Stefan: I = σT⁴. Wien: λ_max T = 2.898 × 10⁻³ m K. A small hole in a cavity is the best blackbody, and what comes out is I(λ) = (c/4)u(λ).
