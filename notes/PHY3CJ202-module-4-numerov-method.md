---
title: "Numerov’s Method"
order: 7
unit: 19
---

Syllabus: Module IV, Unit 19.

## 1. For which equations?

Many important equations of physics have a second derivative, but **no first derivative**:

$$
\frac{d^2y}{dx^2}=-k^2(x)\,y
$$

Examples: the harmonic oscillator without damping, standing waves on a string, and above all the **Schrödinger equation** in one dimension,

$$
\frac{d^2\psi}{dx^2}=-\frac{2m}{\hbar^2}\left[E-V(x)\right]\psi
$$

Numerov's method is made for this form.

## 2. Derivation

Write $y_n=y(x_n)$ and $y^{\prime\prime}=F$, here $F_n=-k_n^2y_n$.

**Step 1.** Add the Taylor series for y(x + h) and y(x − h). All odd terms cancel:

$$
y_{n+1}-2y_n+y_{n-1}=h^2y_n^{\prime\prime}+\frac{h^4}{12}y_n^{(4)}+O(h^6)
$$

**Step 2.** The term with the fourth derivative need not be thrown away. We know y″ = F from the equation itself, so y⁗ = F″, and we can write F″ as a central difference:

$$
h^2y_n^{(4)}=h^2F_n^{\prime\prime}=F_{n+1}-2F_n+F_{n-1}+O(h^4)
$$

**Step 3.** Put this in:

$$
y_{n+1}-2y_n+y_{n-1}=h^2F_n+\frac{h^2}{12}\left(F_{n+1}-2F_n+F_{n-1}\right)+O(h^6)
$$

$$
\boxed{y_{n+1}-2y_n+y_{n-1}=\frac{h^2}{12}\left(F_{n+1}+10F_n+F_{n-1}\right)+O(h^6)}
$$

**Step 4.** With $F=-k^2y$ all terms with $y_{n+1}$ go to the left side:

$$
y_{n+1}=\frac{2\left(1-\frac{5h^2}{12}k_n^2\right)y_n-\left(1+\frac{h^2}{12}k_{n-1}^2\right)y_{n-1}}{1+\frac{h^2}{12}k_{n+1}^2}
$$

This is **Numerov's formula**. From two neighbouring values it gives the next one.

## 3. The advantage

- The local error is ∝ **h⁶**, the global error ∝ **h⁴**. Euler's method has h² and h. With ten times more steps Euler's error becomes 10 times smaller, Numerov's 10 000 times.
- k² is calculated **only once per step**. Other fourth order methods need four calculations.
- No first derivative is needed.

### The price

- It works only if the equation has no term with y′. For a damped oscillator use Runge-Kutta.
- It does **not start by itself**. It needs two values, y₀ and y₁. The second comes from a Taylor series.

> **SRK's tip:** “What is the advantage of Numerov's method?” stands in the model paper of the syllabus and in the November 2025 paper. Answer: high accuracy, error ∝ h⁴, with one evaluation per step, for equations y″ = −k²(x)y without first derivative.

## 4. Example: a particle in a box

Inside a box of width a the potential is zero, so ψ″ = −k²ψ with k² = 2mE/ħ². At both walls ψ must be zero.

Start at the left wall with ψ₀ = 0. The size of ψ₁ is free, because the equation is linear. Calculate to the right wall. **Only for certain energies** ψ is zero there too. These are the energy levels. This is the **shooting method**.

[[sim:n4numerov]]

**What to notice**

- With 10 steps Numerov's points lie on the exact curve. Euler's points are far off.
- ψ at the right wall is zero for E/E₁ = 1, 4, 9. That is $E_n=n^2E_1$.

```python
import numpy as np

def numerov(k2, y0, y1, h):
    """y'' = -k2(x) y.  k2: array with the values at all grid points."""
    y = np.zeros(len(k2))
    y[0], y[1] = y0, y1
    c = h * h / 12
    for n in range(1, len(k2) - 1):
        y[n+1] = (2 * (1 - 5*c*k2[n]) * y[n] - (1 + c*k2[n-1]) * y[n-1]) / (1 + c*k2[n+1])
    return y

N = 50                                 # steps across the box, width 1
h = 1 / N
def at_wall(E):                        # E in units of E1 = pi²/2 (hbar = m = 1)
    return numerov(np.full(N + 1, np.pi**2 * E), 0, h, h)[-1]

def level(a, b):                       # bisection for the energy
    while b - a > 1e-8:
        m = (a + b) / 2
        if at_wall(a) * at_wall(m) <= 0: b = m
        else: a = m
    return (a + b) / 2

for a, b in ((0.5, 2), (3, 5), (8, 10)):
    print(f"E = {level(a, b):.6f} E1")
```
```output
E = 1.000000 E1
E = 3.999996 E1
E = 8.999953 E1
```

The exact values are 1, 4 and 9. The program uses bisection from Module III to find the energy.

## 5. Test of the accuracy

The equation y″ = −y with y(0) = 0 has the solution sin x. Compare at x = 1:

```python
import numpy as np
def numerov_sin(n):
    h = 1 / n
    y0, y1, c = 0.0, np.sin(h), h * h / 12
    for i in range(1, n):
        y0, y1 = y1, (2 * (1 - 5*c) * y1 - (1 + c) * y0) / (1 + c)
    return y1

def euler_sin(n):
    h, y, v = 1 / n, 0.0, 1.0
    for i in range(n):
        y, v = y + h * v, v - h * y
    return y

for n in (10, 20, 40):
    print(f"{n} steps:  Euler error {euler_sin(n) - np.sin(1):+.1e}   Numerov error {numerov_sin(n) - np.sin(1):+.1e}")
```
```output
10 steps:  Euler error +4.1e-02   Numerov error -6.2e-08
20 steps:  Euler error +2.1e-02   Numerov error -3.9e-09
40 steps:  Euler error +1.0e-02   Numerov error -2.4e-10
```

Twice as many steps: Euler's error becomes 2 times smaller, Numerov's 16 times.

## 6. Summary

> **Summary:** For y″ = −k²(x)y: $y_{n+1}\left(1+\frac{h^2k_{n+1}^2}{12}\right)=2y_n\left(1-\frac{5h^2k_n^2}{12}\right)-y_{n-1}\left(1+\frac{h^2k_{n-1}^2}{12}\right)$. The fourth derivative is taken from the equation itself. Global error ∝ h⁴. Two starting values are needed, and no term with y′ is allowed.
