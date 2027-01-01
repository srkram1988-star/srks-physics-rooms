---
title: "The Classical Theory and the Ultraviolet Catastrophe"
date: 2027-01-01
order: 7
unit: 12
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.3 (classical theory of thermal radiation). This note explains the ideas in my own words.

## 1. The plan

We want the energy density u(λ) of the radiation in a cavity at the temperature T. Classical physics does it in three steps.

1. Count the **standing waves** that fit into the cavity in each interval of wavelength.
2. Give each wave its **average energy**.
3. Divide by the volume and turn u into I with the factor c/4.

## 2. Step 1: counting standing waves

Inside a box with metal walls only standing waves can exist, with nodes at the walls. In a cube of side L this means, for each direction, a whole number of half waves. The three whole numbers n_x, n_y, n_z and the wavelength are connected by

$$
n^2=n_x^2+n_y^2+n_z^2=\left(\frac{2L}{\lambda}\right)^2
$$

Each wave is a point with whole-number coordinates in a space with the axes n_x, n_y, n_z. All numbers are positive, so we use one eighth of a sphere. The number of points in a shell of radius n and thickness dn is ⅛(4πn²dn). Each wave can have **two polarizations**, so multiply by 2:

$$
dN=2\cdot\tfrac18\cdot4\pi n^2\,dn=\pi n^2\,dn
$$

With n = 2L/λ and dn = (2L/λ²)dλ (we need only the size) and V = L³:

$$
\boxed{N(\lambda)\,d\lambda=\frac{8\pi V}{\lambda^4}\,d\lambda}
$$

There are more and more waves towards **short** wavelengths, without any limit.

## 3. Step 2: the average energy

The waves are kept up by small **oscillators** in the walls. Classical statistics says how many oscillators have an energy between E and E + dE at the temperature T (Maxwell–Boltzmann):

$$
N(E)\,dE=\frac{N}{kT}\,e^{-E/kT}\,dE
$$

Every energy is allowed. The average is

$$
E_{av}=\frac1N\int_0^\infty E\,N(E)\,dE=\frac1{kT}\int_0^\infty E\,e^{-E/kT}\,dE=\frac{(kT)^2}{kT}=kT
$$

It is the **same for every wavelength**.

## 4. Step 3: the Rayleigh–Jeans formula

$$
u(\lambda)=\frac{N(\lambda)}{V}\,kT=\frac{8\pi}{\lambda^4}\,kT,\qquad I(\lambda)=\frac c4\,u(\lambda)
$$

$$
\boxed{I(\lambda)=\frac{2\pi c}{\lambda^4}\,kT}
$$

[[sim:ptheat m=rj T=5800]]

### Comparison with experiment

- At **long** wavelengths it agrees well.
- At **short** wavelengths it grows without limit, while the measured intensity goes to **zero**.
- The total intensity would be infinite. Every warm body would pour out endless ultraviolet light and X rays.

This failure is the **ultraviolet catastrophe**.

## 5. Physical significance

The result is not due to a mistake in the mathematics. Counting waves is right (Planck uses the same number). The mistake must be in the **average energy kT**. The catastrophe shows that classical ideas about energy are wrong for fast oscillations. This was the first crack in classical physics, and quantum theory came out of it.

> **SRK's tip:** Remember where the two theories part. Both use 8π/λ⁴ for the number of waves. Rayleigh and Jeans multiply by **kT**, Planck by **hf/(e^{hf/kT} − 1)**.

## 6. Worked examples

### Example A: counting

How many standing waves between 500 nm and 501 nm are there in 1 cm³? N = 8πV dλ/λ⁴ = 8π(10⁻⁶)(10⁻⁹)/(5 × 10⁻⁷)⁴ = **4.0 × 10¹¹**.

### Example B: how wrong is it?

At the peak of a blackbody, hc/λkT = 4.965. The classical formula gives there (e^{4.965} − 1)/4.965 = **28.7 times** the true value.

### Example C: a long wavelength

For T = 2000 K and λ = 0.10 mm, hc/λkT = 1.44 × 10⁻²/(10⁻⁴ × 2000) = 0.072. The ratio is (e^{0.072} − 1)/0.072 = **1.04**. Here the classical theory is only 4 % too high.

## 7. Summary

> **Summary:** Classical theory counts 8πV dλ/λ⁴ standing waves and gives each the energy kT. The result I = 2πckT/λ⁴ (Rayleigh–Jeans) is right for long waves but goes to infinity for short ones. This is the ultraviolet catastrophe.
