---
title: "The Michelson–Morley Experiment"
date: 2027-01-01
order: 2
unit: 2
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.2. This note explains the ideas in my own words.

## 1. The ether

Sound needs air and water waves need water. In the nineteenth century people were sure that light also needs something to travel in. They called it the **ether**. It had to fill all space, it had to let the planets pass freely, and nobody could see it. The speed c in Maxwell’s theory was taken as the speed of light relative to the ether.

The Earth moves round the Sun at about 30 km/s. So it must move through the ether, and on the Earth there should be an **ether wind**. To find it, you must compare the speed of light in two directions. The effect is very small, because u/c = 10⁻⁴ and only the square of this, 10⁻⁸, appears in the result.

## 2. The apparatus

Albert Michelson and Edward Morley (1887) used an interferometer. Light from one source falls on a half-silvered plate A. One part goes to mirror B and back, the other part goes to mirror C and back. The two parts meet and interfere, and a telescope shows bright and dark fringes.

[[sim:mrmich]]

- The apparatus stood on a heavy stone slab that **floated on mercury**. It could be turned smoothly and without shaking.
- Several mirrors folded each path, so that the effective arm was L = 11 m.

This is the race of the two swimmers. One beam travels along the ether wind, the other across it.

## 3. The expected shift

### Time difference

Let the arm L₁ lie along the wind and the arm L₂ across it. From the previous note,

$$
t_1=\frac{2L_1}{c}\frac{1}{1-u^2/c^2},\qquad t_2=\frac{2L_2}{c}\frac{1}{\sqrt{1-u^2/c^2}}
$$

u/c is tiny, so use 1/(1 − x) ≈ 1 + x and 1/√(1 − x) ≈ 1 + x/2:

$$
t_1\approx\frac{2L_1}{c}\left(1+\frac{u^2}{c^2}\right),\qquad t_2\approx\frac{2L_2}{c}\left(1+\frac{u^2}{2c^2}\right)
$$

$$
\Delta t=t_1-t_2\approx\frac{2(L_1-L_2)}{c}+\frac{2L_1u^2}{c^3}-\frac{L_2u^2}{c^3}
$$

The first term is unknown, because nobody can make two arms equal to a fraction of a wavelength. That is why the slab is turned.

### Turning by 90°

After the turn the two arms change roles. Now L₂ lies along the wind:

$$
\Delta t'\approx\frac{2(L_1-L_2)}{c}+\frac{L_1u^2}{c^3}-\frac{2L_2u^2}{c^3}
$$

Subtract. The unknown term drops out:

$$
\Delta t-\Delta t'=\frac{(L_1+L_2)u^2}{c^3}\approx\frac{2Lu^2}{c^3}
$$

One fringe corresponds to one period of the light, λ/c. So the number of fringes that should pass the cross-wire is

$$
\Delta N=\frac{2Lu^2/c^3}{\lambda/c}=\frac{2L}{\lambda}\,\frac{u^2}{c^2}
$$

### Numbers

With L = 11 m, λ = 550 nm and u = 3 × 10⁴ m/s,

$$
\Delta N=\frac{2(11)}{550\times10^{-9}}\,(10^{-4})^2=0.4\ \text{fringe}
$$

> **SRK's tip:** In the exam say clearly **why** the slab is turned. Without the turn the two arms would have to be exactly equal. With the turn their difference cancels.

## 4. The result

Michelson and Morley could see a shift of 0.01 fringe. They saw **nothing**. They turned the slab to all angles, at different times of the day, and again at other times of the year, when the Earth moves the other way. There was never a shift. If an ether exists, the Earth moves through it at less than 5 km/s, although its speed in its orbit is 30 km/s.

### Attempts to save the ether

- **The Earth drags the ether along.** But then the positions of stars would not shift through the year in the way that is observed.
- **Lorentz contraction.** Lorentz supposed that the arm along the wind becomes shorter by just √(1 − u²/c²). This explains the null result when the arms are equal. Kennedy and Thorndike (1932) tested it with unequal arms, and it failed as an explanation.

## 5. Significance

- There is no sign of an ether, and so of no special frame for light.
- Light travels with the same speed in every direction, whatever the motion of the Earth.
- The Galilean addition of velocities does not hold for light.
- Einstein made this the starting point of a new theory. It is often called the most important negative result in physics, and Michelson received the Nobel Prize in 1907 for his optical instruments.

## 6. Worked examples

### Example A: shift for another arm

If the arm were only 1.2 m long, as in Michelson’s first instrument, the shift would be ΔN = 2(1.2)(10⁻⁸)/(550 × 10⁻⁹) = **0.044 fringe**. This was too close to the limit of observation. That is why the long folded path was needed.

### Example B: upper limit for the speed

The shift is less than 0.01 fringe with L = 11 m. Then

$$
u=c\sqrt{\frac{\lambda\,\Delta N}{2L}}=3\times10^8\sqrt{\frac{(550\times10^{-9})(0.01)}{22}}=4.7\times10^3\ \text{m/s}
$$

This is the limit of about 5 km/s quoted above.

### Example C: one fringe

What speed would give a change of one period, 2 × 10⁻¹⁵ s, when the slab is turned? From 2Lu²/c³ = 2 × 10⁻¹⁵ s with L = 11 m, u = **4.9 × 10⁴ m/s**, about 50 km/s. The apparatus could certainly have seen a much smaller speed.

## 7. Summary

> **Summary:** Michelson and Morley compared the travel times of light along and across the supposed ether wind and turned the apparatus by 90°. The expected shift was 2Lu²/λc² = 0.4 fringe. They saw less than 0.01 fringe. There is no ether wind, and the speed of light is the same in all directions.
