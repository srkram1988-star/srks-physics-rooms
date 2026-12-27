---
title: "The Correspondence Principle"
date: 2026-12-27
order: 12
unit: 26
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.7. This note explains the ideas in my own words.

## 1. The question

A planet or a charge in a large ring obeys classical physics. An electron in an atom obeys quantum rules. Where does one set of rules end and the other begin? Bohr’s answer is that they do not fight. They **join smoothly**.

> **The correspondence principle:** Quantum physics must give the same result as classical physics in the region where classical physics is known to work, that is, for very large quantum numbers.

## 2. The test for the Bohr atom

**Classical physics.** A charge that goes round f times a second gives out radiation of the same frequency f. For an electron in the orbit n,

$$
f_n=\frac{v}{2\pi r}=\frac{me^4}{32\pi^3\varepsilon_0^2\hbar^3}\,\frac1{n^3}
$$

**Bohr.** When the electron jumps from n to n − 1, the photon has the frequency

$$
f=\frac{\Delta E}{h}=\frac{me^4}{64\pi^3\varepsilon_0^2\hbar^3}\left[\frac1{(n-1)^2}-\frac1{n^2}\right]=\frac{me^4}{64\pi^3\varepsilon_0^2\hbar^3}\,\frac{2n-1}{n^2(n-1)^2}
$$

If n is very large, 2n − 1 ≈ 2n and n − 1 ≈ n. The last fraction becomes 2n/n⁴ = 2/n³, so

$$
f\approx\frac{me^4}{32\pi^3\varepsilon_0^2\hbar^3}\,\frac1{n^3}=f_n
$$

**The two agree.** For small n they are very different.

[[sim:corresp]]

| n | Photon ÷ rotation |
|---|---|
| 2 | 3.00 |
| 5 | 1.41 |
| 10 | 1.17 |
| 100 | 1.015 |
| 1000 | 1.0015 |

> **SRK's tip:** For large n the ratio is about 1 + 3/(2n). So at n = 100 the difference is 1.5 %, and at n = 1000 it is 0.15 %.

## 3. Physical significance

- It is a **test** for every new theory: in the old region it must give the old results.
- It was a **guide**. Bohr used it to find the right rules before quantum mechanics was known. One can even start from the condition f = f_n at large n and **derive** the rule L = nħ.
- It explains why we do not see quantum steps in daily life. Everyday systems have enormous quantum numbers, and the steps are too small to notice.

The same principle holds in relativity. For v much smaller than c, γmv becomes mv, and K = (γ − 1)mc² becomes ½mv².

**Mechanics comparison.** From far away a staircase on a hill looks like a smooth ramp. Close by you see each step. Large n is the view from far away. The steps are still there, but they are small compared with the height.

## 4. Worked examples

### Example A: n = 2 → 1

The photon has f = 2.47 × 10¹⁵ Hz. The electron in n = 2 goes round at 6.58 × 10¹⁵/8 = 8.2 × 10¹⁴ Hz, and in n = 1 at 6.58 × 10¹⁵ Hz. The photon has neither frequency, but it lies between them.

### Example B: n = 100 → 99

Rotation at n = 100: 6.58 × 10¹⁵/10⁶ = **6.58 × 10⁹ Hz**. Photon: 3.29 × 10¹⁵ × 199/(10⁴ × 9801) = **6.68 × 10⁹ Hz**. The difference is 1.5 %. This is a radio wave of 4.5 cm. Radio telescopes do receive such waves from hydrogen in space.

### Example C: the quantum number of the Earth

L = MvR = 5.97 × 10²⁴ × 2.98 × 10⁴ × 1.496 × 10¹¹ = 2.7 × 10⁴⁰ J s. So n = L/ħ = **2.5 × 10⁷⁴**. When n changes by 1, the radius changes by a part 2/n. Nobody will ever notice that step.

## 5. Summary

> **Summary:** Quantum results must become the classical results for large quantum numbers. In hydrogen, the photon of the jump n → n − 1 has the frequency of rotation of the electron when n is large. The difference is about 3/(2n). The principle tests new theories, guided Bohr, and explains why the everyday world looks classical.
