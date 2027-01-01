---
title: "Planck’s Quantum Theory of Thermal Radiation"
date: 2027-01-01
order: 8
unit: 12
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 3.3 (quantum theory of thermal radiation). This note explains the ideas in my own words.

## 1. Planck’s assumption (1900)

Max Planck changed one point of the classical theory. An oscillator of frequency f in the wall cannot have any energy it likes. It can have only

$$
\boxed{E_n=nhf,\qquad n=0,1,2,3,\dots}
$$

It can take up or give off energy only in steps of hf. The energy is **quantized**.

Why does this help? For short waves hf is large. At the temperature T an oscillator can expect about kT. If hf is much larger than kT, the first step is too high, and the oscillator stays at zero. So the short waves get almost no energy.

[[sim:ptosc]]

## 2. The average energy of an oscillator

The number of oscillators with the energy E_n again follows Maxwell–Boltzmann, but now as a sum and not as an integral:

$$
N_n=N\left(1-e^{-hf/kT}\right)e^{-nhf/kT}
$$

The factor in brackets makes the sum of all N_n equal to N, because 1 + y + y² + … = 1/(1 − y) with y = e^{−hf/kT}.

### Derivation of the average

$$
E_{av}=\frac1N\sum_{n=0}^\infty N_nE_n=\left(1-y\right)hf\sum_{n=0}^\infty n\,y^n
$$

To find the sum, differentiate 1 + y + y² + … = 1/(1 − y) with respect to y and multiply by y:

$$
\sum_{n=0}^\infty n\,y^n=\frac{y}{(1-y)^2}
$$

So

$$
\boxed{E_{av}=hf\,\frac{y}{1-y}=\frac{hf}{e^{hf/kT}-1}=\frac{hc/\lambda}{e^{hc/\lambda kT}-1}}
$$

### Two limits

- **Long waves**, hf ≪ kT: e^x ≈ 1 + x, and E_av ≈ hf/(hf/kT) = **kT**. The classical value comes back.
- **Short waves**, hf ≫ kT: E_av ≈ hf e^{−hf/kT}, which goes to **zero** very fast. No catastrophe.

## 3. Planck’s radiation law

Multiply the number of waves 8π/λ⁴ by this average, and then by c/4:

$$
u(\lambda)=\frac{8\pi}{\lambda^4}\,\frac{hc/\lambda}{e^{hc/\lambda kT}-1}
$$

$$
\boxed{I(\lambda)=\frac{2\pi hc^2}{\lambda^5}\,\frac{1}{e^{hc/\lambda kT}-1}}
$$

The curve fits the measurements perfectly at all wavelengths and all temperatures. By fitting, Planck found h = 6.56 × 10⁻³⁴ J s, only 1 % from today’s value.

## 4. The old laws follow from it

### Stefan’s law

Integrate over all λ. Put x = hc/λkT, so λ = hc/xkT and dλ = −(hc/kT)dx/x²:

$$
I=\int_0^\infty I(\lambda)\,d\lambda=\frac{2\pi k^4T^4}{h^3c^2}\int_0^\infty\frac{x^3\,dx}{e^x-1}
$$

The integral is π⁴/15. So I = σT⁴ with

$$
\boxed{\sigma=\frac{2\pi^5k^4}{15\,c^2h^3}}=5.670\times10^{-8}\ \text{W m}^{-2}\,\text{K}^{-4}
$$

### Wien’s law

Set dI/dλ = 0. With x = hc/λkT this leads to

$$
5\left(1-e^{-x}\right)=x\quad\Rightarrow\quad x=4.965
$$

$$
\lambda_{max}T=\frac{hc}{4.965\,k}=2.898\times10^{-3}\ \text{m K}
$$

A measured number (Wien’s constant) is now expressed by h, c and k.

> **SRK's tip:** In the form with x = hc/λkT every question on this topic becomes short. Learn hc/k = 1.439 × 10⁻² m K.

## 5. Physical significance

- This is the **birth of quantum physics**. For the first time the energy of something was allowed only in steps.
- Planck quantized the **oscillators** in the wall. Einstein went one step further in 1905 and quantized the **light** itself.
- The constant h decides where quantum effects show. If h were zero, the steps would vanish and classical physics would be exact.
- Optical pyrometers and infrared thermometers measure T with this law. The cosmic background, measured by the COBE satellite, follows Planck’s curve for 2.725 K so well that the errors cannot be seen on the graph.

## 6. Worked examples

### Example A: intensity in a small interval

A body at 1278 K is observed at its most intense wavelength in an interval of 12.6 nm.

λ_max = 2.898 × 10⁻³/1278 = **2267 nm**. Here hc/λkT = 4.965 and e^{4.965} − 1 = 142.3. Then

$$
I(\lambda)\,d\lambda=\frac{2\pi(6.626\times10^{-34})(2.998\times10^8)^2(12.6\times10^{-9})}{(2.267\times10^{-6})^5\,(142.3)}=552\ \text{W/m}^2
$$

### Example B: average energies

For hf = kT, E_av = kT/(e − 1) = **0.58 kT**. For hf = 5kT it is 5kT/(e⁵ − 1) = **0.034 kT**.

### Example C: twice the peak wavelength

What fraction of the maximum is the intensity at 2λ_max? With x = 4.965 at the peak and 2.483 at 2λ_max,

$$
\frac{I(2\lambda_{max})}{I(\lambda_{max})}=\frac1{2^5}\,\frac{e^{4.965}-1}{e^{2.483}-1}=\frac1{32}\,\frac{142.3}{10.97}=0.405
$$

## 7. Summary

> **Summary:** Planck allowed the oscillators only the energies nhf. The average energy becomes hf/(e^{hf/kT} − 1), which is kT for long waves and zero for short ones. Planck’s law I(λ) = (2πhc²/λ⁵)/(e^{hc/λkT} − 1) fits all data and contains the laws of Stefan and Wien.
