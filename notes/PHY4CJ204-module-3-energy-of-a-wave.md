---
title: "Energy of a Wave"
order: 10
unit: 20
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.6. This note explains the ideas in my own words.

## 1. Kinetic energy of an element

The element ρ dx moves up and down with the speed ∂y/∂t:

$$
dT=\tfrac12\rho\,dx\left(\frac{\partial y}{\partial t}\right)^2
$$

## 2. Potential energy of an element

**Step 1.** The tilted element has the length ds, a little more than dx. The tension F does the work

$$
dV=F(ds-dx)\,
$$

**Step 2.** By Pythagoras:

$$
ds=\sqrt{dx^2+dy^2}=dx\left[1+\left(\frac{\partial y}{\partial x}\right)^2\right]^{1/2}
$$

**Step 3.** The slope is small. The binomial expansion gives

$$
ds-dx\approx\frac12\left(\frac{\partial y}{\partial x}\right)^2dx\quad\Rightarrow\quad dV=\frac12F\left(\frac{\partial y}{\partial x}\right)^2dx
$$

## 3. Total energy of a string

$$
E=T+V=\int_0^L\left[\frac12\rho\left(\frac{\partial y}{\partial t}\right)^2+\frac12F\left(\frac{\partial y}{\partial x}\right)^2\right]dx
$$

## 4. The standing wave

Take y = A sin(πx/L) cos ωt.

**Step 1.** The derivatives:

$$
\frac{\partial y}{\partial t}=-\omega A\sin\frac{\pi x}L\sin\omega t,\qquad\frac{\partial y}{\partial x}=\frac\pi LA\cos\frac{\pi x}L\cos\omega t
$$

**Step 2.** Square and integrate. Both ∫sin²(πx/L)dx and ∫cos²(πx/L)dx from 0 to L are L/2:

$$
E=\frac12A^2\left[\rho\omega^2\sin^2\omega t+F\frac{\pi^2}{L^2}\cos^2\omega t\right]\frac L2
$$

**Step 3.** F = ρv² and v = ωL/π, so Fπ²/L² = ρω². Then sin² + cos² = 1:

$$
\boxed{\ E=\tfrac14A^2\rho\omega^2L\ }
$$

The total energy is constant, and it is proportional to the **square of the amplitude** and the square of the frequency.

**Meaning.** The energy changes back and forth. When the string is straight, all of it is kinetic. At the largest displacement all of it is potential. The n-th mode has the same formula with A_n and ω_n.

[[sim:waveenergy]]

## 5. The travelling wave

For y = f(x − vt) we have ∂y/∂t = −v ∂y/∂x. So ½ρ(∂y/∂t)² = ½ρv²(∂y/∂x)² = ½F(∂y/∂x)²: kinetic and potential energy are **equal at every point and every moment**. For y = A sin(kx − ωt) the average energy per unit length is

$$
\frac EL=\tfrac12\rho\omega^2A^2
$$

It runs along with the wave, and it is twice the value of a standing wave of the same largest displacement A.

> **SRK's tip:** In a mass on a spring T and V take turns. In a travelling wave they do not: both are largest where the string crosses zero, and both are zero at the crests. There the string is flat and at rest.

## Worked examples

### Example A: a guitar string

ρ = 0.005 kg/m, L = 0.65 m, f = 110 Hz, A = 2 mm in the first mode. ω = 691 rad/s. E = ¼ × (0.002)² × 0.005 × 691² × 0.65 = **1.55 × 10⁻³ J**.

### Example B: louder

The amplitude is made three times larger. The energy is **9 times** larger.

### Example C: two modes

A₃ = A₁/9 for the string plucked in the middle. E₃/E₁ = (A₃ω₃)²/(A₁ω₁)² = (3/9)² = **1/9**.

> **Summary:** dT = ½ρ(∂y/∂t)²dx, dV = ½F(∂y/∂x)²dx. Standing wave: E = ¼A²ρω²L, constant. The energy goes as A²ω².
