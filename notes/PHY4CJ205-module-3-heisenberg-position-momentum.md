---
title: "Heisenberg’s Uncertainty Relation: Position and Momentum"
date: 2026-12-27
order: 7
unit: 19
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.4 (first part). This note explains the ideas in my own words.

## 1. From waves to particles

The last unit gave Δx Δλ ~ ελ² for any wave. A particle also has a wave, with p = h/λ. A small change in λ changes p by Δp = hΔλ/λ². Put this in:

$$
\Delta x\,\Delta p\approx\varepsilon h
$$

With ε near 1/2π, the right side is about ħ = h/2π = 1.055 × 10⁻³⁴ J s. The exact theory gives the smallest value that is ever possible:

$$
\Delta x\,\Delta p_x\ \ge\ \frac{\hbar}{2}
$$

This is **Heisenberg’s uncertainty relation** (1927). For quick estimates we use Δx Δp_x ~ ħ. The same holds for y with p_y, and for z with p_z.

> **SRK's tip:** The relation joins a coordinate only with the momentum **along the same direction**. x and p_y can both be known exactly at the same time.

## 2. What it means

It is not possible to prepare a particle that has a sharp position **and** a sharp momentum. The reason is not a poor instrument. A particle with a sharp momentum has a sharp wavelength, so its wave is long, and it has no sharp position. **The particle does not have both values, so nobody can know them.**

It does **not** say that x cannot be measured exactly. It says that if Δx is very small, Δp is very large.

## 3. The single slit

Let electrons with momentum p_y pass a slit of width a. Before the slit, p_x = 0 exactly, and nothing is known about x. An electron that passes the slit has Δx ~ a. So its sideways momentum becomes uncertain by Δp_x ~ ħ/a, and the beam **spreads**. A narrower slit gives a wider spread.

[[sim:slitunc]]

Diffraction theory says the same. The first minimum is at sin θ = λ/a. The sideways momentum there is

$$
p_x=p\sin\theta=\frac{h}{\lambda}\cdot\frac{\lambda}{a}=\frac{h}{a}
$$

The size is again h divided by a. The uncertainty relation and the diffraction of waves are two ways to say one thing.

**Mechanics comparison.** Send a marble through a gap in a fence. A narrower gap gives a narrower stream of marbles. With electrons it is the opposite: a narrower slit gives a **wider** stream. For marbles ħ/a is far too small to notice.

## 4. Why we do not notice it in daily life

ħ is tiny. For a ball of 0.1 kg known to 1 mm, Δv ~ ħ/(mΔx) = 1.05 × 10⁻³⁴/(0.1 × 10⁻³) = 10⁻³⁰ m/s. No instrument could ever show this. For an electron in an atom, the same relation gives speeds of about 10⁶ m/s.

## 5. Worked examples

### Example A: electron

An electron moves in the x direction at 3.6 × 10⁶ m/s, known to 1 %. How well can its position be known? p = 9.11 × 10⁻³¹ × 3.6 × 10⁶ = 3.3 × 10⁻²⁴ kg m/s, and Δp = 3.3 × 10⁻²⁶ kg m/s.

$$
\Delta x\sim\frac{\hbar}{\Delta p}=\frac{1.05\times10^{-34}}{3.3\times10^{-26}}=3.2\ \text{nm}
$$

This is about 10 atoms wide. Nothing prevents Δy from being smaller or larger, because p_y was not mentioned.

### Example B: baseball

A ball of 0.145 kg moves at 42.5 m/s, known to 1 %. Δp = 0.0616 kg m/s, so Δx ~ **1.7 × 10⁻³³ m**. The relation is true for the ball too, but it has no effect.

### Example C: the best possible slit

Electrons pass a slit 0.5 nm wide. Δp_x ~ 1.05 × 10⁻³⁴/0.5 × 10⁻⁹ = 2.1 × 10⁻²⁵ kg m/s. Electrons of 100 eV have p = 5.4 × 10⁻²⁴ kg m/s, so the spread is about 0.21/5.4 rad = **2.2°** to each side.

## 6. Summary

> **Summary:** Δx Δp_x ≥ ħ/2, and Δx Δp_x ~ ħ for estimates. A particle cannot have a sharp position and a sharp momentum along the same line at the same time. A slit of width a gives a beam a sideways momentum of about ħ/a, which is just diffraction. For large bodies the effect is far too small to see.
