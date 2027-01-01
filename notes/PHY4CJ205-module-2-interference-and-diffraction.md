---
title: "Interference and Diffraction"
date: 2027-01-01
order: 2
unit: 10
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.1 (interference and diffraction). This note explains the ideas in my own words.

## 1. Superposition, the mark of a wave

Two waves can meet at a point, add up, and then go on as if nothing had happened. Two cars cannot do this. Where the waves meet, the **fields** add, not the powers. So two beams of light can give more light than the two alone, or **no light at all**.

- **Constructive interference:** crest meets crest. The place is bright.
- **Destructive interference:** crest meets trough. The place is dark.

## 2. Young’s double slit

A plane wave of wavelength λ falls on two narrow slits a distance d apart. Each slit spreads the light (diffraction), and the two parts overlap on a screen at the distance D.

[[sim:ptslits]]

### Conditions

Let X₁ and X₂ be the distances from the two slits to a point on the screen.

$$
\text{bright: }|X_1-X_2|=n\lambda,\qquad \text{dark: }|X_1-X_2|=\left(n+\tfrac12\right)\lambda,\qquad n=0,1,2,\dots
$$

### Distance of the nth maximum from the centre

Let y_n be the distance from the centre of the screen to the nth bright fringe. The slits are d/2 above and below the axis, so

$$
X_1^2=D^2+\left(y_n+\frac d2\right)^2,\qquad X_2^2=D^2+\left(y_n-\frac d2\right)^2
$$

Subtract. D² cancels and the squares give

$$
X_1^2-X_2^2=2y_nd\quad\Rightarrow\quad y_n=\frac{(X_1+X_2)(X_1-X_2)}{2d}
$$

D is about 1 m, while y_n and d are about a millimetre. So X₁ ≈ X₂ ≈ D and X₁ + X₂ ≈ 2D:

$$
y_n=(X_1-X_2)\frac Dd
$$

For a maximum X₁ − X₂ = nλ, and so

$$
\boxed{y_n=n\,\frac{\lambda D}{d}}
$$

Neighbouring fringes are all the same distance apart, Δy = λD/d.

> **SRK's tip:** This derivation was asked in the Calicut examination of April 2026. Draw the figure, write the two Pythagoras equations, subtract them, and say clearly where you use D ≫ d.

## 3. The diffraction grating

A grating has thousands of slits at equal distances d. The maxima are at the same places as for two slits,

$$
d\sin\theta=n\lambda,\qquad n=1,2,3,\dots
$$

but they are much **sharper**, because the waves from so many slits cancel everywhere else. A grating can separate wavelengths that are very close together.

### Why gratings fail for X rays

For visible light λ ≈ 500 nm and a good grating has d ≈ 1700 nm, so the angles are large. For X rays λ ≈ 0.1 nm. The same grating would give θ ≈ 0.003°, which cannot be seen. We need slits about 0.1 nm apart. Nature provides them: the atoms of a crystal (next note).

## 4. Physical significance

- Interference can be explained **only** with waves. To get a dark place, something must be able to cancel something. Energy or particles alone cannot do that, because they are never negative.
- Measuring fringes is measuring λ. That is why interference is the tool for finding wavelengths, here for light and X rays and in Module 3 for electrons.

## 5. Worked examples

### Example A: sodium light

λ = 589.0 nm, d = 1.05 mm, D = 2.357 m:

$$
\Delta y=\frac{\lambda D}{d}=\frac{(589.0\times10^{-9})(2.357)}{1.05\times10^{-3}}=1.32\ \text{mm}
$$

### Example B: finding the wavelength

With d = 0.20 mm and D = 1.5 m the fifth bright fringe is 22.5 mm from the centre. λ = y₅d/(5D) = (22.5 × 10⁻³)(0.20 × 10⁻³)/7.5 = **600 nm**.

### Example C: a grating

A grating has 600 lines per mm, so d = 1/600 mm = 1667 nm. For λ = 500 nm the first order is at sin θ = 0.300, θ = **17.5°**. The highest order is the largest n with nλ/d < 1, so n = **3**.

## 6. Summary

> **Summary:** Waves add their fields. Bright fringes appear where the path difference is nλ. For two slits y_n = nλD/d, for a grating d sin θ = nλ. Interference proves that light has a wave nature.
