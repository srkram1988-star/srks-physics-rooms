---
title: "Diffraction from Nanoparticles: the Scherrer Formula"
order: 10
unit: 21
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 7.5.6 (Figs. 7.25 and 7.26). This note explains the ideas in my own words.

## 1. The question

The peaks of a nanocrystal are broad. Can the width tell the size? Yes. Scherrer found a simple formula for it. It is one of the most used formulas in nanoscience.

## 2. Why is a small crystal different?

Take a crystal with planes $0,1,2,\dots,m$ and a total thickness $T=md$. At the Bragg angle $\theta_B$ neighbouring planes differ by exactly one wavelength.

Now change the angle a little, so that neighbours differ by 1.01 λ. Plane 0 and plane 50 then differ by 50.5 λ: they are out of step and **cancel**. Plane 1 cancels with plane 51, and so on. In a large crystal every plane finds a partner which cancels it, so the intensity is zero.

If the crystal has only 20 planes, **there is no plane 50**. The cancelling is not complete, and some intensity remains at this angle. So the peak is wide.

## 3. Derivation (Fig. 7.25)

Let $\theta_1$ (a little larger than $\theta_B$) and $\theta_2$ (a little smaller) be the angles where the intensity first becomes zero. There the first and the last plane differ by one wavelength more, or less, than at the peak:

$$
(m+1)\lambda=2T\sin\theta_1
$$

$$
(m-1)\lambda=2T\sin\theta_2
$$

(With this condition each plane in the upper half cancels one in the lower half.) Subtract the two:

$$
2\lambda=2T(\sin\theta_1-\sin\theta_2)\quad\Rightarrow\quad\lambda=T(\sin\theta_1-\sin\theta_2)
$$

Use the identity for the difference of two sines:

$$
\lambda=2T\cos\!\left(\frac{\theta_1+\theta_2}{2}\right)\sin\!\left(\frac{\theta_1-\theta_2}{2}\right)
$$

Both angles are very near $\theta_B$, so $(\theta_1+\theta_2)/2=\theta_B$, and for a small angle $\sin x\approx x$.

The peak is nearly a triangle with its base from $2\theta_2$ to $2\theta_1$. Its width at **half** the height is half the base:

$$
\beta=\tfrac12(2\theta_1-2\theta_2)=\theta_1-\theta_2
$$

Put this in:

$$
\lambda=2T\cos\theta_B\;\frac{\beta}{2}\quad\Rightarrow\quad T=\frac{\lambda}{\beta\cos\theta_B}
$$

A more careful calculation, for real shapes of crystals, brings in a factor close to one:

$$
T=\frac{0.9\,\lambda}{\beta\cos\theta_B}
$$

This is the **Scherrer formula**. $\beta$ is the full width at half maximum (FWHM) on the **2θ** axis, in **radians**.

[[sim:nscherrer]]

**Use it.** Wait for the peak, then move the gold lines to its half height. Compare your size with the true size.

> **SRK's tip:** Three mistakes cost marks: β left in **degrees**, $\cos2\theta$ in place of $\cos\theta$, and the forgotten width of the instrument.

## 4. When does it work?

- Good for about **2 to 100 nm**. Above 100 nm the width is smaller than that of the instrument. Below 2 nm there are too few planes, and the peaks run together.
- It gives the size of the **crystal**, not of the particle. A particle may hold several crystals, or have an amorphous skin.
- It gives an **average**, along the direction normal to the planes.
- **Strain** also makes peaks broad. Strain grows as $\tan\theta$ and size as $1/\cos\theta$, so several peaks can separate the two.

The instrument itself has a width $\beta_i$. For Gaussian peaks the true width is

$$
\beta=\sqrt{\beta_{\text{measured}}^2-\beta_i^2}
$$

**Mechanics comparison.** To know the frequency of a swing exactly you must count many swings. If it stops after five, you know the frequency only roughly. A small crystal is a short count, so its angle is not sharp.

## 5. Worked examples

### Example A: ZnS

The (111) peak of ZnS at $2\theta=28.5^\circ$ has β = 1.66° (Cu Kα, 0.154 nm). In radians β = 0.0290, and cos 14.25° = 0.969.

$$
T=\frac{0.9\times0.154}{0.0290\times0.969}=4.9\ \text{nm}
$$

With $d=0.313$ nm this is only 16 planes. Fig. 7.26 of the book shows such a broad ZnS peak.

### Example B: the degree mistake

If you put β = 1.66 without changing it to radians, you get 0.086 nm, smaller than an atom. Always check that the answer is possible.

### Example C: correction

Measured β = 0.50°, instrument 0.30°, $2\theta=40^\circ$. True β = $\sqrt{0.25-0.09}=0.40^\circ=0.00698$ rad.

$$
T=\frac{0.1386}{0.00698\times0.940}=21\ \text{nm}
$$

Without correction we would say 17 nm.

### Example D: why not above 100 nm?

For $T=100$ nm at $2\theta=30^\circ$: $\beta=0.1386/(100\times0.966)=1.43\times10^{-3}$ rad = **0.08°**, about the width of an ordinary instrument.

## 6. Summary

> **Summary:** A small crystal has too few planes to cancel the waves beside the Bragg angle, so its peaks are broad. From $(m\pm1)\lambda=2T\sin\theta_{1,2}$ one gets $T=\lambda/\beta\cos\theta_B$, and more exactly $T=0.9\lambda/\beta\cos\theta_B$ (Scherrer). β is the width at half height in radians on the 2θ axis. The formula is good from about 2 to 100 nm and gives the average size of the crystals.
