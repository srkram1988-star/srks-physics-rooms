---
title: "X-Ray and Ultraviolet Photoelectron Spectroscopies"
order: 11
unit: 22
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.6.8 (Figs. 7.43 and 7.44). This note explains the ideas in my own words.

## 1. The photoelectric effect as a tool

A photon of energy $h\nu$ enters an atom and gives all its energy to one electron, which flies out. If we know $h\nu$ and measure the kinetic energy of the electron, we know how strongly it was bound. Each element has its own binding energies. So this tells **which elements** are present, and in **which chemical state**.

- **XPS:** X-ray photons, reach inner electrons. Also called **ESCA**, electron spectroscopy for chemical analysis. Developed by K. Siegbahn (Nobel Prize 1981).
- **UPS:** ultraviolet photons, reach only valence electrons.

[[sim:nxps]]

## 2. The energy equation

For a free atom (Fig. 7.43):

$$
h\nu=E_K+E_B
$$

In a solid the electron must also leave the surface. This costs the **work function** $\phi$ (Fig. 7.44). With $E_B$ counted from the Fermi level,

$$
h\nu=E_K+E_B+\phi
$$

### Why the work function of the sample drops out

The sample and the spectrometer are joined by a wire, so their **Fermi levels are at the same height**. On its way the electron feels the small contact voltage between the two. What the spectrometer measures is the kinetic energy inside the spectrometer, and

$$
E_B=h\nu-E_K^{\text{measured}}-\phi_{\text{sp}}
$$

Only the work function $\phi_{\text{sp}}$ of the **instrument** is needed. It is found once, with a gold sample (Au 4f₇/₂ at 84.0 eV).

> **SRK's tip:** Write it as a bill. The photon pays $h\nu$. The price is $E_B$ to leave the atom and $\phi_{\text{sp}}$ to enter the instrument. The change is $E_K$.

## 3. The sources

| Source | Energy | Method |
|---|---|---|
| Al Kα | 1486.6 eV | XPS |
| Mg Kα | 1253.6 eV | XPS |
| He I | 21.2 eV | UPS |
| He II | 40.8 eV | UPS |

| | XPS | UPS |
|---|---|---|
| Electrons | inner levels and valence band | valence band only |
| Tells | elements, amounts, chemical state | filled states near the Fermi level, work function |
| Energy sharpness | about 1 eV | some meV |

## 4. The instrument

1. Photon source. 2. Sample. 3. **Energy analyser**, usually two half-spheres with a voltage between them: only electrons with one energy go round the curve. 4. Electron detector. 5. **Ultra-high vacuum**, so that electrons are not stopped and the surface stays clean.

The graph of the number of electrons against energy is called the **energy distribution curve (EDC)**.

## 5. Surface only

X-rays go in micrometres deep, but an electron loses energy after a few nanometres. Only electrons from the **top few nanometres** keep their energy and make peaks. So XPS is a surface method. For nanoparticles this is ideal: nearly all their atoms are near the surface.

## 6. A caution from the book

When the electron leaves, the other electrons move towards the hole and pull the energy down a little (**relaxation**). So the measured $E_B$ is the energy difference between the ion and the atom, not exactly the energy of the level in the undisturbed atom. It is still a true fingerprint of the element.

**Mechanics comparison.** Throw balls of equal energy at mangoes on a tree. Each mango flies off with the energy that is left after the stem is broken. Measure the speed of the mango and you know the strength of the stem.

## 7. Worked examples

### Example A: kinetic energy

Cu 2p₃/₂ has $E_B=932.7$ eV. With Al Kα and $\phi_{\text{sp}}=4.5$ eV:

$$
E_K=1486.6-932.7-4.5=549.4\ \text{eV}
$$

With Mg Kα it would be 316.4 eV. **The binding energy is the same, the kinetic energy is not.**

### Example B: name the element

With Al Kα a peak is seen at $E_K=1398.1$ eV. $E_B=1486.6-1398.1-4.5=$ **84.0 eV**: gold 4f₇/₂.

### Example C: work function by UPS

With He I (21.2 eV) the whole spectrum of gold is 16.1 eV wide, from the Fermi edge to the slowest electrons. So

$$
\phi=h\nu-W=21.2-16.1=5.1\ \text{eV}
$$

### Example D: can He I see the 4f level of gold?

No. 84 eV is much more than 21.2 eV.

## 8. Summary

> **Summary:** Photons of known energy free electrons, and $E_B=h\nu-E_K-\phi_{\text{sp}}$. XPS (Al Kα 1486.6 eV, Mg Kα 1253.6 eV) reaches inner levels and names elements and their chemical state. UPS (He I 21.2 eV, He II 40.8 eV) shows the valence band and the work function. Because the Fermi levels of sample and spectrometer agree, only the work function of the spectrometer is needed. Only the top few nanometres are seen.
