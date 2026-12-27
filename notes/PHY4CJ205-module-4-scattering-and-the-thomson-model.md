---
title: "Scattering Experiments and the Thomson Model"
date: 2026-12-27
order: 2
unit: 22
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 6.2. This note explains the ideas in my own words.

## 1. The Thomson model

In 1904 J. J. Thomson, who had discovered the electron, pictured the atom as a ball of positive charge as large as the whole atom, about 0.1 nm in radius. The electrons are placed inside it like seeds in a watermelon. It is often called the “plum pudding” model.

It explains three facts: atoms are neutral, they are stable, and electrons can be pulled out of them. If an electron is moved a little from its place, it is pulled back and vibrates, so the atom can give out light. But the frequencies found in this way do not agree with the real ones.

## 2. Testing a model by scattering

To look inside the atom, fire fast particles at it and see how they are turned. This is a **scattering experiment**. In 1909 Hans Geiger and Ernest Marsden, working with Rutherford, sent **alpha particles** (charge +2e, a few MeV) from a radioactive source through a very thin **gold foil**. A screen that flashes when hit showed the direction of each alpha.

What does Thomson’s model predict?

[[sim:thomson]]

- **Electrons** are 7000 times lighter than the alpha. They cannot turn it.
- The **positive charge** is spread over the whole atom, so its field is weak everywhere. The largest force is at the edge, F = zZe²/4πε₀R². It acts for a time of about 2R/v. The sideways push is about 2zZe²/4πε₀Rv. Dividing by the momentum mv gives an angle of the size

$$
\theta\sim\frac{zZe^2}{4\pi\varepsilon_0\,R\,K}
$$

For a 3 MeV alpha and gold (R about 0.18 nm) this is about 4 × 10⁻⁴ rad, that is, about 0.02° at most. The average over all paths is about **0.01°**.

## 3. Many small pushes

A foil of 1 μm has about 10⁴ atoms along the path. The pushes are in random directions. Like the steps of a drunk person, they mostly cancel, and the total grows only as the square root of their number:

$$
\theta\approx\sqrt N\,\theta_{av}\approx\sqrt{10^4}\times0.01^\circ=1^\circ
$$

So nearly all alphas should come out within a few degrees. To be turned by more than 90° an alpha would need about 10⁴ pushes, nearly all in the same direction. The chance of that is something like 1 in 10³⁰⁰⁰ or less. It would never happen.

## 4. What was seen

Most alphas were indeed turned by about 1°. But about **1 in 10⁴** was turned by more than 90°. Some came almost straight back.

Rutherford said later that it was as if you had fired a 15-inch shell at a piece of tissue paper and it came back and hit you.

10⁻⁴ against 10⁻³⁰⁰⁰: no small repair can save the model. The conclusion is that a large turn comes from **one** strong push, not from many weak ones.

> **SRK's tip:** To turn a fast heavy particle you need a strong field and a heavy target. A strong field needs the charge packed into a **small** space, because E = Ze/4πε₀R² grows as R gets smaller. This one line leads to the nucleus.

**Mechanics comparison.** Roll a bowling ball through a heap of ping-pong balls. It goes on nearly straight, however many there are. If once in a while it bounces back, you know that somewhere in the heap there is a hidden iron post.

## 5. Worked examples

### Example A: the largest push

Alpha of 3 MeV, gold (Z = 79), R = 0.18 nm. zZe²/4πε₀ = 2 × 79 × 1.44 eV nm = 227.5 eV nm.

$$
\theta\sim\frac{227.5}{0.18\times3\times10^6}=4.2\times10^{-4}\ \text{rad}=0.024^\circ
$$

### Example B: a random walk

One push is 0.01°. After 100 atoms the likely total is 0.1°, after 2500 atoms 0.5°, after 10⁴ atoms 1°. To make it 2° the foil must be **four** times thicker.

### Example C: the alpha hits an electron

In a head-on collision with a light particle at rest, the heavy one keeps nearly all its velocity, and the light one leaves at about 2v. The alpha loses the momentum 2m_e v out of m_α v, a part of 2/7294 = **0.03 %**. So electrons turn an alpha by less than 0.02°.

## 6. Summary

> **Summary:** Thomson’s atom is a ball of positive charge with electrons inside. It turns an alpha particle by only about 0.01°, and a foil of 10⁴ atoms by about √N × 0.01° = 1°. Geiger and Marsden found that 1 alpha in 10⁴ is turned by more than 90°. The Thomson model cannot explain this.
