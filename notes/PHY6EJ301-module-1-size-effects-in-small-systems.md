---
title: "Size Effects in Small Systems"
date: 2026-12-27
order: 2
unit: 1
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.2 (Eqs. 5.1 – 5.6). This note explains the ideas in my own words.

Some size effects need no quantum theory at all. Ordinary mechanics and heat flow already say that **small systems respond faster**.

## 1. A short pendulum swings faster

The frequency of a simple pendulum of length l is

$$
\nu=\frac{1}{2\pi}\sqrt{\frac{g}{l}},\qquad T=2\pi\sqrt{\frac{l}{g}}
$$

The frequency goes as 1/√l. A pendulum 1 m long takes about 2 s for a full swing. One that is 1 mm long takes only 0.063 s.

[[sim:sizefx m=pend]]

The same thing happens in every vibrating system: a short guitar string sounds higher, and a tiny silicon beam can vibrate millions of times a second. Nanoscale beams are used as very fast sensors for this reason.

> **Check the book:** The text says a 1 mm pendulum gives 1000 Hz and a period of 1 ms. Eq. 5.1 itself gives √(9.8/0.001)/2π = **15.8 Hz**, a period of 63 ms. Use the equation in the examination.

## 2. A small body cools faster

A hot body of volume V and heat capacity C per unit volume is joined to a cold body at T = 0 by a channel of length l, cross-section a and thermal conductivity k_t. The heat flowing out per second equals the heat lost by the body per second:

$$
\frac{k_t\,a\,T}{l}=-CV\frac{dT}{dt}
$$

Separate the variables and integrate:

$$
\frac{dT}{T}=-\frac{k_t\,a}{l\,CV}\,dt\quad\Rightarrow\quad T=T_0\,e^{-t/\tau},\qquad \tau=\frac{l\,CV}{k_t\,a}
$$

τ is the **thermal time constant**: after a time τ the temperature has fallen to 1/e (37 %) of its starting value.

**How does τ depend on size?** Shrink every length by a factor s. Then l goes down by s, V by s³ and a by s². So lV/a goes down by s · s³/s² = s²:

$$
\tau\propto(\text{size})^2
$$

A body 10 times smaller cools **100 times** faster.

[[sim:sizefx m=heat]]

**Where it is used.** The heated tip of an atomic force microscope can write a data bit by softening a tiny spot of plastic. The tip is so small that it heats and cools very quickly and uses little power.

## 3. Friction almost disappears

In a **nested carbon nanotube** one smooth tube sits inside another. There are no molecules in the gap to act as a sticky fluid, and no dangling bonds on the surfaces to catch. The inner tube slides and turns almost without friction.

Nature has a similar bearing. Bacteria such as *E. coli* swim by turning a thread called a **flagellum** with a molecular motor. The motor runs through the life of the cell without wearing out.

> **SRK's tip:** Remember the three size effects of section 5.2 as **faster, cooler, smoother**: frequency rises as 1/√l, thermal time constant falls as (size)², and friction almost vanishes in molecular bearings.

## 4. Worked examples

### Example A: pendulum

To make a pendulum swing 10 times faster its length must be 10² = **100 times** shorter, because ν ∝ 1/√l.

### Example B: silicon block

For a silicon cube of side L with a channel of the same size (l = L, a = L²), τ = CL²/k_t. Take C = 1.66 × 10⁶ J/(m³ K) and k_t = 148 W/(m K).

- L = 1 cm: τ = (1.66 × 10⁶)(10⁻⁴)/148 = **1.1 s**
- L = 100 nm: τ = (1.66 × 10⁶)(10⁻¹⁴)/148 = **1.1 × 10⁻¹⁰ s**

The size fell by 10⁵ and the time by 10¹⁰.

## 5. Summary

> **Summary:** Before any quantum theory, small systems already behave differently. A pendulum has ν = (1/2π)√(g/l); a hot body cools as T = T₀e^(−t/τ) with τ = lCV/(k_t a) ∝ (size)²; and well-matched molecular surfaces, as in nested nanotubes, move almost without friction.
