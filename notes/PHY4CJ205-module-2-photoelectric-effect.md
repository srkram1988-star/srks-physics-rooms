---
title: "The Photoelectric Effect: Experiment Against the Wave Theory"
date: 2027-01-01
order: 4
unit: 11
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.2. This note explains the ideas in my own words.

## 1. The effect

When light falls on a clean metal surface, electrons can come out. This is the **photoelectric effect**, and the electrons are called **photoelectrons**. Heinrich Hertz noticed it in 1887, just when he was proving that light is an electromagnetic wave.

An electron is bound to the metal. The least energy that is needed to free it is the **work function** φ of the metal.

| Metal | φ (eV) |
|---|---|
| Sodium Na | 2.28 |
| Cobalt Co | 3.90 |
| Aluminium Al | 4.08 |
| Lead Pb | 4.14 |
| Zinc Zn | 4.31 |
| Copper Cu | 4.70 |
| Silver Ag | 4.73 |
| Platinum Pt | 6.35 |

## 2. The experiment

Light falls on the **emitter** E in an evacuated tube. The electrons fly to the **collector** C and give a current i. A variable potential V is put between C and E.

- If V is **positive**, all electrons are collected. The current is constant (saturation) and measures the **number** of electrons per second.
- If V is **negative**, it pushes electrons back. Only the faster ones arrive. At the **stopping potential** V_s even the fastest just fail, and the current is zero.

The fastest electron loses all its kinetic energy in climbing against V_s:

$$
\boxed{K_{max}=eV_s}
$$

So V_s measures the largest kinetic energy.

[[sim:ptphoto]]

## 3. What the wave theory predicts

In the wave picture the electric field shakes an electron until it has enough energy to escape.

1. **Brighter light → faster electrons.** A larger E₀ means a larger force. K_max should grow with the intensity.
2. **Any colour will do.** If the light is bright enough, electrons should come out at every wavelength.
3. **There should be a delay.** In dim light an atom must collect energy for a while.

### How long is the delay?

A beam of 120 W/m² falls on sodium (φ = 2.3 eV). Let the electron collect all the energy that falls on one atom of radius 0.10 nm:

$$
A=\pi(0.10\times10^{-9})^2=3.1\times10^{-20}\ \text{m}^2,\qquad \Delta t=\frac{\phi}{IA}=\frac{(2.3)(1.6\times10^{-19})}{(120)(3.1\times10^{-20})}=0.10\ \text{s}
$$

Such a delay would be easy to measure.

## 4. What the experiment shows

1. K_max **does not depend on the intensity**. Light twice as bright gives twice as many electrons, but V_s stays the same.
2. K_max **depends on the frequency**. There is a **cut-off wavelength** λ_c. Above it no electrons come out, however bright the light is.
3. Electrons come out **at once**, within about 10⁻⁹ s, even in very dim light.

| Question | Wave theory | Experiment |
|---|---|---|
| K_max and intensity | grows | no change |
| K_max and frequency | no clear connection | rises linearly |
| Lowest frequency | none | a sharp cut-off |
| Delay | up to seconds | none seen |

The wave theory fails in **every** point, except that more light gives more current.

> **SRK's tip:** In the exam write the three predictions and the three results side by side. This table is the heart of the answer.

## 5. Physical significance

The wave theory explains interference perfectly and fails completely here. Something in light must come in **lumps**. Einstein said what the lumps are (next note).

## 6. Worked examples

### Example A: from V_s to speed

The stopping potential is 1.30 V. Then K_max = 1.30 eV, and for the electron v = √(2K/m) = c√(2(1.30)/(511 000)) = **6.8 × 10⁵ m/s**. Relativity is not needed.

### Example B: dimmer light

With 1.2 × 10⁻³ W/m² the delay of the wave theory would be 0.10 s × 10⁵ = **10⁴ s**, nearly three hours. In the laboratory the electrons come at once.

### Example C: number of electrons

A saturation current of 3.2 nA means 3.2 × 10⁻⁹/1.6 × 10⁻¹⁹ = **2.0 × 10¹⁰ electrons** per second.

## 7. Summary

> **Summary:** Light can free electrons from a metal. K_max = eV_s does not depend on the intensity, rises with the frequency, and is zero below a cut-off frequency. The electrons come out without delay. The wave theory cannot explain any of these facts.
