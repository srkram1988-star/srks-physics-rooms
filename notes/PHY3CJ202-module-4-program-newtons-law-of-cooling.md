---
title: "Program: Newton’s Law of Cooling"
order: 5
unit: 18
---

Syllabus: Module IV, Unit 18. The program is in Python 3.

## 1. The physics

A warm body loses heat to its surroundings. If the temperature difference is not too large, the rate of cooling is proportional to it:

$$
\frac{dT}{dt}=-k\,(T-T_a),\qquad T(0)=T_0
$$

$T_a$ is the temperature of the surroundings and k the **cooling constant** (unit: 1/s or 1/min). The exact solution is

$$
T=T_a+(T_0-T_a)\,e^{-kt}
$$

## 2. Euler's method

$$
T_{n+1}=T_n-k\,(T_n-T_a)\,\Delta t
$$

[[sim:n4cool]]

**What to notice**

- The tea cools fast at first and slowly later. It comes near the room temperature, but never below it.
- If kΔt > 1, the calculation gives tea that is colder than the room. That is an error of the method, and a sign that the step is too long.

## 3. Worked example

T₀ = 90 °C, Tₐ = 30 °C, k = 0.05 per minute, Δt = 5 min:

| t (min) | T (Euler) | T − Tₐ | change = −0.25 (T − Tₐ) | exact |
|---|---|---|---|---|
| 0 | 90.00 | 60.00 | −15.00 | 90.00 |
| 5 | 75.00 | 45.00 | −11.25 | 76.73 |
| 10 | 63.75 | 33.75 | −8.44 | 66.39 |
| 15 | 55.31 | 25.31 | −6.33 | 58.34 |
| 20 | 48.98 | | | 52.07 |

## 4. The program

```python
import numpy as np
import matplotlib.pyplot as plt

def cooling(T0, Ta, k, dt, t_end):
    n = round(t_end / dt)
    t = np.arange(n + 1) * dt
    T = np.zeros(n + 1)
    T[0] = T0
    for i in range(n):
        T[i + 1] = T[i] - k * (T[i] - Ta) * dt
    return t, T

T0, Ta, k = 90, 30, 0.05
for dt in (10, 5, 1):
    t, T = cooling(T0, Ta, k, dt, 60)
    plt.plot(t, T, "o-", ms=3, label=f"Δt = {dt} min")
    print(f"dt = {dt:2d} min:  T(20 min) = {T[round(20 / dt)]:.2f} °C")

t = np.linspace(0, 60, 200)
plt.plot(t, Ta + (T0 - Ta) * np.exp(-k * t), "k--", label="exact")
plt.axhline(Ta, color="gray", lw=0.8)
print(f"exact:       T(20 min) = {Ta + (T0 - Ta) * np.exp(-k * 20):.2f} °C")
plt.xlabel("t (min)")
plt.ylabel("T (°C)")
plt.legend()
plt.show()
```
```output
dt = 10 min:  T(20 min) = 45.00 °C
dt =  5 min:  T(20 min) = 48.98 °C
dt =  1 min:  T(20 min) = 51.51 °C
exact:       T(20 min) = 52.07 °C
[[fig:py-out-m4-5-1.png]]
```

## 5. How to find k from an experiment

From the exact solution $\ln(T-T_a)=\ln(T_0-T_a)-kt$. Plot ln(T − Tₐ) against t. The slope of the best line is −k. This joins the curve fitting of Module III with the simulation.

```python
import numpy as np
t = np.array([0, 5, 10, 15, 20, 25])                   # min
T = np.array([90, 77, 66, 58.5, 52, 47])               # °C, readings
Ta = 30
slope, intercept = np.polyfit(t, np.log(T - Ta), 1)
print(f"k = {-slope:.4f} per min,  T0 = {Ta + np.exp(intercept):.1f} °C")
```
```output
k = 0.0504 per min,  T0 = 90.1 °C
```

## 6. Write your own code

[[sim:pylab t=405]]

## 7. Summary

> **Summary:** $T_{n+1}=T_n-k(T_n-T_a)\Delta t$. The rate of cooling depends on the difference to the surroundings. kΔt must be much smaller than 1. The constant k comes from the slope of ln(T − Tₐ) against t.
