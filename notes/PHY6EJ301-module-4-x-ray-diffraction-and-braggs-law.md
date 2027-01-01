---
title: "X-Ray Diffraction and Bragg’s Law"
order: 8
unit: 20
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 7.5, 7.5.1, 7.5.3 and 7.5.7 (Figs. 7.18 to 7.23, 7.27, Box 7.8). This note explains the ideas in my own words.

## 1. Why X-rays?

Atoms in a crystal are about 0.2 to 0.3 nm apart. A wave shows diffraction when its wavelength is about as large as the spacing. X-rays have such wavelengths. In 1912 Laue and his co-workers sent X-rays through a crystal and saw spots on a film. This proved two things together: X-rays are waves, and crystals are regular.

## 2. Who scatters?

The electric field of the X-ray shakes an electron, and the shaking electron sends out a wave of the same frequency in all directions. This is **Thomson scattering** (Fig. 7.18). Its strength goes as $1/m^2$ with $m$ the mass of the charge. A proton is 1836 times heavier, so nuclei scatter about three million times less. **X-rays see electrons.** Heavy atoms have many electrons and scatter strongly, hydrogen hardly at all.

## 3. Bragg's law

Think of the crystal as parallel **planes** of atoms a distance $d$ apart. X-rays of wavelength $\lambda$ fall on them at the angle $\theta$ with the **planes**, and each plane reflects a little.

[[sim:nbragg]]

Two neighbouring rays travel together before the first plane and after it. Drop perpendiculars from the point on the upper plane to the two parts of the lower ray. Each of the two extra pieces (gold in the panel) is $d\sin\theta$. So the path difference is

$$
\Delta=2\,d\sin\theta
$$

The waves add up when $\Delta$ is a whole number of wavelengths:

$$
n\lambda=2\,d\sin\theta,\qquad n=1,2,3,\dots
$$

This is **Bragg's law**. The second plane adds one path difference, the third two, and so on. So if neighbours are in step, **all planes are in step**. With thousands of planes the waves cancel completely at every other angle, and the peaks are very sharp.

Two conditions follow:

- $\sin\theta\le1$, so $\lambda\le2d$. Visible light ($\lambda\approx500$ nm) can never do it.
- For one $d$ and one $\lambda$ only some angles work (Fig. 7.23).

> **SRK's tip:** In optics angles are measured from the **normal**. In Bragg's law θ is measured from the **plane**. And the detector stands at **2θ** from the direct beam. Divide by two before you use the formula.

**Mechanics comparison.** Push a swing once in every period and it goes high. Push at the wrong times and your pushes cancel. Each plane gives one push. Bragg's law says that each push comes exactly one (or two, three…) periods after the last.

## 4. The diffractometer (Fig. 7.27)

| Part | Work |
|---|---|
| X-ray tube with copper target | gives Cu Kα, 0.154 nm |
| Filter or monochromator | leaves one wavelength |
| Sample on a turning table | turns by θ |
| Detector | turns by 2θ and counts photons |

The result is a graph of intensity against $2\theta$. Each crystal has its own set of peaks, like a fingerprint. It is compared with cards of known crystals. For a cubic crystal of side $a$

$$
d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}
$$

## 5. Worked examples

### Example A: the book's numbers

$\lambda=1.5$ Å and $d=3$ Å.

$$
n=1:\ \sin\theta=\frac{1.5}{6}=0.25\Rightarrow\theta=14.5^\circ,\qquad n=2:\ \sin\theta=0.50\Rightarrow\theta=30^\circ
$$

$n=3$ gives 48.6°. For $n=4$, $\sin\theta=1$ and θ = 90°, which cannot be used. So there are **three orders**.

### Example B: gold (200)

$d=0.204$ nm with Cu Kα: $\sin\theta=0.1542/0.408=0.378$, $\theta=22.2^\circ$. The peak is at $2\theta=$ **44.4°**.

### Example C: find the side of the cube

Copper (111) is seen at $2\theta=43.3^\circ$. $d=0.1542/(2\sin21.65^\circ)=0.209$ nm and $a=\sqrt3\,d=$ **0.362 nm**.

### Example D: energy

A photon of 0.1542 nm has $1239.8/0.1542=8.04\times10^{3}$ eV, about **8 keV**.

## 6. Summary

> **Summary:** X-rays have wavelengths like the distances between atoms. Electrons scatter them (Thomson scattering, $\propto1/m^2$). Waves from parallel planes add up when $n\lambda=2d\sin\theta$, with θ measured from the plane. Diffraction needs $\lambda\le2d$. A diffractometer records intensity against 2θ, and the peaks name the crystal and give its lattice constant.
