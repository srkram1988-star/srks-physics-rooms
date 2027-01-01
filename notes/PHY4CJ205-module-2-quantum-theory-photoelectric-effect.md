---
title: "The Quantum Theory of the Photoelectric Effect"
date: 2027-01-01
order: 5
unit: 11
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.2 (the quantum theory of the photoelectric effect). This note explains the ideas in my own words.

## 1. Einstein’s idea (1905)

The energy of light is not spread evenly over the wave front. It is packed in small bundles, called **quanta** or **photons**. Each photon of light with the frequency f has the energy

$$
\boxed{E=hf=\frac{hc}{\lambda}}
$$

h = 6.626 × 10⁻³⁴ J s is **Planck’s constant**. Since a photon moves at c and has no rest energy, E = pc, and its momentum is

$$
\boxed{p=\frac Ec=\frac h\lambda}
$$

> **SRK's tip:** Learn **hc = 1240 eV nm**. Then the photon energy in eV is 1240 divided by the wavelength in nm. No powers of ten, no mistakes.

## 2. Einstein’s photoelectric equation

**One photon gives all its energy to one electron.** The electron uses at least φ to leave the metal. The rest is kinetic energy. Electrons from deeper inside lose more, so this gives the largest value:

$$
\boxed{K_{max}=hf-\phi}
$$

### The cut-off

If hf is just equal to φ, the electron comes out with no energy to spare. So

$$
hf_c=\phi,\qquad \lambda_c=\frac{hc}{\phi}
$$

[[sim:ptphoto q=w l=198 V=0]]

## 3. How it explains every fact

1. **Intensity.** Brighter light has more photons, not bigger ones. There are more electrons, each with the same K_max.
2. **Frequency.** K_max rises in a straight line with f. Below f_c no photon has enough energy, and two photons practically never hit the same electron together.
3. **No delay.** The energy arrives in one piece. The first photon can already free an electron.

## 4. Millikan’s experiment

With K_max = eV_s the equation becomes

$$
V_s=\frac he\,f-\frac\phi e
$$

Plot the stopping potential against the frequency. It must be a **straight line**.

- The **slope** is h/e, the same for every metal.
- The line meets the axis at the **cut-off frequency** f_c.

Robert Millikan did not believe Einstein’s theory. For ten years he tried to prove it wrong. In 1916 his points for sodium lay on a perfect line, and the slope gave h = 6.57 × 10⁻³⁴ J s. Planck had found 6.56 × 10⁻³⁴ J s from a completely different effect, thermal radiation. Two different experiments give the **same constant**. This convinced the world.

Einstein received the Nobel Prize of 1921 for this explanation, Millikan that of 1923.

## 5. Physical significance

- Light **carries and gives up** its energy in quanta hf. This is the first evidence for the particle nature of light.
- It is the basis of photocells, light meters, solar cells, image sensors and photoelectron spectroscopy.

## 6. Worked examples

### Example A: energy and momentum of photons

**(a)** Red light of 650 nm: E = 1240/650 = **1.91 eV**, and p = E/c = **1.91 eV/c** = 1.02 × 10⁻²⁷ kg m/s.

**(b)** A photon of 2.40 eV has λ = 1240/2.40 = **517 nm** (green).

### Example B: tungsten (Calicut, April 2026)

The work function of tungsten is 4.52 eV.

**(a)** Cut-off wavelength: λ_c = 1240/4.52 = **274 nm**, in the ultraviolet.

**(b)** Largest kinetic energy for 198 nm: K_max = 1240/198 − 4.52 = 6.26 − 4.52 = **1.74 eV**.

**(c)** Stopping potential: V_s = **1.74 V**.

### Example C: h from two measurements

Light of 420 nm on sodium gives V_s = 0.65 V, light of 310 nm gives 1.69 V. Subtract the two equations, so that φ drops out:

$$
hc=\frac{e(1.69-0.65)\ \text{V}}{1/310-1/420}\ \text{nm}=\frac{1.04\ \text{eV}}{8.449\times10^{-4}\ \text{nm}^{-1}}=1231\ \text{eV nm}
$$

So h = (1231 × 10⁻⁹ m)/c = 4.11 × 10⁻¹⁵ eV s = **6.58 × 10⁻³⁴ J s**, and φ = 1231/420 − 0.65 = **2.28 eV**.

### Example D: cut-off given

A metal has λ_c = 325.6 nm and is lit with 259.8 nm. V_s = 1240(1/259.8 − 1/325.6) = 4.773 − 3.808 = **0.965 V**.

### Example E: how many photons?

A 5.0 mW laser of 633 nm gives photons of 1.96 eV = 3.14 × 10⁻¹⁹ J. So 5.0 × 10⁻³/3.14 × 10⁻¹⁹ = **1.6 × 10¹⁶ photons** leave it every second. That is why we do not notice the single grains.

## 7. Summary

> **Summary:** Light consists of photons with E = hf and p = h/λ. One photon gives its energy to one electron: K_max = eV_s = hf − φ, with the cut-off λ_c = hc/φ. The line V_s against f has the slope h/e. Millikan’s value of h agrees with Planck’s.
