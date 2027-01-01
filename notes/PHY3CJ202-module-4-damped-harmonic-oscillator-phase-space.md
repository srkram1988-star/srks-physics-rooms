---
title: "Damped Harmonic Oscillator: Configuration and Phase Space Plots"
order: 9
unit: 20
---

Syllabus: Module IV, Unit 20. The programs are in Python 3.

## 1. The equation

A damping force −bv acts beside the spring force:

$$
m\frac{d^2x}{dt^2}=-kx-b\frac{dx}{dt}\quad\Rightarrow\quad\frac{dx}{dt}=v,\qquad\frac{dv}{dt}=-\frac kmx-\frac bmv
$$

With $\gamma=b/2m$ and $\omega_0^2=k/m$ there are three cases:

| Case | Condition | Configuration space | Phase space |
|---|---|---|---|
| **underdamped** | γ < ω₀ | oscillation that dies away | **spiral** into the origin |
| **critically damped** | γ = ω₀ | fastest return without oscillation | curve into the origin |
| **overdamped** | γ > ω₀ | slow return | curve into the origin, along a line |

The origin (x = 0, v = 0) is the state of rest. All trajectories end there. It is called an **attractor**.

[[sim:n4osc m=rk2 b=0.6]]

**What to notice**

- Without damping the path is closed. With damping it goes inwards, because the energy falls: $\dfrac{dE}{dt}=-bv^2$.
- With b = 4 kg/s the damping is critical: $b=2\sqrt{km}=2\sqrt{4\times1}$.
- Choose Euler's method with b = 0.2 and Δt = 0.15 s. The error of the method adds more energy than the damping takes away, and the amplitude **grows**. The wrong method can turn the physics around.

Numerov's method cannot be used here, because of the term with the first derivative.

## 2. The program

```python
import numpy as np
import matplotlib.pyplot as plt

def oscillator(b, m=1.0, k=4.0, x=0.5, v=0.0, dt=0.02, t_end=15):
    a = lambda x, v: -(k * x + b * v) / m
    n = round(t_end / dt)
    X, V = np.zeros(n + 1), np.zeros(n + 1)
    X[0], V[0] = x, v
    for i in range(n):                          # Runge-Kutta, second order
        k1x, k1v = v * dt, a(x, v) * dt
        k2x, k2v = (v + k1v) * dt, a(x + k1x, v + k1v) * dt
        x, v = x + (k1x + k2x) / 2, v + (k1v + k2v) / 2
        X[i + 1], V[i + 1] = x, v
    return np.arange(n + 1) * dt, X, V

fig, (p, q) = plt.subplots(1, 2, figsize=(9.5, 4))
for b, name in ((0, "no damping"), (0.6, "underdamped"), (4, "critical"), (8, "overdamped")):
    t, X, V = oscillator(b)
    p.plot(t, X, label=name)
    q.plot(X, V, label=name)
p.set_xlabel("t (s)"); p.set_ylabel("x (m)"); p.legend(fontsize=8)
q.set_xlabel("x (m)"); q.set_ylabel("v (m/s)")
plt.tight_layout(); plt.show()

t, X, V = oscillator(0.6)
exact = lambda t: 0.5 * np.exp(-0.3*t) * (np.cos(w*t) + 0.3/w * np.sin(w*t))
w = np.sqrt(4 - 0.3**2)
print("largest difference from the exact solution:", f"{abs(X - exact(t)).max():.1e} m")
```
```output
[[fig:py-out-m4-9-1.png]]
largest difference from the exact solution: 3.3e-04 m
```

## 3. A pendulum instead of a spring

Only the acceleration changes: $a=-\frac gL\sin\theta-\frac bm\omega$. For large angles the phase paths are no longer ellipses. If the pendulum goes over the top, the path does not close at all. Try it in the practice panel.

## 4. Write your own code

[[sim:pylab t=409]]

## 5. Summary

> **Summary:** Write the equation as x′ = v, v′ = −(k/m)x − (b/m)v and use the Runge-Kutta method. The phase path of a damped oscillator is a spiral into the origin (underdamped) or a curve that runs straight in (critical, overdamped). Setting b = 0 must give the ellipse of the simple oscillator.
