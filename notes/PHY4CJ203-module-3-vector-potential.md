---
title: "The Vector Potential"
date: 2026-12-27
order: 10
unit: 13
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 5.4.1 (Eqs. 5.61–5.73, Examples 5.11 and 5.12). This note explains the ideas in my own words.

## 1. Why a vector potential?

In electrostatics, ∇ × **E** = 0 allowed us to write **E** = −∇V. In magnetostatics, ∇ · **B** = 0 allows us to write

$$
\mathbf{B}=\nabla\times\mathbf{A}
$$

because a field with zero divergence is always the curl of something (Theorem 2 of Sect. 1.6.2). The potential takes care of ∇ · **B** = 0 automatically, since the divergence of a curl is always zero.

## 2. Gauge freedom and ∇ · A = 0

Adding a constant to V does not change **E**. In the same way, adding the gradient of any scalar λ to **A** does not change **B**, because ∇ × ∇λ = 0. We use this freedom to choose

$$
\nabla\cdot\mathbf{A}=0
$$

This is always possible: it only requires solving ∇²λ = −∇ · **A**₀, which is Poisson's equation, and we know how to solve that.

## 3. A from the current

Ampère's law becomes ∇ × (∇ × **A**) = ∇(∇ · **A**) − ∇²**A** = μ₀**J**, and with ∇ · **A** = 0

$$
\nabla^2\mathbf{A}=-\mu_0\mathbf{J}
$$

That is three Poisson equations, one for each Cartesian component. If **J** vanishes at infinity, the solution is read off from V = (1/4πε₀)∫ρ/𝓇 dτ′:

$$
\mathbf{A}(\mathbf{r})=\frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')}{\sscr}\,d\tau',\qquad
\mathbf{A}=\frac{\mu_0I}{4\pi}\int\frac{d\mathbf{l}'}{\sscr},\qquad
\mathbf{A}=\frac{\mu_0}{4\pi}\int\frac{\mathbf{K}}{\sscr}\,da'
$$

> **SRK's tip:** A usually points the same way as the current. If all the current flows one way, A points that way too.

Unlike V, **A** is still a vector, and since magnetic forces do no work, it is not a potential energy per unit charge. A scalar potential B = −∇U is impossible in general, because ∇ × ∇U = 0 would contradict Ampère's law.

[[sim:vecpota]]

## 4. Example 5.11: a spinning charged shell

A spherical shell of radius R with surface charge σ spins at angular velocity ω about the z axis. With **K** = σ**v** and **v** = **ω** × **r**′, the integral gives

$$
\mathbf{A}(r,\theta,\phi)=\begin{cases}\dfrac{\mu_0R\omega\sigma}{3}\,r\sin\theta\,\hat{\boldsymbol{\phi}}, & r\le R\\[3mm]\dfrac{\mu_0R^4\omega\sigma}{3}\,\dfrac{\sin\theta}{r^2}\,\hat{\boldsymbol{\phi}}, & r\ge R\end{cases}
$$

Inside, the field is **uniform**:

$$
\mathbf{B}=\nabla\times\mathbf{A}=\frac{2}{3}\mu_0\sigma R\,\boldsymbol{\omega}
$$

## 5. Example 5.12: a long solenoid

Here the current runs to infinity, so the integral formula fails. But Stokes' theorem gives a neat trick:

$$
\oint\mathbf{A}\cdot d\mathbf{l}=\int(\nabla\times\mathbf{A})\cdot d\mathbf{a}=\int\mathbf{B}\cdot d\mathbf{a}=\Phi
$$

This is Ampère's law with **B** → **A** and μ₀I_enc → Φ (the magnetic flux). With B = μ₀nI inside, A is circumferential, and a circle of radius s gives

$$
A(2\pi s)=\mu_0nI\,\pi s^2\ \Rightarrow\ \mathbf{A}=\frac{\mu_0nI}{2}\,s\,\hat{\boldsymbol{\phi}}\ (s\le R);\qquad
A(2\pi s)=\mu_0nI\,\pi R^2\ \Rightarrow\ \mathbf{A}=\frac{\mu_0nI}{2}\,\frac{R^2}{s}\,\hat{\boldsymbol{\phi}}\ (s\ge R)
$$

Outside the solenoid **B** = 0, yet **A** is not zero.

### Physical meaning

**A** is to **B** what V is to **E**, one step back. Its circulation round any loop is the magnetic flux through that loop. (In some settings **A** can be read as momentum per unit charge.)

**Mechanics comparison.** In a rigidly rotating body the velocity is **v** = **ω** × **r**, and its curl is ∇ × **v** = 2**ω**, the same everywhere. A uniform B is made from **A** = ½**B** × **r** in exactly the same way (Prob. 5.25): **A** circles the field direction, growing with distance, and its curl is a uniform **B**.

## 6. Worked examples

### Example A: solenoid in numbers

n = 1000 turns/m, I = 2 A, R = 3 cm. B = μ₀nI = 2.51 mT. At s = 5 cm (outside):

$$
A=\frac{BR^2}{2s}=\frac{(2.51\times10^{-3})(0.03)^2}{2(0.05)}=2.26\times10^{-5}\ \text{T m}
$$

Check: A(2πs) = 7.1 × 10⁻⁶ T m = BπR², the flux. ✓

### Example B: uniform field (Prob. 5.25)

For a uniform **B** = B ẑ, **A** = −½(**r** × **B**) = ½(**B** × **r**) = (Bs/2) φ̂. Its divergence is zero and its curl is B ẑ. It is not unique: adding ∇λ with ∇²λ = 0 keeps both.

> **SRK's tip:** Always check an A you have found: does ∇ × **A** give the right **B**, and is ∇ · **A** = 0?

## 7. Summary

> **Summary:** **B** = ∇ × **A**, with the choice ∇ · **A** = 0; then ∇²**A** = −μ₀**J** and **A** = (μ₀/4π)∫**J**/𝓇 dτ′. ∮**A** · d**l** = Φ. Solenoid: A = μ₀nIs/2 inside, μ₀nIR²/(2s) outside. Spinning shell: uniform B = (2/3)μ₀σR**ω** inside.
