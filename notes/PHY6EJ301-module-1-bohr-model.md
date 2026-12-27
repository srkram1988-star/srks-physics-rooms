---
title: "Quantum Behaviour: Bohr’s Model of the Atom"
date: 2026-12-27
order: 3
unit: 1
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, sections 5.3 and 5.3.1 (Eqs. 5.7 – 5.14). This note explains the ideas in my own words.

At the size of an atom, classical physics fails. Bohr's model was the first quantum rule that worked, and its formulas return later for excitons and quantum dots.

## 1. Why the classical atom collapses

An electron of charge −e circles a nucleus of charge +Ze. The electric pull supplies the centripetal force:

$$
\frac{1}{4\pi\epsilon_0}\frac{Ze^2}{r^2}=\frac{m_ev^2}{r}
$$

So the kinetic energy is half the size of the potential energy, and the total is

$$
E=\frac{1}{2}m_ev^2-\frac{1}{4\pi\epsilon_0}\frac{Ze^2}{r}=-\frac{1}{4\pi\epsilon_0}\frac{Ze^2}{2r}
$$

Nothing here fixes r. A circling charge should also radiate, lose energy and spiral into the nucleus. Real atoms do not do this.

**Mechanics comparison.** A satellite may circle the Earth at any height you like, and air drag makes it spiral down. An electron in an atom may not: only certain orbits exist, and there is a lowest one.

## 2. Bohr's rule

Bohr assumed that the angular momentum comes only in whole multiples of h/2π:

$$
L=m_evr=\frac{nh}{2\pi}=n\hbar,\qquad n=1,2,3,\ldots
$$

Put v = nħ/(m_e r) into the force equation and solve for r:

$$
r_n=\frac{n^2a_0}{Z},\qquad a_0=\frac{\epsilon_0h^2}{\pi m_ee^2}=0.053\ \text{nm}
$$

$$
E_n=-\frac{Z^2}{n^2}\,\frac{m_ee^4}{8\epsilon_0^2h^2}=-\frac{13.6\,Z^2}{n^2}\ \text{eV}
$$

a₀ is the **Bohr radius**, the size of a hydrogen atom.

[[sim:bohrnano]]

## 3. Why these orbits?

Section 5.3.2 gives the reason. An electron is also a wave with λ = h/(m_e v). Bohr's rule says 2πr = nh/(m_e v) = **nλ**: a whole number of waves must fit round the orbit. Choose "Electron wave" in the panel and count them.

> **SRK's tip:** Radius grows as **n²**, energy goes as **1/n²**, speed as **1/n**. For higher Z: radius ÷ Z, energy × Z².

## 4. Light from the atom

When the electron jumps between two orbits, the energy difference is carried by one photon:

$$
\frac{hc}{\lambda}=13.6\,Z^2\left(\frac{1}{n_f^2}-\frac{1}{n_i^2}\right)\text{eV},\qquad \lambda(\text{nm})=\frac{1240}{\Delta E(\text{eV})}
$$

## 5. Why nanoscience needs this

- An **exciton** is an electron and a hole circling each other in a crystal. Its size and energy follow from the Bohr formulas after changing the mass and adding the dielectric constant (see the note on excitons).
- In a **quantum dot** the electron also has separate energy levels, and a jump between them gives one colour. Changing the dot's size changes the colour.

## 6. Worked examples

### Example A: exercise 11, singly ionised helium

He⁺ has one electron and Z = 2. In the ground state E₁ = −13.6 × 2² = −54.4 eV, so **54.4 eV** is needed to remove the electron.

### Example B: exercise 9, how fast does the proton move?

In hydrogen the electron's speed is v = e²/(4πε₀ħ) = 2.19 × 10⁶ m/s. Electron and proton circle their common centre of mass with equal and opposite momentum, so

$$
v_p=\frac{m_e}{m_p}v_e=\frac{2.19\times10^6}{1836}\approx1.19\times10^3\ \text{m/s}
$$

### Example C: exercise 8, gravity against electricity

Both forces go as 1/r², so the ratio does not depend on r:

$$
\frac{F_{\text{elec}}}{F_{\text{grav}}}=\frac{e^2/4\pi\epsilon_0}{Gm_em_p}\approx2.3\times10^{39}
$$

Gravity plays no part inside atoms.

## 7. Summary

> **Summary:** Bohr's rule L = nħ stops the classical collapse and gives r_n = n²a₀/Z and E_n = −13.6 Z²/n² eV. It means that n whole electron waves fit round orbit n. Jumps between orbits give photons of energy ΔE. The same formulas, with new masses and a dielectric constant, describe excitons.
