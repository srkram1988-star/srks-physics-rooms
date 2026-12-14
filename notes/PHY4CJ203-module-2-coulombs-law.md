---
title: "Coulomb's Law"
date: 2026-12-14
order: 2
unit: 5
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.1.2 (Eqs. 2.1 – 2.2, Problem 2.1). This note explains the ideas in my own words.

## 1. The law

A point charge q is at rest at the **source point** r′. A test charge Q is at the **field point** r. The force on Q is given by **Coulomb's law**, which comes from experiment:

$$
\mathbf{F}=\frac{1}{4\pi\epsilon_0}\,\frac{qQ}{\sscr^{2}}\,\hat{\vscr}
$$

Here 𝓇 is the **separation vector** from q to Q (section 1.1.4):

$$
\vscr=\mathbf{r}-\mathbf{r}^{\prime},\qquad \sscr=|\mathbf{r}-\mathbf{r}^{\prime}|,\qquad \hat{\vscr}=\frac{\vscr}{\sscr}
$$

The constant ε₀ is the **permittivity of free space**. In SI units (newtons, metres, coulombs):

$$
\epsilon_0=8.85\times10^{-12}\ \frac{\text{C}^2}{\text{N\,m}^2},\qquad k=\frac{1}{4\pi\epsilon_0}=8.99\times10^{9}\ \frac{\text{N\,m}^2}{\text{C}^2}
$$

## 2. What the law says, piece by piece

- **Product of the charges.** Double q or double Q and the force doubles.
- **Inverse square.** Double the distance and the force falls to a quarter. Ten times further away, it is a hundred times weaker.
- **Direction along the line joining them.** The force on Q points along 𝓇̂, the line from q to Q.
- **Sign.** If qQ > 0 (like charges) the force points along +𝓇̂, away from q: **repulsion**. If qQ < 0 (unlike charges) it points along −𝓇̂, back towards q: **attraction**.

The sign of qQ does the work for us. We never need to decide "attract or repel" separately: put the signed charges into the formula and the direction comes out right.

> **SRK's tip:** 𝓇 always points **from the source charge to the point where you want the force** (from r′ to r). Getting this direction backwards is the most common sign mistake in electrostatics.

[[sim:coulomb]]

## 3. Comparison with Newton's law of gravitation

Coulomb's law has the same shape as Newton's law of gravitation between two masses:

$$
\mathbf{F}_{\text{grav}}=-G\,\frac{m_1m_2}{\sscr^{2}}\,\hat{\vscr},\qquad G=6.674\times10^{-11}\ \frac{\text{N\,m}^2}{\text{kg}^2}
$$

Both are inverse-square, central forces (along the line joining the two bodies). The differences matter:

| | Gravity | Coulomb force |
|---|---|---|
| Source | mass (always positive) | charge (+ or −) |
| Direction | always attractive | attractive or repulsive |
| Strength | extremely weak | enormously stronger |

For an electron and a proton the 𝓇² cancels in the ratio, so at **any** distance

$$
\frac{F_e}{F_g}=\frac{ke^2}{Gm_em_p}=\frac{(8.99\times10^{9})(1.60\times10^{-19})^2}{(6.67\times10^{-11})(9.11\times10^{-31})(1.67\times10^{-27})}\approx2.3\times10^{39}
$$

So why does gravity rule the motion of planets? Because big bodies are almost exactly neutral: their positive and negative charges cancel, while masses can only add up.

> **SRK's tip:** Coulomb's law for two charges **at rest** obeys Newton's third law: the force on q is exactly −F. (For moving charges this can fail, which is one reason the general problem is hard.)

## 4. The whole of electrostatics

Coulomb's law together with superposition is the complete physical input of electrostatics. For many charges q₁, q₂, …, the force on Q is

$$
\mathbf{F}=\frac{Q}{4\pi\epsilon_0}\sum_{i}\frac{q_i}{\sscr_i^{2}}\,\hat{\vscr}_i
$$

Everything else (fields, Gauss's law, potential, energy, conductors) is mathematics built on these two rules, plus some special properties of matter.

## 5. Worked examples

### Example A: force with position vectors

q = +3 μC at r′ = (1, 0, 2) m and Q = −2 μC at r = (3, 1, 0) m. Find the force on Q.

$$
\vscr=\mathbf{r}-\mathbf{r}^{\prime}=(2,\,1,\,-2)\ \text{m},\qquad \sscr=\sqrt{4+1+4}=3\ \text{m},\qquad \hat{\vscr}=\tfrac13(2,\,1,\,-2)
$$

$$
\frac{qQ}{4\pi\epsilon_0\sscr^2}=\frac{(8.99\times10^9)(3\times10^{-6})(-2\times10^{-6})}{9}=-5.99\times10^{-3}\ \text{N}
$$

$$
\mathbf{F}=-5.99\times10^{-3}\cdot\tfrac13(2,\,1,\,-2)=(-4.00,\ -2.00,\ 4.00)\times10^{-3}\ \text{N}
$$

The negative sign means attraction: F points from Q back towards q, along −𝓇̂. The force on q is (4.00, 2.00, −4.00) × 10⁻³ N.

### Example B: the clock face (Griffiths Problem 2.1)

**(a)** Twelve equal charges q sit on the corners of a regular 12-sided polygon (one on each numeral of a clock), a distance a from the centre. What is the force on Q at the centre?

**Zero.** Rotate the whole clock by 30°: the arrangement looks exactly the same, so the net force must look the same too. The only vector unchanged by such a rotation is the zero vector. (Equivalently, each charge is cancelled by the one opposite it.)

**(b)** Remove the charge at 6 o'clock. Now what?

Use superposition. The full clock = (11 charges left) + (the 6 o'clock charge). So

$$
\mathbf{0}=\mathbf{F}_{11}+\mathbf{F}_{6}\quad\Rightarrow\quad \mathbf{F}_{11}=-\mathbf{F}_{6}
$$

The 6 o'clock charge alone would push Q (for qQ > 0) up towards 12. So the 11 remaining charges push Q **towards 6 o'clock**, with size

$$
|\mathbf{F}_{11}|=\frac{1}{4\pi\epsilon_0}\frac{qQ}{a^2}
$$

**(c) and (d)** With 13 charges on a 13-gon there is no opposite partner for each charge, but the rotation argument still works: the force at the centre is zero. Remove one, and the same superposition trick gives a force kqQ/a² pointing towards the missing charge.

> **SRK's tip:** "Remove a charge" problems are best done by **adding** the missing charge back: the full, symmetric answer is often zero, so the answer you want is just minus the missing piece.

## 6. Summary

> **Summary:** F = (1/4πε₀)(qQ/𝓇²) 𝓇̂, with 𝓇 = r − r′ from the source to the test charge. Like charges repel and unlike charges attract; the force falls off as 1/𝓇². It has the form of Newton's gravitation but can repel and is about 10³⁹ times stronger for an electron and a proton. Coulomb's law plus superposition is all of electrostatics.
