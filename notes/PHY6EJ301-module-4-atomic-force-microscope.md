---
title: "Atomic Force Microscope (AFM)"
order: 7
unit: 19
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.4.2 (Figs. 7.13 to 7.15). This note explains the ideas in my own words.

## 1. Feeling instead of tunnelling

An STM needs a conducting sample. Glass, polymers and cells do not conduct. In 1985–86 Binnig, Quate and Gerber used another quantity which is always present between two bodies: **force**.

A sharp tip sits at the free end of a thin strip, the **cantilever**, for example 100 μm long, 10 μm wide and 1 μm thick. Forces from the surface bend it. A **laser beam** reflected from its back falls on a **photodiode** with two or four parts. A tiny bend moves the spot by a much larger distance (Fig. 7.14).

[[sim:nafm]]

## 2. The force between tip and sample

Two neutral atoms at a distance $R$ attract at larger distance and repel when their electron clouds overlap. The potential energy is written as

$$
U(R)=\frac{A}{R^{12}}-\frac{B}{R^{6}}
$$

- $-B/R^6$: **attraction** (van der Waals),
- $+A/R^{12}$: **repulsion** (overlap, Pauli principle).

> **Note on the book:** The names of the two terms are interchanged in the text. The term with $R^{12}$ is the repulsion. It wins at short distance, because it grows faster.

The force is $F=-dU/dR$. It is zero at the distance where $U$ is lowest.

## 3. The cantilever is a spring

For a small bend $\delta z$ Hooke's law holds:

$$
F=-K\,\delta z
$$

For a strip of length $L$, width $w$ and thickness $t$, $K=Ewt^3/4L^3$, with $E$ Young's modulus.

Its natural frequency is $\omega_0=\sqrt{K/m}$, with $m$ the effective mass.

If the force changes with the distance, the surface acts as a second spring. Write $F=F_0+(\partial F/\partial z)\,\delta z$. The effective spring constant becomes $K-\partial F/\partial z$, and the resonance moves to

$$
\omega=\sqrt{\frac{K-\partial F/\partial z}{m}}
$$

So we can measure a force **without touching**, by watching the frequency.

## 4. Three modes

| Mode | Distance | How | Good | Bad |
|---|---|---|---|---|
| **Contact** | touching, repulsion | bend kept constant by feedback | high resolution, fast | can scratch tip and sample |
| **Non-contact** | some nm above, attraction | small vibration, frequency shift | nothing is damaged | lower resolution, disturbed by a water film |
| **Tapping** | touches once in every swing (about 50 nm swing) | amplitude kept constant | high resolution and gentle; good for soft samples | slower |

> **SRK's tip:** Contact: **rub**. Non-contact: **hover**. Tapping: **knock**. For a soft sample always knock.

## 5. The tip draws itself

A tip with radius $r$ cannot enter a narrow gap, and it meets a small ball before it is above it. A ball of diameter $D$ on a flat plate looks as wide as

$$
W=2\sqrt{2\,r\,D}
$$

(both the tip and the ball are taken as round). But its **height** is measured correctly. So take the size of nanoparticles from the **height**, not from the width.

**Mechanics comparison.** Walk in the dark with a stick and tap the road. You know where the stones are without seeing them. A thick stick misses small holes.

| | STM | AFM |
|---|---|---|
| Feels | current | force |
| Sample | must conduct | any |
| In liquid | difficult | easy, good for biology |
| Atoms seen | easily | with care |

## 6. Worked examples

### Example A: spring constant

Silicon, $E=170$ GPa, strip 100 × 10 × 1 μm:

$$
K=\frac{(1.7\times10^{11})(10^{-5})(10^{-6})^3}{4(10^{-4})^3}=0.43\ \text{N/m}
$$

### Example B: bend

A force of 10 nN bends it by $10^{-8}/0.43=$ **23 nm**.

### Example C: shift of the resonance

The free frequency is 138 kHz. Near the surface $\partial F/\partial z=0.04$ N/m.

$$
f=138\sqrt{1-\frac{0.04}{0.425}}=131\ \text{kHz}
$$

A shift of 7 kHz is very easy to measure.

### Example D: width of a particle

A tip of radius 10 nm scans a ball of diameter 20 nm: $W=2\sqrt{2(10)(20)}=$ **40 nm**. The picture is twice as wide as the ball. The height is 20 nm, as it should be.

## 7. Summary

> **Summary:** The AFM measures the force between a sharp tip and any sample, conducting or not. The tip is on a cantilever, a spring with $F=-K\delta z$, and a laser and photodiode measure its bend. Contact mode uses repulsion, non-contact mode uses attraction through the shift of the resonance $\omega=\sqrt{(K-\partial F/\partial z)/m}$, and tapping mode touches only for a moment. Heights are exact, widths are enlarged by the tip.
