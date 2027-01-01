---
title: "Ion Beam Techniques: Ion Implantation"
order: 7
unit: 12
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 3.7. This note explains the ideas in my own words.

## 1. Shooting atoms into a solid

In sputtering the ions are slow and the target loses atoms. Give the ions much more energy and they go **into** the solid and stay there. This is **ion implantation**. It puts a chosen number of chosen atoms at a chosen depth, even in a solid in which they do not dissolve.

| Ion energy | What happens |
|---|---|
| below about 200 eV | ions land softly and build a film |
| a few hundred eV to some keV | sputtering |
| some keV to hundreds of keV | implantation |
| MeV and more (swift heavy ions) | ions pass deep and change the material along their track |

## 2. The instrument

1. **Ion source:** a gas or vapour is ionised.
2. **Extraction and first acceleration.**
3. **Mass analyser:** a magnet bends the beam. Only ions with the right $m/q$ pass the slit, since $r=mv/qB$.
4. **Accelerator:** sets the final energy. For MeV energies a **pelletron** is used.
5. **Scanner and target chamber,** in high vacuum.

[[sim:nimplant]]

## 3. Where do the ions stop?

An ion loses energy in two ways: by hitting nuclei (**nuclear stopping**, important at low energy) and by pulling on electrons (**electronic stopping**, important at high energy). Each ion has different collisions, so the depths are spread. The distribution is close to a Gaussian:

$$
C(x)=\frac{D}{\sqrt{2\pi}\,\Delta R_p}\;\exp\!\left[-\frac{(x-R_p)^2}{2\,\Delta R_p^{\,2}}\right]
$$

| Symbol | Name |
|---|---|
| $D$ | dose: ions per unit area |
| $R_p$ | projected range: average depth |
| $\Delta R_p$ | straggle: spread of the depth |

The highest concentration is $C_{\max}=D/(\sqrt{2\pi}\,\Delta R_p)$ at the depth $R_p$. The dose follows from the beam current $I$, the time $t$ and the area $A$:

$$
D=\frac{I\,t}{q\,A}
$$

> **SRK's tip:** Two knobs, two results. **Energy** decides the **depth**. **Current × time** decides the **number**. They do not disturb each other.

## 4. How do nanoparticles form?

Implant more atoms than the solid can dissolve. Then heat the sample (**annealing**):

- the damage made by the ions is repaired;
- the implanted atoms diffuse, meet and join into nanoparticles below the surface.

The particles are protected inside the solid, for example gold or silver in glass. Two kinds of ions, one after another, can give compound particles. Ions can also **dope** nanoparticles which are already there. Beams of swift heavy ions of MeV energy can make particles along their track or change the shape and size of old ones.

**Mechanics comparison.** Fire bullets into a sand bag. Faster bullets go deeper, but they do not all stop at the same place, because each meets the grains differently. Annealing is like shaking the bag afterwards so that the bullets gather in groups.

| Good | Bad |
|---|---|
| exact dose and depth | costly machine |
| any element in any solid | the crystal is damaged and must be annealed |
| works at low temperature | only a thin layer, small area |

## 5. Worked examples

### Example A: time for a dose

A beam of 1 μA of single charged ions covers 1 cm². For $D=10^{15}$ ions/cm²

$$
t=\frac{DqA}{I}=\frac{10^{15}\times1.6\times10^{-19}\times1}{10^{-6}}=160\ \text{s}
$$

### Example B: highest concentration

$D=10^{16}$ /cm² and $\Delta R_p=20$ nm give

$$
C_{\max}=\frac{10^{16}}{2.507\times2\times10^{-6}}=2.0\times10^{21}\ \text{per cm}^3
$$

Glass has $6.6\times10^{22}$ atoms in 1 cm³, so this is **3 %** of the atoms. It is far more than gold can dissolve in glass, and particles form on heating.

### Example C: number of particles

If all $10^{16}$ gold atoms join into balls 5 nm wide, each with about 3900 atoms, there are $2.6\times10^{12}$ particles under each cm².

### Example D: speed of the ion

An Ar⁺ ion of 100 keV: $v=\sqrt{2E/m}=\sqrt{3.2\times10^{-14}/6.64\times10^{-26}}=6.9\times10^{5}$ m/s. It crosses 100 nm in about 10⁻¹³ s.

## 6. Summary

> **Summary:** Ion implantation drives ions of keV to hundreds of keV into a solid. Their depth distribution is nearly a Gaussian with range $R_p$ and straggle $\Delta R_p$. Energy fixes the depth, and current × time fixes the dose. Annealing repairs the damage and lets the extra atoms join into buried nanoparticles. Swift heavy ions of MeV energy can also form or reshape nanoparticles.
