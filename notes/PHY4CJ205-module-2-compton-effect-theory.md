---
title: "The Compton Effect: Theory"
date: 2027-01-01
order: 9
unit: 13
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.4. This note explains the ideas in my own words.

## 1. Light that bounces off electrons

Send X rays into matter. Some of them are scattered to the side.

- **Wave theory:** the field shakes the electrons at its own frequency, and they send out waves of the **same** frequency. The wavelength must not change.
- **Photon theory:** a photon **collides** with an electron, as one ball with another. It gives some energy to the electron. So the scattered photon has less energy, and that means a **longer** wavelength.

Arthur Compton found in 1923 that the wavelength does get longer.

## 2. Setting up the collision

The electron is almost free and at rest. The photon has the energy E and momentum p before, E′ and p′ after. It is scattered through θ. The electron goes off at the angle φ with the total energy E_e and momentum p_e.

$$
E=\frac{hc}{\lambda},\quad p=\frac Ec,\qquad E'=\frac{hc}{\lambda'},\quad p'=\frac{E'}c
$$

The electron may become fast, so we use relativistic formulas.

**Energy:**

$$
E+m_ec^2=E'+E_e
$$

**Momentum along x and y:**

$$
p=p_e\cos\phi+p'\cos\theta,\qquad 0=p_e\sin\phi-p'\sin\theta
$$

## 3. Derivation

We measure the photon, not the electron. So we must get rid of φ, p_e and E_e.

### Remove φ

Write p_e cos φ = p − p′ cos θ and p_e sin φ = p′ sin θ. Square and add:

$$
p_e^2=p^2-2pp'\cos\theta+p'^2
$$

### Use the relativistic energy of the electron

From energy conservation E_e = E + m_ec² − E′. Put this into E_e² = (p_ec)² + (m_ec²)²:

$$
(E+m_ec^2-E')^2=c^2(p^2-2pp'\cos\theta+p'^2)+(m_ec^2)^2
$$

With pc = E and p′c = E′ the right side is E² − 2EE′ cos θ + E′² + (m_ec²)². Multiply out the left side:

$$
E^2+E'^2+(m_ec^2)^2+2Em_ec^2-2EE'-2E'm_ec^2
$$

The squares cancel on both sides:

$$
m_ec^2(E-E')=EE'(1-\cos\theta)
$$

Divide by EE′m_ec²:

$$
\boxed{\frac1{E'}-\frac1E=\frac1{m_ec^2}(1-\cos\theta)}
$$

### In wavelengths

Put 1/E = λ/hc:

$$
\boxed{\lambda'-\lambda=\frac h{m_ec}(1-\cos\theta)}
$$

The quantity h/m_ec = 2.426 × 10⁻³ nm = 2.426 pm is the **Compton wavelength** of the electron. (It is not the wavelength of the electron, only a convenient name for the constant.)

[[sim:ptcompt]]

## 4. What the formula tells us

- The shift does **not** depend on the wavelength or on the material. It depends only on the angle.
- θ = 0: no shift. θ = 90°: 2.43 pm. θ = 180°: the largest shift, **4.85 pm**.
- For visible light (500 nm) the shift is one part in 10⁵. For X rays of 0.07 nm it is some per cent. That is why the effect is studied with X rays and gamma rays.

### Energy of the electron

$$
K=E-E'=E\,\frac{(E/m_ec^2)(1-\cos\theta)}{1+(E/m_ec^2)(1-\cos\theta)}
$$

It is largest for backward scattering (θ = 180°).

### Why an electron cannot swallow the photon

A **free** electron cannot absorb a photon completely. Put E′ = 0 into the two laws: they would give p_e = E/c and also K = E, which is possible only for a particle without mass. In the photoelectric effect the electron is **bound**, and the whole metal takes up momentum.

> **SRK's tip:** The factor is (1 − cos θ). For θ > 90° the cosine is negative, so the factor is **larger** than 1. Forgetting this sign is the most common mistake.

## 5. Worked examples

### Example A: 60° scattering

X rays of 0.2400 nm are Compton scattered and observed at 60.0°.

**(a)** λ′ = 0.2400 + 0.002426(1 − 0.500) = **0.2412 nm**.

**(b)** E′ = 1240/0.2412 = **5141 eV**.

**(c)** E = 1240/0.2400 = 5167 eV, so the electron gets K = **26 eV**.

**(d)** Direction of the electron: p_x = E − E′ cos θ = 5167 − 2570 = 2597 eV/c, p_y = E′ sin θ = 4452 eV/c. tan φ = 4452/2597 gives φ = **59.7°**.

### Example B: gamma rays of 0.662 MeV at 60°

1/E′ = 1/0.662 + 0.500/0.511 = 1.511 + 0.978 = 2.489 MeV⁻¹. E′ = **0.402 MeV** and K = **0.260 MeV**.

### Example C: back-scattering

For E much larger than m_ec² and θ = 180°, 1/E′ ≈ 2/m_ec², so E′ ≈ 0.511/2 = **0.256 MeV**, whatever E is. Gamma detectors always show this extra peak.

## 6. Summary

> **Summary:** The photon collides with an electron like a particle with E = hf and p = h/λ. Conservation of energy and momentum gives λ′ − λ = (h/m_ec)(1 − cos θ). The shift depends only on the angle and is at most 4.85 pm.
