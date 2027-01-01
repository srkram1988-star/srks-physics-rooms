---
title: "Scanning Electron Microscope (SEM)"
order: 4
unit: 17
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.3.1 (Figs. 7.6 and 7.7, Box 7.4). This note explains the ideas in my own words.

## 1. The idea

A very fine beam of electrons moves over the surface of a sample, point after point and line after line. At each point a detector measures how many electrons come out. A screen is filled in the same order: many electrons give a bright point, few give a dark one. No lens forms the image. It is **drawn**, like a television picture.

[[sim:nsem]]

**What to see.** Make the spot larger and fine details melt away. Choose back-scattered electrons and gold becomes bright. Remove the metal coat from an insulating sample and the picture is spoiled by charge.

## 2. The instrument (Fig. 7.6)

| Part | Work |
|---|---|
| **Electron gun** | hot W or LaB₆ filament, or a sharp cold tip (**field emission, FE-SEM**) |
| **Condenser lenses** | make the beam thin |
| **Scanning coils** | move the beam over the sample |
| **Objective lens** | focuses it to a spot of some nm |
| **Detectors** | secondary electrons, back-scattered electrons, X-rays |
| **Vacuum** | $10^{-2}$ to $10^{-3}$ Pa |

Usual energies are 1 to 30 keV.

## 3. Magnification

The screen has a fixed size $L_{\text{screen}}$. The beam covers a length $L_{\text{scan}}$ on the sample.

$$
M=\frac{L_{\text{screen}}}{L_{\text{scan}}}
$$

To magnify more, **scan a smaller area**. Nothing else changes.

> **SRK's tip:** In a light microscope magnification comes from lenses. In an SEM it comes from the **ratio of two lengths**. The lenses only make the spot small.

## 4. Which electrons?

| | Secondary | Back-scattered |
|---|---|---|
| Energy | below 50 eV | nearly that of the beam |
| From a depth of | a few nm | up to some hundred nm |
| Shows | shape, edges, steps | heavy atoms bright, light atoms dark |
| Resolution | best | less good |

Why are edges bright? On a slope or an edge, more of the beam's path lies within a few nanometres of the surface, so more secondary electrons escape. On a surface tilted by $\phi$ the number grows about as $1/\cos\phi$.

**X-rays** from the sample name the elements: **EDAX** (energy dispersive analysis of X-rays).

SEM pictures have a large **depth of focus**, because the beam is a very narrow cone. This gives them their three-dimensional look, as in the ZnO flowers and belts of Fig. 7.7.

## 5. Insulating samples

Electrons that stay in an insulator charge it. The charge pushes the beam aside. Remedies:

- a thin film (less than 10 nm) of **gold or platinum**;
- low beam energy;
- **environmental SEM (ESEM):** a gas at 100 to 500 Pa round the sample gives ions which remove the charge. Even wet samples can be seen.

**Mechanics comparison.** A blind person reads a page of Braille with one finger, line by line, and builds the picture in the mind. The finger tip is the electron spot. A thick finger cannot feel small dots.

## 6. Worked examples

### Example A: magnification

The picture is 25 cm wide and the scan is 500 nm wide: $M=0.25/(500\times10^{-9})=$ **500 000**.

### Example B: one picture point

At 10 000 times, 25 cm on the screen is 25 μm on the sample. With 1000 points in a line, each point is **25 nm** wide. A beam spot of 3 nm is more than fine enough.

### Example C: slope

A surface tilted by 60° gives about $1/\cos60^\circ=$ **2 times** as many secondary electrons as a flat one.

### Example D: charging

An isolated dust particle with a capacitance of 1 pF keeps 10 pA of the beam. Its voltage rises by $10^{-11}/10^{-12}=$ **10 V every second**. Soon it turns the slow secondary electrons back.

## 7. Summary

> **Summary:** In an SEM a fine electron spot scans the surface and a detector signal draws the picture. $M=$ screen width ÷ scan width. Secondary electrons show shape, back-scattered electrons show heavy and light atoms, X-rays name the elements. Resolution is set by the spot and the region that gives the signal, a few nm. Insulators need a thin metal coat, low energy, or an ESEM.
