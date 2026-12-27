---
title: "The Energy of a Point Charge Distribution"
date: 2026-12-27
order: 14
unit: 8
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.4.2 (Eqs. 2.40 – 2.42, Problems 2.31 – 2.33). This note explains the ideas in my own words.

## 1. Building a system charge by charge

How much work does it take to **assemble** a collection of point charges? Start with all of them far away and bring them in **one at a time**, nailing each one down in its final position.

- **q₁:** no work at all. There is no field yet to push against.
- **q₂:** it moves in the field of q₁, so it costs q₂V₁(**r**₂):

$$
W_2=\frac{1}{4\pi\epsilon_0}\,\frac{q_1q_2}{\sscr_{12}}
$$

- **q₃:** it moves in the field of q₁ and q₂:

$$
W_3=\frac{1}{4\pi\epsilon_0}\,q_3\left(\frac{q_1}{\sscr_{13}}+\frac{q_2}{\sscr_{23}}\right)
$$

- **q₄:** one term for each charge already in place, and so on.

Here 𝓇ᵢⱼ is the distance between qᵢ and qⱼ once they are in position.

## 2. The rule: add up every pair

Adding the steps, one term appears for **every pair** of charges:

$$
W=\frac{1}{4\pi\epsilon_0}\sum_{i=1}^{n}\sum_{j>i}\frac{q_iq_j}{\sscr_{ij}}
$$

The condition j > i stops us counting a pair twice. Equivalently, count every pair twice and divide by 2:

$$
W=\frac{1}{8\pi\epsilon_0}\sum_{i=1}^{n}\sum_{j\neq i}\frac{q_iq_j}{\sscr_{ij}}
$$

This form shows clearly that **the order of assembly does not matter**: every pair appears once, whichever charge came first.

[[sim:assemble]]

## 3. The neat form W = ½ Σ qᵢ V(rᵢ)

Pull out the factor qᵢ:

$$
W=\frac{1}{2}\sum_{i=1}^{n}q_i\left(\sum_{j\neq i}\frac{1}{4\pi\epsilon_0}\frac{q_j}{\sscr_{ij}}\right)=\frac{1}{2}\sum_{i=1}^{n}q_i\,V(\mathbf{r}_i)
$$

Here V(**r**ᵢ) is the potential at the position of qᵢ due to **all the other** charges (not only the ones present at some stage of the assembly).

> **SRK's tip:** The ½ is not optional. Without it you count every pair twice. And V(rᵢ) **excludes** qᵢ's own potential, which would be infinite at its own position.

### Physical meaning

W is the energy **stored** in the configuration. It is the work you put in to assemble the charges, and it is also the work you would get back if you let them fly apart.

- **Like charges** (both + or both −) give positive pair terms: you must push them together.
- **Unlike charges** give negative pair terms: they pull together, and you must hold them back.

**Mechanics comparison.** Two masses joined by a compressed spring store energy; cut the string and the stored energy becomes kinetic energy (Problem 2.32 is exactly this, with charges instead of a spring). For gravity, every pair term is negative: masses always attract.

## 4. Worked examples

### Example A: Problem 2.31 (square of side a)

Three charges −q, +q, −q sit at three corners of a square of side a, going round. (a) How much work does it take to bring a fourth charge +q to the empty corner? Its two neighbours are −q at distance a, and the opposite corner holds +q at distance √2 a:

$$
W_4=\frac{q}{4\pi\epsilon_0}\left(\frac{-q}{a}+\frac{-q}{a}+\frac{q}{\sqrt{2}\,a}\right)=\frac{q^2}{4\pi\epsilon_0a}\left(-2+\frac{1}{\sqrt{2}}\right)
$$

(b) The whole configuration: four unlike neighbour pairs at distance a and two like diagonal pairs at √2 a:

$$
W=\frac{q^2}{4\pi\epsilon_0a}\left(-4+\frac{2}{\sqrt{2}}\right)=\frac{q^2}{4\pi\epsilon_0a}\left(-4+\sqrt{2}\right)\approx-2.59\,\frac{q^2}{4\pi\epsilon_0a}
$$

Negative: the square holds together, and energy would be released by assembling it.

### Example B: Problem 2.32 (two charges on a string)

Charges q_A and q_B (masses m_A, m_B) are held a distance a apart by a string. Cut it: the stored energy kq_Aq_B/a becomes kinetic energy, and momentum is conserved (m_Av_A = m_Bv_B):

$$
\frac{1}{2}m_Av_A^2+\frac{1}{2}m_Bv_B^2=\frac{1}{4\pi\epsilon_0}\frac{q_Aq_B}{a}\quad\Rightarrow\quad v_A=\sqrt{\frac{2m_B\,kq_Aq_B}{m_A(m_A+m_B)\,a}}
$$

and v_B follows from v_B = (m_A/m_B) v_A.

## 5. Summary

> **Summary:** The work to assemble point charges is W = (1/4πε₀) Σ_{pairs} qᵢqⱼ/𝓇ᵢⱼ = ½ Σ qᵢV(rᵢ), where V(rᵢ) is due to all the other charges. It does not depend on the order of assembly, and it is the energy stored in the configuration.
