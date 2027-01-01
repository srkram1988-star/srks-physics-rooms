---
title: "Simple Harmonic Oscillator: Configuration and Phase Space Plots"
order: 8
unit: 20
---

Syllabus: Module IV, Unit 20. The programs are in Python 3.

## 1. Two kinds of plots

- **Configuration space** is the space of the positions. The plot shows where the body is: x against t, or y against x for a motion in a plane.
- **Phase space** has the position **and** the velocity (or momentum) as its axes. One point gives the complete state. As time goes on, the point moves and draws the **phase trajectory**.

## 2. What the theory says

For a mass m on a spring with the constant k, and ω² = k/m:

$$
\frac{d^2x}{dt^2}=-\omega^2x,\qquad x=A\cos\omega t,\qquad v=-A\omega\sin\omega t
$$

Eliminate t with cos² + sin² = 1:

$$
\frac{x^2}{A^2}+\frac{v^2}{A^2\omega^2}=1
$$

This is an **ellipse** with the half axes A and Aω. The same follows from the energy $\frac12mv^2+\frac12kx^2=E$: constant energy means a closed curve. A larger energy gives a larger ellipse. The point moves **clockwise**: for x > 0 the force points back, so v decreases.

## 3. Three methods

Write x′ = v and v′ = −ω²x.

| Method | One step |
|---|---|
| Euler | x_new = x + vΔt, v_new = v − ω²xΔt |
| Euler-Cromer | v_new = v − ω²xΔt, x_new = x + **v_new**Δt |
| Runge-Kutta 2 | mean of two slopes for x and for v |

[[sim:n4osc m=rk2 b=0]]

**What to notice**

- **Euler:** the ellipse does not close. It is a spiral that opens outwards, so the energy increases.
- **Euler-Cromer:** a closed curve. One small change in the program is enough.
- **Runge-Kutta:** the ellipse of the theory, as long as the step is small.

### Why Euler's method gains energy

Put Euler's step into $E=\frac12mv^2+\frac12m\omega^2x^2$:

$$
E_{n+1}=\tfrac12m\left[(v-\omega^2x\Delta t)^2+\omega^2(x+v\Delta t)^2\right]=E_n\left(1+\omega^2\Delta t^2\right)
$$

The mixed terms cancel, the squares remain. The energy grows in **every** step, for every Δt. A smaller step makes it slower, but never stops it.

> **SRK's tip:** For a simulation without damping always print the energy. If it changes, the method or the step is bad, not the physics.

## 4. The program

```python
import numpy as np
import matplotlib.pyplot as plt

m, k = 1.0, 4.0                   # kg, N/m
x, v, dt, n = 0.5, 0.0, 0.05, 130

def a(x, v):
    return -k / m * x

X, V = [x], [v]
for i in range(n):
    k1x, k1v = v * dt, a(x, v) * dt
    k2x, k2v = (v + k1v) * dt, a(x + k1x, v + k1v) * dt
    x, v = x + (k1x + k2x) / 2, v + (k1v + k2v) / 2
    X.append(x); V.append(v)

t = np.arange(n + 1) * dt
X, V = np.array(X), np.array(V)
fig, (p, q) = plt.subplots(1, 2, figsize=(9, 3.8))
p.plot(t, X); p.set_xlabel("t (s)"); p.set_ylabel("x (m)"); p.set_title("Configuration space")
q.plot(X, V); q.set_xlabel("x (m)"); q.set_ylabel("v (m/s)"); q.set_title("Phase space")
plt.tight_layout(); plt.show()

E = m * V**2 / 2 + k * X**2 / 2
print(f"Period in theory {2 * np.pi * np.sqrt(m / k):.3f} s")
print(f"Energy at the start {E[0]:.4f} J, at the end {E[-1]:.4f} J")
```
```output
[[fig:py-out-m4-8-1.png]]
Period in theory 3.142 s
Energy at the start 0.5000 J, at the end 0.5016 J
```

## 5. The trajectory from two lists

*Christ College, November 2025: write a simple Python code to plot the configuration space trajectory from two arrays.*

```python
import matplotlib.pyplot as plt
x = [0, 1, 2, 3, 4, 5, 6]
y = [0, 2.5, 4, 4.5, 4, 2.5, 0]
plt.plot(x, y, "o-")
plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.title("Trajectory in configuration space")
plt.show()
```
```output
[[fig:py-out-m4-8-2.png]]
```

## 6. Write your own code

[[sim:pylab t=408]]

## 7. Summary

> **Summary:** Configuration space shows the position, phase space the position and the velocity. For the undamped oscillator the phase path is an ellipse, $x^2/A^2+v^2/(A\omega)^2=1$. Euler's method turns it into an outward spiral, because the energy grows by the factor 1 + ω²Δt² in each step.
