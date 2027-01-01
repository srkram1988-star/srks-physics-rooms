---
title: "Confocal Microscope"
order: 2
unit: 16
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.2.2 (Fig. 7.4). This note explains the ideas in my own words.

## 1. The trouble with thick samples

In an ordinary microscope the whole sample is lit. We focus on one layer, but light from the layers above and below also enters the lens and covers the picture with haze. The **confocal microscope** removes this haze by looking at **one point at a time**.

## 2. How it works (Fig. 7.4)

1. A **point source** (a laser, or light through a tiny hole) is focused on one point of the sample.
2. The objective makes an image of this point on a **point detector**: a detector behind a small hole, the **pinhole**.
3. Light from the point in focus passes through the pinhole.
4. Light from another depth is not in focus at the pinhole. It is spread over a wide disc there, and nearly all of it is stopped.
5. The sample or the beam is moved point by point and line by line (**raster scan**), and a computer puts the picture together.

The source, the lit point and the detector are all at focus together. This is the meaning of the word *confocal*.

[[sim:nconfocal]]

**What to see.** Choose "no pinhole" and every bead is seen, most of them as haze. With the pinhole only the beads at one depth stay. Open the pinhole slowly and the haze returns.

## 3. Optical sections

Each scan gives a picture of one thin layer, an **optical section**, although nothing is cut. Move the focus down step by step and put the pictures together. The result is a **three-dimensional** picture of the sample.

The thickness of one section, for a small pinhole, is roughly

$$
\Delta z\approx\frac{1.4\,n\,\lambda}{NA^2}
$$

The sideways resolution is also a little better than in an ordinary microscope, by up to a factor 1.4 when the pinhole is very small. The book says it in this way: the resolution improves because the **field of view is limited**.

> **SRK's tip:** The pinhole does not make the picture brighter or larger. It **throws away** light. Its gift is the clean picture of one depth.

## 4. How large should the pinhole be?

As large as the image of a point, the Airy disc, whose radius at the pinhole is

$$
r=\frac{0.61\,\lambda}{NA}\times M
$$

Smaller: we lose light and the picture is noisy. Larger: light from other depths enters.

## 5. Two types

| Type | Light is collected | Use |
|---|---|---|
| **Transmission** | below the sample | thin, clear samples (Fig. 7.4) |
| **Reflection** | by the same lens that lights the sample | solids, and fluorescent samples in biology |

| | Ordinary | Confocal |
|---|---|---|
| Lit at one time | whole field | one point |
| Picture | at once, by eye | built by scanning |
| Haze | yes, in thick samples | removed |
| Depth information | poor | 3D picture |
| Speed | quick | slow |
| Limit by wavelength | yes | **yes, still** |

**Mechanics comparison.** You want to weigh one child in a playing group. On a big platform you weigh all. With a platform just large enough for one child you weigh one at a time, in turn. The pinhole is the small platform.

## 6. Worked examples

### Example A: size of the pinhole

$\lambda=488$ nm, $NA=1.4$, $M=63$.

$$
r=\frac{0.61\times0.488}{1.4}\times63=13.4\ \mu\text{m}
$$

A hole about 27 μm wide is right.

### Example B: thickness of a section

The same lens with oil, $n=1.515$: $\Delta z\approx1.4(1.515)(0.488)/1.96=0.53\ \mu$m. A cell 10 μm thick is covered by about 20 sections.

### Example C: time for a picture

512 × 512 points at 2 μs each: 262 144 × 2 μs = **0.52 s**. Fifty sections need 26 s.

## 7. Summary

> **Summary:** A confocal microscope lights one point and detects one point through a pinhole. Light from other depths is stopped, so each scan gives a clean optical section, and many sections give a 3D picture. The pinhole should be as large as the image of a point. Scanning makes it slower, and the wavelength of light still sets the final limit.
