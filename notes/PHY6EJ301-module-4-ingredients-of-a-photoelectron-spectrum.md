---
title: "Ingredients of a Photoelectron Spectrum"
order: 12
unit: 22
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.6.8.1, with the surface sensitivity from 7.6.9.1 (Eq. 7.40, Fig. 7.46). This note explains the ideas in my own words.

## 1. More than one line for each level

If nothing else happened, each level would give one sharp line. A real spectrum has shifted lines, pairs, small side peaks and steps. Each of these details has a cause and carries information. The book lists seven.

[[sim:nxpsfine]]

## 2. The seven ingredients

### Chemical shift

When an atom gives away outer electrons, the electrons that remain are held more strongly, since fewer are left to screen the nucleus. Their binding energy **rises**. When an atom gains electrons, it falls.

Silicon: Si 2p is at 99.4 eV in pure silicon and near 103.5 eV in SiO₂. The shift of 4 eV tells that the silicon is oxidised.

### Valence band

The outermost electrons, 0 to about 10 eV below the Fermi level, show the **density of states**. Take it with different photon energies: s, p and d electrons answer with different strengths, so they can be told apart.

### Auger peaks

The hole left by the photoelectron is filled by an electron from above. The energy set free may push out a **second** electron, the Auger electron. Its kinetic energy depends only on the levels of the atom, **not on the photon**.

> **SRK's tip:** To find an Auger peak **change the source**. On the kinetic energy scale the Auger peak stays and the photoelectron peaks move. On the binding energy scale it is the reverse.

### Spin–orbit splitting

A hole in a p, d or f shell has its spin along or against its orbital motion: $j=l\pm\tfrac12$. The level gives **two** peaks, with areas in the ratio of the number of states $2j+1$:

| Shell | j values | Ratio of areas |
|---|---|---|
| s | 1/2 | single |
| p | 1/2, 3/2 | 1 : 2 |
| d | 3/2, 5/2 | 2 : 3 |
| f | 5/2, 7/2 | 3 : 4 |

The splitting grows with atomic number, and for one atom it falls as the principal quantum number $n$ rises.

### Multiplet splitting

Some ions have unpaired electrons, such as Fe³⁺ with five 3d spins all parallel. Remove one 3s electron. The 3s electron that stays may be **parallel** or **antiparallel** to the 3d spins, and the two cases differ by a few eV. So 3s gives two peaks. The splitting tells about the **magnetic moment** of the ion.

### Satellites

While the photoelectron leaves, another electron may be lifted:

- to a higher bound level: **shake-up**;
- out of the atom: **shake-off**.

The photoelectron pays for this. It comes with less kinetic energy, so the satellite lies on the **higher binding energy** side. CuO shows strong satellites about 7 to 10 eV above the main line; metallic Cu does not.

### Plasmon loss

On its way out the electron may set all the conduction electrons swinging together (a **plasmon**). It loses $\hbar\omega_p$ each time. In the units of the book (C.G.S.) and in SI units:

$$
\omega_p^2=\frac{4\pi Ne^2}{m}\ \ (\text{CGS}),\qquad \omega_p^2=\frac{Ne^2}{\varepsilon_0m}\ \ (\text{SI})
$$

A row of weaker and weaker peaks appears at the distances $\hbar\omega_p,\,2\hbar\omega_p,\dots$ on the high binding energy side. Plasmons at the surface have the smaller energy $\hbar\omega_p/\sqrt2$.

## 3. Surface sensitivity (Fig. 7.46)

The number of electrons that arrive without loss from a depth $x$ falls as

$$
I=I_0\,e^{-x/(\Lambda\cos\theta)}
$$

$\Lambda$ is the **escape depth** and θ the angle from the normal. It is smallest, **less than 1 nm, for electrons of about 100 to 200 eV**, and grows to some nanometres at 1000 eV or more. 95 % of the signal comes from the depth $3\Lambda\cos\theta$. To see less depth, collect electrons at a low angle to the surface.

**Mechanics comparison.** Runners leave a crowded stadium. Those near the gate come out at full speed. Those from deep inside lose speed by pushing people, and some lose it in equal portions. At the gate we measure only speeds.

## 4. Worked examples

### Example A: plasmon of aluminium

$N=1.81\times10^{29}$ per m³ (three electrons per atom).

$$
\omega_p=\sqrt{\frac{(1.81\times10^{29})(1.6\times10^{-19})^2}{(8.85\times10^{-12})(9.11\times10^{-31})}}=2.4\times10^{16}\ \text{s}^{-1}\ \Rightarrow\ \hbar\omega_p=15.8\ \text{eV}
$$

The measured spacing is 15.3 eV.

### Example B: thickness of an oxide

The signal of pure silicon falls to 54 % when an oxide grows on it. With $\Lambda=3.2$ nm and θ = 0:

$$
x=\Lambda\ln\frac{1}{0.54}=3.2\times0.62=2.0\ \text{nm}
$$

### Example C: Auger or not?

A peak lies at $E_K=918.6$ eV with Al Kα and also with Mg Kα. It does not follow the photon, so it is an **Auger** peak (copper LMM).

### Example D: ratio

The Au 4f₇/₂ and 4f₅/₂ peaks have $2j+1=8$ and 6. Areas **4 : 3**.

## 5. Summary

> **Summary:** A photoelectron spectrum contains chemical shifts, the valence band, Auger peaks, spin–orbit pairs (areas $2j+1$), multiplet splitting in magnetic ions, shake-up and shake-off satellites, and plasmon losses ($\omega_p^2=4\pi Ne^2/m$ in CGS). Loss features lie at higher binding energy. The escape depth, below 1 nm near 100 to 200 eV and a few nm at higher energy, makes the method sensitive to the surface.
