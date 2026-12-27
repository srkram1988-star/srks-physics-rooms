---
title: "The Franck–Hertz Experiment"
date: 2026-12-27
order: 11
unit: 25
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.6. This note explains the ideas in my own words.

## 1. The aim

Light spectra suggest that atoms have energy levels. Is there a proof that does not use light? In 1914 James Franck and Gustav Hertz found one. They let **electrons** hit atoms and measured how much energy the electrons lost. They received the Nobel Prize for 1925.

## 2. The apparatus

A glass tube contains mercury vapour at low pressure.

- A heated **cathode** C gives out electrons.
- A **grid** G at a voltage V accelerates them. An electron can pass through its holes.
- A **plate** P lies just behind the grid. It is at a slightly **lower** voltage than the grid, by V₀ (about 1.5 V). So an electron must have more than eV₀ left when it passes the grid, or it cannot reach the plate.
- A meter measures the plate current.

[[sim:fhertz]]

## 3. What is seen

As V is raised from zero:

1. The current rises, because more and more electrons reach the plate.
2. At **V = 4.9 V** it drops sharply.
3. It rises again, and drops again at 9.8 V, at 14.7 V, and so on. The drops are **4.9 V apart**.

## 4. The explanation

An electron with less than 4.9 eV can hit a mercury atom, but it cannot give it any energy. There is no level to go to. It bounces off without loss, like a ball from a wall. This is an **elastic** collision.

When the electron reaches 4.9 eV, it can lift the atom from the ground state to the first excited state. It then loses all its energy at once: an **inelastic** collision. If this happens just in front of the grid, the electron has nothing left to climb the small hill eV₀. The current drops.

With V above 4.9 V, the electron loses 4.9 eV earlier on its way and gains energy again before the grid, so the current rises. At 9.8 V it can excite **two** atoms one after the other, and at 14.7 V three.

> **SRK's tip:** The distance **between** the drops gives the excitation energy. The first drop alone is not reliable, because a small contact voltage in the tube shifts the whole curve.

## 5. The second proof: light

The excited mercury atom falls back and gives out a photon of 4.9 eV:

$$
\lambda=\frac{hc}{\Delta E}=\frac{1240\ \text{eV nm}}{4.9\ \text{eV}}=253\ \text{nm}
$$

Franck and Hertz found that the vapour gave out ultraviolet light of **254 nm** as soon as V went above 4.9 V, and not below. The same energy was seen in two different ways.

With atomic hydrogen the drops would be **10.2 V** apart, the step from n = 1 to n = 2.

## 6. Significance

- It is a direct proof that atoms have **discrete energy levels**.
- It does not depend on light or on spectra. The energy is given by collisions.
- It measures the excitation energy with a simple voltmeter.
- It supports Bohr’s relation ΔE = hf.

**Mechanics comparison.** A ball rolls towards a shelf. If it has too little energy to reach the shelf, it rolls back with all its energy. If it has just enough, it stays on the shelf and has no energy of motion left. Franck and Hertz found that the mercury atom has its first shelf at 4.9 eV, and nothing below it.

## 7. Worked examples

### Example A: 11 V

An electron is accelerated through 11 V in mercury vapour. It can excite 11/4.9 = 2.2, so **2** atoms. Energy left: 11 − 9.8 = 1.2 eV. With V₀ = 1.5 V it **does not** reach the plate.

### Example B: another gas

In sodium vapour the drops are 2.1 V apart. The light has λ = 1240/2.1 = **590 nm**, the well-known yellow of sodium.

### Example C: why is the loss in an elastic collision so small?

The largest part of the energy an electron can lose in an elastic head-on collision is about 4m/M. For mercury, M = 200.6 u = 3.66 × 10⁵ m, so this is **1.1 × 10⁻⁵**. The electron can bounce thousands of times and lose almost nothing.

### Example D: speed at the first drop

K = 4.9 eV gives v = √(2K/m) = √(2 × 4.9 × 1.602 × 10⁻¹⁹/9.11 × 10⁻³¹) = **1.3 × 10⁶ m/s**.

## 8. Summary

> **Summary:** Electrons in mercury vapour lose energy only in steps of 4.9 eV, so the current drops each time V is raised by 4.9 V. The atoms then give out light of 254 nm, with the same energy of 4.9 eV. This is a direct proof that atoms have discrete energy levels.
