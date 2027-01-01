---
title: "Program: Radioactive Decay"
order: 4
unit: 18
---

Syllabus: Module IV, Unit 18. The program is in Python 3.

## 1. The physics

Every nucleus has the same chance λ dt to decay in the time dt. With N nuclei:

$$
\frac{dN}{dt}=-\lambda N,\qquad N(0)=N_0\quad\Rightarrow\quad N=N_0e^{-\lambda t},\qquad T_{1/2}=\frac{\ln2}\lambda
$$

λ is the **decay constant**. Here the exact solution is known, so we can test the numerical method.

## 2. Euler's method for the decay

With f = −λN:

$$
N_{n+1}=N_n-\lambda N_n\,\Delta t=N_n(1-\lambda\,\Delta t)
$$

After n steps $N_n=N_0(1-\lambda\,\Delta t)^n$. For very small Δt this becomes $N_0e^{-\lambda t}$.

The step must be much shorter than the half-life. For λΔt > 1 the number of nuclei would become **negative**.

[[sim:n4decay]]

## 3. The algorithm

1. Input N₀, the half-life, the step Δt and the end time.
2. λ = ln 2 / T½.
3. Set t = 0 and N = N₀. Store both in lists.
4. While t is below the end time: N = N − λ N Δt, t = t + Δt, store both.
5. Plot N against t together with the exact curve.

## 4. The program

```python
import numpy as np
import matplotlib.pyplot as plt

N0 = 1000                 # nuclei at the start
half_life = 8.02          # days, iodine-131
dt = 1.0                  # days
t_end = 40

lam = np.log(2) / half_life
t, N = [0], [N0]
while t[-1] < t_end:
    N.append(N[-1] - lam * N[-1] * dt)
    t.append(t[-1] + dt)

t, N = np.array(t), np.array(N)
exact = N0 * np.exp(-lam * t)
print(f"lambda = {lam:.4f} per day")
for i in (0, 8, 16, 24):
    print(f"t = {t[i]:4.0f} d   Euler {N[i]:7.1f}   exact {exact[i]:7.1f}")

plt.plot(t, N, "o", ms=4, label="Euler, Δt = 1 day")
plt.plot(t, exact, label="exact")
plt.xlabel("t (days)")
plt.ylabel("Nuclei left N")
plt.legend()
plt.grid(True)
plt.show()
```
```output
lambda = 0.0864 per day
t =    0 d   Euler  1000.0   exact  1000.0
t =    8 d   Euler   485.2   exact   500.9
t =   16 d   Euler   235.4   exact   250.9
t =   24 d   Euler   114.2   exact   125.6
[[fig:py-out-m4-4-1.png]]
```

## 5. Only every second result

*Christ College, November 2025: print only every second iteration's results.* Use the remainder operator `%`:

```python
N, lam, dt = 1000.0, 0.1, 0.5
for i in range(1, 13):
    N = N - lam * N * dt
    if i % 2 == 0:
        print(f"step {i:2d}   t = {i * dt:4.1f}   N = {N:7.2f}")
```
```output
step  2   t =  1.0   N =  902.50
step  4   t =  2.0   N =  814.51
step  6   t =  3.0   N =  735.09
step  8   t =  4.0   N =  663.42
step 10   t =  5.0   N =  598.74
step 12   t =  6.0   N =  540.36
```

Count the steps with a whole number i and calculate t = i·Δt. If you add Δt again and again, rounding errors collect in t.

## 6. Write your own code

[[sim:pylab t=404]]

## 7. Summary

> **Summary:** Euler's method gives $N_{n+1}=N_n(1-\lambda\Delta t)$. The result is a little too small, because the activity falls during a step but is taken as constant. Choose Δt much shorter than the half-life.
