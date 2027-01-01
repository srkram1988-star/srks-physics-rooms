---
title: "Importance of Numerical Methods in Experiments, and Discretisation"
order: 1
unit: 10
---

Syllabus: Module III, Unit 10. For further reading: S.S. Sastry, *Introductory Methods of Numerical Analysis*, chapters 1 and 3.

## 1. Why experiments need numerical methods

A **numerical method** is a procedure that solves a mathematical problem approximately, with a finite number of additions, subtractions, multiplications and divisions. A computer can do exactly these.

An experiment almost never gives a formula. It gives a **table of numbers**, and each number has an error. From this table we want physics:

| We want | Example | Numerical method |
|---|---|---|
| a value between two readings | vapour pressure at 25 °C, measured at 20 °C and 30 °C | interpolation |
| the constants of a law | spring constant from load and length | curve fitting |
| a rate of change | velocity from position and time | numerical differentiation |
| a total | work from force and distance | numerical integration |
| the solution of an equation that cannot be solved for x | depth to which a ball sinks in water | root finding |

Even when a law is known exactly, the mathematics may have no closed answer. The integral of e^(−x²) and the equation cos x = x are examples.

> **SRK's tip:** In an answer about the role of numerical methods, name the problem, the method and one experiment for each. That is the table above.

## 2. Discretisation

A physical quantity such as temperature changes **continuously**. An instrument and a computer can store only a **finite** number of values. **Discretisation** means that a continuous variable is replaced by a finite set of values at separate points.

If the interval from a to b is divided into n equal parts, the step is

$$
h=\frac{b-a}{n},\qquad x_i=a+ih,\qquad y_i=f(x_i),\qquad i=0,1,2,\dots,n
$$

The points $x_i$ are called **grid points** or **nodes**, and h is the **step size** or **interval**.

Two things are made discrete in an experiment:

- **The variable x** (often the time). A data logger reads the voltage every 0.1 s, not at every moment.
- **The value y.** A digital thermometer with a step of 1 °C shows 42 °C or 43 °C, but never 42.6 °C. This is called **quantisation**.

Derivatives and integrals also become discrete:

$$
\frac{dy}{dx}\;\rightarrow\;\frac{y_{i+1}-y_i}{h},\qquad \int_a^b y\,dx\;\rightarrow\;\sum_i y_i\,h
$$

## 3. Example: a cup of tea

Tea cools from 90 °C in a room at 30 °C. The panel stores a reading after equal times. Between two readings the computer knows nothing. The simplest guess is a straight line.

[[sim:n3sample]]

**What to notice**

- With a reading every 30 min the line misses the real curve by several degrees. With a reading every 2 min the lines and the curve cannot be told apart.
- The gap is largest at the beginning, where the temperature changes fastest. Take readings close together **where the quantity changes quickly**.
- With a display step of 5 °C, more readings do not help. Now the instrument limits the accuracy, not the step in time.

## 4. How to choose the step

The error of a straight line between two points is at most

$$
|\text{error}|\le\frac{h^2}{8}\,|y^{\prime\prime}|_{\max}
$$

For the tea, $y=30+60\,e^{-t/22}$, so $|y^{\prime\prime}|_{\max}=60/22^2=0.124$ °C/min² at the start. With h = 10 min the error is below $\tfrac{100}{8}\times0.124=1.55$ °C. The program below finds 1.24 °C, because the curve becomes flatter within the interval. (The panel shows 1.20 °C, because its readings are also rounded to 1 °C.)

**Half the step gives a quarter of the error.** But a smaller step also means more readings, more memory and more computing time.

```python
import numpy as np
T = lambda t: 30 + 60 * np.exp(-t / 22)

t = np.linspace(0, 60, 6001)          # almost continuous
for h in (30, 20, 10, 5):
    grid = np.arange(0, 61, h)        # the discrete times
    line = np.interp(t, grid, T(grid))
    print(f"h = {h:2d} min   {len(grid):2d} readings   largest gap {abs(line - T(t)).max():.2f} °C")
```
```output
h = 30 min    3 readings   largest gap 7.42 °C
h = 20 min    4 readings   largest gap 4.03 °C
h = 10 min    7 readings   largest gap 1.24 °C
h =  5 min   13 readings   largest gap 0.35 °C
```

## 5. Summary

> **Summary:** Numerical methods turn tables of readings into physics: values in between, constants, rates, totals and roots. Discretisation replaces a continuous variable by separate values $x_i=a+ih$. A smaller step h brings the discrete record closer to the real curve, at the cost of more readings and more computing.
