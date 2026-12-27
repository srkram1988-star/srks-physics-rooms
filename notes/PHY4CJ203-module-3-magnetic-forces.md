---
title: "Magnetic Forces: the Lorentz Force Law"
date: 2026-12-27
order: 2
unit: 10
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.1.2 (Eqs. 5.1 – 5.11, Examples 5.1, 5.2, Problems 5.1 – 5.3). This note explains the ideas in my own words.

## 1. The Lorentz force law

The magnetic force on a charge Q moving with velocity **v** in a field **B** is

$$
\mathbf{F}_{\text{mag}}=Q\,(\mathbf{v}\times\mathbf{B})
$$

With both fields present,

$$
\mathbf{F}=Q\,[\mathbf{E}+(\mathbf{v}\times\mathbf{B})]
$$

This is not derived from anything; it is a basic law, justified by experiments like the two wires of section 5.1.1. The unit of B, the **tesla**, is 1 T = 1 N/(A m).

> **SRK's tip:** **F** = Q**v** × **B** is perpendicular to **v** and to **B**. Use the right hand: fingers along **v**, curl them towards **B**; the thumb gives the force on a **positive** charge. For a negative charge, reverse it.

## 2. Example 5.1: cyclotron motion

In a uniform **B**, a charge moving perpendicular to the field feels a force of fixed size QvB, always at right angles to its velocity: exactly what is needed for **uniform circular motion**.

$$
QvB=\frac{mv^2}{R}\quad\Rightarrow\quad p=mv=QBR
$$

This **cyclotron formula** is how particle physicists measure momentum: send the particle through a known field and measure the radius of its track. The angular frequency

$$
\omega=\frac{QB}{m}
$$

does **not** depend on the speed: faster particles go round bigger circles in the same time.

If the velocity also has a part v∥ along **B**, that part is untouched, and the path becomes a **helix** of radius mv⊥/(QB).

[[sim:lorentz3d]]

**Mechanics comparison.** A stone whirled on a string: the tension always points to the centre, perpendicular to the velocity, and the stone moves round a circle at constant speed. The magnetic force plays the part of the string.

## 3. Example 5.2: cycloid motion in crossed E and B

Let **B** = B x̂ and **E** = E ẑ, and release a positive charge from rest at the origin. Newton's second law, component by component, gives

$$
\ddot{y}=\omega\dot{z},\qquad\ddot{z}=\omega\left(\frac{E}{B}-\dot{y}\right),\qquad\omega=\frac{QB}{m}
$$

With the particle starting from rest at the origin, the solution is

$$
y(t)=\frac{E}{\omega B}(\omega t-\sin\omega t),\qquad z(t)=\frac{E}{\omega B}(1-\cos\omega t)
$$

This is a **cycloid**: the path of a spot on the rim of a wheel of radius R = E/(ωB) rolling along the y axis at speed

$$
u=\frac{E}{B}
$$

Surprisingly, the overall drift is **perpendicular** to **E**, not along it. Choose "Cycloid" in the panel.

## 4. Magnetic forces do no work

In time dt the charge moves d**l** = **v** dt, so

$$
dW_{\text{mag}}=\mathbf{F}_{\text{mag}}\cdot d\mathbf{l}=Q(\mathbf{v}\times\mathbf{B})\cdot\mathbf{v}\,dt=0
$$

because **v** × **B** is perpendicular to **v**. A magnetic force can **change the direction** of motion but never the **speed**. In the panel, the kinetic energy readout never changes.

> **SRK's tip:** **Magnetic forces do no work.** When a magnet seems to do work (lifting a scrap car), some other agent supplies the energy; the magnetic force only redirects it (see section 5.1.3, Example 5.3).

## 5. Worked examples

### Example A: a proton in a field

A proton moves at 5 × 10⁵ m/s perpendicular to a 0.1 T field:

$$
R=\frac{mv}{qB}=\frac{(1.67\times10^{-27})(5\times10^5)}{(1.6\times10^{-19})(0.1)}=5.2\ \text{cm},\qquad T=\frac{2\pi m}{qB}=0.66\ \mu\text{s}
$$

### Example B: Problem 5.3 (J. J. Thomson's e/m experiment)

(a) Crossed **E** and **B** perpendicular to the beam: no deflection when qE = qvB, so v = E/B (a **velocity selector**; choose it in the panel).

(b) With **E** switched off the beam bends on a circle of radius R = mv/(qB), so

$$
\frac{q}{m}=\frac{v}{BR}=\frac{E}{B^2R}
$$

## 6. Summary

> **Summary:** The Lorentz force law is F = Q[E + v × B]. In a uniform B a charge moves on a circle (p = QBR, ω = QB/m) or a helix; in crossed E and B released from rest it follows a cycloid drifting at E/B perpendicular to E. Because v × B is perpendicular to v, magnetic forces never do work.
