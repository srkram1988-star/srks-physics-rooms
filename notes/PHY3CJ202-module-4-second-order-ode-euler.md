---
title: "Second Order Differential Equations: Euler’s Method"
order: 6
unit: 19
---

Syllabus: Module IV, Unit 19.

## 1. One equation of second order, two of first order

Newton's second law is of second order:

$$
\frac{d^2x}{dt^2}=a(x,v,t)
$$

Euler's method works for first order equations. So introduce the velocity as a **second unknown**:

$$
\frac{dx}{dt}=v,\qquad\frac{dv}{dt}=a(x,v,t)
$$

These are two first order equations. They are **coupled**: each needs the other. Two initial values are needed, x(0) and v(0).

Apply Euler's method to both:

$$
\boxed{\begin{aligned}
x_{n+1}&=x_n+v_n\,\Delta t\\
v_{n+1}&=v_n+a(x_n,v_n,t_n)\,\Delta t
\end{aligned}}
$$

Both right sides use the **old** values. In a program calculate both new values before you overwrite the old ones. In Python one line does it: `x, v = x + v*dt, v + a*dt`.

## 2. Example: a thrown ball

Without air resistance aₓ = 0 and a_y = −g. In two dimensions there are four first order equations, for x, y, vₓ and v_y:

$$
x_{n+1}=x_n+v_{x}\Delta t,\quad y_{n+1}=y_n+v_{y}\Delta t,\quad v_{y,n+1}=v_{y,n}-g\,\Delta t
$$

Compare with the theory:

$$
T_f=\frac{2v_0\sin\theta}g,\qquad H=\frac{v_0^2\sin^2\theta}{2g},\qquad R=\frac{v_0^2\sin2\theta}g
$$

[[sim:n4proj]]

**What to notice**

- Euler's path is too high. In each step the ball moves with the velocity from the beginning of the step, when it was still going up faster.
- With Δt = 0.3 s the range is 8 % too large, with Δt = 0.02 s about 0.6 %. The error is proportional to Δt.
- With air resistance the path is no longer symmetric, and the best angle is below 45°. There is no simple formula, but the program needs only one more term.

## 3. Air resistance

For a ball the drag is $F=\frac12C_d\rho Av^2$ against the velocity, so $a=c\,v^2$ with $c=C_d\rho A/2m$. Its components are

$$
a_x=-c\,v\,v_x,\qquad a_y=-g-c\,v\,v_y,\qquad v=\sqrt{v_x^2+v_y^2}
$$

For a cricket ball c is about 0.007 per metre.

```python
import numpy as np
import matplotlib.pyplot as plt
g = 9.8

def throw(v0, angle, c, dt):
    a = np.radians(angle)
    x, y, vx, vy = 0.0, 0.0, v0 * np.cos(a), v0 * np.sin(a)
    X, Y = [x], [y]
    while y >= 0:
        v = np.hypot(vx, vy)
        ax, ay = -c * v * vx, -g - c * v * vy
        x, y = x + vx * dt, y + vy * dt
        vx, vy = vx + ax * dt, vy + ay * dt
        X.append(x); Y.append(y)
    return X, Y

for c in (0, 0.007):
    X, Y = throw(25, 45, c, 0.01)
    plt.plot(X, Y, label=f"c = {c} per m")
    print(f"c = {c}: range {X[-1]:.1f} m, height {max(Y):.1f} m")
print(f"theory without air: {25**2 / g:.1f} m, {(25 * np.sin(np.pi/4))**2 / (2*g):.1f} m")
plt.xlabel("x (m)"); plt.ylabel("y (m)"); plt.legend(); plt.axis("equal")
plt.show()
```
```output
c = 0: range 64.0 m, height 16.0 m
c = 0.007: range 48.2 m, height 13.6 m
theory without air: 63.8 m, 15.9 m
[[fig:py-out-m4-6-1.png]]
```

## 4. A large step is worse for a second order equation

*Christ College, November 2025: describe the impact of increasing the step size on the solution of a second order equation with Euler's method.*

- The errors of x and v feed each other. The global error grows in proportion to Δt.
- For oscillations the **energy increases** in every step, so the amplitude grows although there is no driving force. The larger Δt, the faster.
- For a very large step the result has nothing to do with the physics.

The next notes show this in phase space, and a better method.

## 5. Write your own code

[[sim:pylab t=406]]

## 6. Summary

> **Summary:** Write x″ = a as x′ = v and v′ = a, and use Euler's method for both, with the old values on the right side. The global error is ∝ Δt. Check the program with a case that has a formula, then add what has no formula, such as air resistance.
