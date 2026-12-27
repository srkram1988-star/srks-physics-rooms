---
title: "The Spectral Series of Hydrogen"
date: 2026-12-27
order: 7
unit: 23
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.4 (second part). This note explains the ideas in my own words.

Hydrogen has the simplest atom and the simplest spectrum. Before anyone could explain it, people found its rule.

## 1. Balmer’s formula

In 1885 Johann Balmer, a Swiss school teacher, studied the visible lines of hydrogen. He found that one small formula gives them all:

$$
\lambda=(364.5\ \text{nm})\,\frac{n^2}{n^2-4},\qquad n=3,4,5,\dots
$$

n = 3 gives 656.1 nm, n = 4 gives 486.0 nm, n = 5 gives 433.9 nm. As n grows the lines crowd together and end at **364.5 nm**, the **series limit**.

## 2. The other series

Later more groups were found in the ultraviolet and the infrared. All follow the same kind of formula:

$$
\lambda=\lambda_{limit}\,\frac{n^2}{n^2-n_0^2},\qquad n=n_0+1,\ n_0+2,\dots
$$

| Series | n₀ | First line (nm) | Limit (nm) | Region |
|---|---|---|---|---|
| Lyman | 1 | 121.5 | 91.13 | ultraviolet |
| Balmer | 2 | 656.1 | 364.5 | visible and near ultraviolet |
| Paschen | 3 | 1874.6 | 820.1 | infrared |
| Brackett | 4 | 4050 | 1458 | infrared |
| Pfund | 5 | 7456 | 2278 | infrared |

[[sim:hseries]]

All of them are contained in one line, the **Rydberg formula**:

$$
\frac1\lambda=R\left(\frac1{n_0^2}-\frac1{n^2}\right),\qquad R=1.097\times10^7\ \text{m}^{-1}
$$

Put n = ∞ and you get the limit, λ_limit = n₀²/R.

> **SRK's tip:** In every series the **first** line has the longest wavelength and the smallest energy, and the **limit** has the shortest wavelength and the largest energy. Only four lines, all in the Balmer series, are easily seen by eye: red, blue-green, blue and violet.

(The values 656.1 and 486.0 are for a vacuum with a fixed nucleus. The measured values in air are 656.3 and 486.1. Unit 27 explains the small difference.)

## 3. The Ritz combination principle

Work with frequencies in place of wavelengths, and a surprise appears. If you add the frequencies of certain pairs of lines, you get the frequency of **another line** of hydrogen. This is the **Ritz combination principle**.

For example the first Lyman line and the first Balmer line together give the second Lyman line. The reason is easy to see in the formula: (1/1² − 1/2²) + (1/2² − 1/3²) = 1/1² − 1/3².

**Mechanics comparison.** You can climb from the ground to the second floor in one lift ride, or go to the first floor and change. The total height is the same. Each frequency is the height between two floors. So the principle tells us that the atom has **floors**, that is, energy levels. Bohr took exactly this step in 1913.

## 4. Worked examples

### Example A: the Paschen series

The limit is 820.1 nm and n₀ = 3.

- n = 4: λ = 820.1 × 16/7 = **1875 nm**
- n = 5: λ = 820.1 × 25/16 = **1281 nm**
- n = 6: λ = 820.1 × 36/27 = **1094 nm**

### Example B: Ritz

The second Lyman line has f = 29.24 × 10¹⁴ Hz. The first Lyman line has 24.67 × 10¹⁴ Hz and the first Balmer line has 4.57 × 10¹⁴ Hz. Their sum is **29.24 × 10¹⁴ Hz**, just right.

### Example C: is there a line?

Is there a Balmer line at 450 nm? Solve 450 = 364.5n²/(n² − 4). n² = 4 × 450/(450 − 364.5) = 21.05, so n = 4.59. This is not a whole number, so there is **no such line**.

### Example D: do the series overlap?

The Lyman series lies between 91 and 122 nm, the Balmer series between 365 and 656 nm, and the Paschen series between 820 and 1875 nm. They do not overlap. But Brackett starts at 1458 nm, so it does overlap with Paschen.

## 5. Summary

> **Summary:** The lines of hydrogen form series: Lyman, Balmer, Paschen, Brackett and Pfund, with n₀ = 1 to 5. All follow 1/λ = R(1/n₀² − 1/n²). The lines of each series crowd towards its limit n₀²/R. By the Ritz principle, frequencies of lines add up to those of other lines, which points to energy levels.
