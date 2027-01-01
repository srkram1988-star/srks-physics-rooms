---
title: "Photons and Atoms, Bremsstrahlung and X Rays"
date: 2027-01-01
order: 11
unit: 14
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.5 (interactions with atoms, bremsstrahlung). This note explains the ideas in my own words.

## 1. Photons and atoms

An atom gives off or takes up radiation in whole photons.

### Emission

An atom at rest goes from the internal energy E_i to E_f and sends out a photon of energy E. The photon carries the momentum E/c. So the atom must **recoil** with the same momentum the other way and has a small kinetic energy K:

$$
E_i=E_f+K+E\quad\Rightarrow\quad E=(E_i-E_f)-K
$$

### Absorption

The atom takes up the photon and is pushed forward:

$$
E_i+E=E_f+K\quad\Rightarrow\quad E_f-E_i=E-K
$$

### How large is the recoil?

The momentum is p = E/c and the atom is slow, so

$$
K=\frac{p^2}{2M}=\frac{E^2}{2Mc^2}
$$

For light and ordinary X rays this is far smaller than E and can be left out. The photon energy is then the difference of two energies of the atom. This is the key to the structure of atoms in Module 4.

## 2. Bremsstrahlung

An accelerated charge radiates. When a fast electron is **slowed down** in matter it gives out photons. The German name **Bremsstrahlung** means “braking radiation”.

### An X-ray tube

Electrons from a hot cathode C are accelerated through the potential difference V and hit a metal anode A. Before the impact each electron has the kinetic energy K = eV.

[[sim:ptxray]]

If an electron has K before and K′ after a collision with an atom, the photon has

$$
hf=\frac{hc}\lambda=K-K'
$$

(The heavy atom takes up momentum but hardly any energy.) An electron makes many collisions and loses a different energy in each. So the photons have **all** energies up to a limit, and the spectrum is **continuous**.

### The shortest wavelength

The largest photon energy comes when an electron loses everything in **one** collision, K′ = 0:

$$
\boxed{\lambda_{min}=\frac{hc}K=\frac{hc}{eV}}
$$

In numbers, λ_min = 1240/V nm with V in volts. This is the **Duane–Hunt law**.

## 3. Physical significance

- The sharp limit λ_min cannot be explained by waves. It is the photon law again.
- λ_min depends **only on the voltage**. The metal of the anode and the current do not matter. More current gives more photons, not harder ones.
- Bremsstrahlung is the photoelectric effect **run backwards**:

$$
\text{electron}\rightarrow\text{electron}+\text{photon},\qquad \text{electron}+\text{photon}\rightarrow\text{electron}
$$

- Neither can happen with a **free** electron alone. A heavy atom must be near to take up momentum.

> **SRK's tip:** λ_min is the only sharp number of the continuous spectrum. If a question gives λ_min, the tube voltage is simply 1240/λ_min.

## 4. Worked examples

### Example A: an X-ray tube at 25 kV

λ_min = 1240/25 000 = **0.0496 nm**.

### Example B: voltage from λ_min

The spectrum of a tube ends at 0.0310 nm. V = 1240/0.0310 = **40 kV**.

### Example C: recoil of an iron atom

An iron atom (Mc² ≈ 56 × 931.5 = 52 200 MeV) sends out an X ray of 6.4 keV. p = **6.4 keV/c** and

$$
K=\frac{(6.4\times10^3)^2}{2(5.22\times10^{10})}\ \text{eV}=3.9\times10^{-4}\ \text{eV}
$$

This is quite negligible.

### Example D: in and out

An atom absorbs a photon of 375 nm and at once sends out one of 580 nm. It keeps 1240/375 − 1240/580 = 3.307 − 2.138 = **1.17 eV**.

## 5. Summary

> **Summary:** Atoms absorb and emit whole photons, with a tiny recoil K = E²/2Mc². Electrons that are stopped in matter give a continuous X-ray spectrum with a sharp lower limit λ_min = hc/eV, which depends only on the voltage.
