---
title: "Microwave Synthesis"
order: 12
unit: 14
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 4.11. This note explains the ideas in my own words.

## 1. The kitchen oven in the laboratory

A hot plate heats the glass first, then the liquid near the glass, and the middle last. **Microwaves** go through the glass and heat the liquid **directly, everywhere at once**. Reactions which need hours on a hot plate are finished in minutes, and the particles are more alike. Chemists have used this since 1986.

Microwaves have frequencies from 300 MHz to 300 000 MHz (wavelength 1 m to 1 mm). Ovens use **2.45 GHz**, $\lambda=12.2$ cm.

[[sim:nmicro]]

## 2. How do microwaves heat?

Two ways:

1. **Turning of dipoles.** A water molecule is an electric dipole. The electric field changes its direction 4.9 × 10⁹ times a second, and the molecule tries to follow. It rubs against its neighbours and always lags a little. Energy of the field becomes heat.
2. **Motion of ions.** Dissolved ions are pushed to and fro and give their energy to the liquid by collisions.

The power taken by unit volume is

$$
P=2\pi f\,\varepsilon_0\,\varepsilon''\,E_{\text{rms}}^2
$$

where $\varepsilon''$ is the **loss factor**. It is large for water and ethylene glycol, and nearly zero for hexane, Teflon and glass. Non-polar liquids do not get hot.

> **SRK's tip:** Microwaves do **not** break bonds. The energy of one photon of 2.45 GHz is only $10^{-5}$ eV, and a bond needs some eV. They only **heat**, but they heat the right place.

## 3. Hot spots and cold spots

Waves reflected from the walls of the oven make **standing waves**. At the loops the liquid is hot and at the nodes cold. Loops are half a wavelength apart, 6.1 cm.

| Oven | Field | Use |
|---|---|---|
| **Multimode** (kitchen type) | many standing waves; a turning plate smooths them | many vessels |
| **Single mode** | one standing wave; the sample stands at the loop | small samples, repeatable |

The wave also becomes weaker inside the liquid. In water at room temperature the power falls to 37 % in a little less than 2 cm. A large pot is not heated evenly.

## 4. Why are the particles more alike?

- The whole liquid reaches the reaction temperature together, so the nuclei form **at the same time**.
- They then grow for the same time and have nearly the same size.
- On a hot plate nuclei form first at the wall, and there are old and new particles together.

Metals (Ag, Au), oxides, and sulphides such as CdS and ZnS are made in this way. Ethylene glycol is a favourite liquid, because it takes up microwaves well and also reduces metal salts.

| | Hot plate | Microwave |
|---|---|---|
| Heat enters | through the wall | in the whole volume |
| Time | hours | minutes |
| Hottest place | wall | liquid at the loops |
| Liquids | any | polar ones |

**Mechanics comparison.** Push a child on a swing in thick honey. The swing never keeps up with you, and your work warms the honey. The dipoles are the swing, the other molecules are the honey.

## 5. Worked examples

### Example A: energy of the photon

$E=hf=6.63\times10^{-34}\times2.45\times10^{9}=1.62\times10^{-24}$ J = **1.0 × 10⁻⁵ eV**. At room temperature $kT=0.026$ eV, 2500 times more.

### Example B: time to boil

100 mL of water takes 560 W from an 800 W oven. To go from 25 to 100 °C it needs $0.1\times4186\times75=31.4$ kJ. Time: 31 400/560 = **56 s**.

### Example C: heating inside

For water $\varepsilon''\approx10$ at 2.45 GHz. With $E_{\text{rms}}=1000$ V/m

$$
P=2\pi(2.45\times10^{9})(8.85\times10^{-12})(10)(10^{3})^2=1.4\times10^{6}\ \text{W/m}^3
$$

That is 1.4 W in each cm³, and the water warms by about **0.33 °C each second**.

## 6. Summary

> **Summary:** Microwaves (300 MHz to 300 GHz, usually 2.45 GHz) heat polar liquids from inside by turning dipoles and moving ions. Heating is quick and nuclei form together, so the particles are small and alike, and the reaction takes minutes. Standing waves make hot and cold spots. A single-mode oven puts the sample at the loop. The photons are far too weak to break bonds.
