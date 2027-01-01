---
title: "Laser Vaporization (Ablation)"
order: 4
unit: 11
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 3.3.3 (Fig. 3.8, Table 3.1). This note explains the ideas in my own words.

## 1. The idea

Short and strong pulses of laser light fall on a solid **target** in a chamber. Each pulse turns a thin skin of the target into a hot cloud of atoms, ions and clusters, called the **plume**. An inert or a reactive gas in the chamber cools the plume, and clusters form and grow in it. They collect on a cooled substrate.

[[sim:nablate]]

**What to see.** Raise the gas pressure and the plume becomes short and the particles larger. Lower the energy of the pulse below a threshold and nothing comes off.

## 2. Why ultraviolet light?

A metal mirror reflects visible and infrared light very well. That energy is lost. Ultraviolet light is reflected much less. It is absorbed in a layer some tens of nanometres thick, which boils away at once.

So the usual lasers are **excimer lasers**. A mixture of a noble gas and a halogen forms a short-lived molecule, and the molecule gives an ultraviolet photon.

| Excimer | F₂ | ArF | KrCl | KrF | XeCl | XeF |
|---|---|---|---|---|---|---|
| Wavelength (nm) | 157 | 193 | 222 | 249 | 308 | 350 |
| Photon energy (eV) | 7.9 | 6.4 | 5.6 | 5.0 | 4.0 | 3.5 |

$$
E_{\text{photon}}\,(\text{eV})=\frac{hc}{\lambda}=\frac{1240}{\lambda\,(\text{nm})}
$$

> **SRK's tip:** The name *excimer* is short for *excited dimer*. The molecule KrF exists only in the excited state. After giving its photon it falls apart. So there are never any molecules in the lower state, and the population is always inverted.

## 3. The energy of one pulse

Two quantities describe a pulse of energy $E$ on a spot of area $A$ lasting a time $\tau$:

$$
F=\frac{E}{A}\ \ (\text{fluence}),\qquad I=\frac{E}{A\,\tau}\ \ (\text{intensity})
$$

If a fraction $1-R$ is absorbed and a mass needs the energy $q$ per kilogram to be heated and vaporised, a simple upper limit for the mass removed by one pulse is

$$
m_{\max}=\frac{(1-R)\,E}{q}
$$

The pulse is so short that the heat has no time to flow into the rest of the target. This is the main gain of ablation: **all the elements of the target leave together**. The film or particle keeps the composition of the target, which simple heating cannot do with an alloy.

## 4. What is it used for?

- Nanoparticles of metals, oxides and nitrides.
- **Single-wall carbon nanotubes:** a graphite target with a little metal catalyst is ablated in a hot tube (section 3.3.3 mentions this as one of the best ways to make them).
- Thin films of complicated oxides, such as superconductors.

| | Simple evaporation | Laser ablation |
|---|---|---|
| Heats | whole source | a thin skin |
| Source holder | may dirty the film | stays cold |
| Alloys and compounds | composition changes | composition is kept |
| Amount made | larger | small |
| Trouble | melting of the holder | droplets thrown from the melt |

**Mechanics comparison.** Press a nail slowly against wood and nothing happens. Hit it with a hammer and it goes in. The energy may be the same, but the hammer gives it in a millisecond. In ablation the time is a few nanoseconds.

## 5. Worked examples

### Example A: power of a pulse

A KrF pulse of 200 mJ and 20 ns is focused on 4 mm².

$$
F=\frac{0.2}{0.04}=5\ \text{J/cm}^2,\qquad P=\frac{0.2}{20\times10^{-9}}=10\ \text{MW},\qquad I=2.5\times10^{8}\ \text{W/cm}^2
$$

The average power at 10 pulses per second is only 2 W.

### Example B: number of photons

Each photon has 1240/249 = 4.98 eV. The pulse holds $0.2/(4.98\times1.6\times10^{-19})=2.5\times10^{17}$ photons.

### Example C: mass removed

Half of the pulse is absorbed by copper, which needs about 5.9 MJ/kg to be heated and vaporised. So at most $0.1/(5.9\times10^{6})=1.7\times10^{-8}$ kg = **17 μg** leaves in one pulse. Real pulses remove less.

## 6. Summary

> **Summary:** In laser ablation ultraviolet pulses, usually from an excimer laser, turn the skin of a target into a plume. Gas in the chamber cools the plume and nanoparticles form. Ultraviolet is used because metals reflect visible and infrared light. The target keeps its composition in the product, the holder stays cold, and single-wall carbon nanotubes can be made. The amounts are small.
