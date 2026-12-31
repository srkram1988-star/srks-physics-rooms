---
title: "Matplotlib: Simple Plot, Labels and Title"
date: 2026-12-31
order: 23
unit: 9
---

**Matplotlib** is the library for graphs. We use its part `pyplot`, which everybody shortens to `plt`.

## 1. The first graph

```
plt.plot(x, y)
plt.show()
```

`x` and `y` are lists or arrays with the **same number** of values. `plot` joins the points with lines, and `show` displays the graph.

```python
import matplotlib.pyplot as plt
x = [0, 1, 2, 3, 4]
y = [0, 1, 4, 9, 16]
plt.plot(x, y)
plt.show()
```
```output
[[fig:py-out-23-1.png]]
```

> The first graph takes some seconds, because your browser has to fetch Matplotlib.

Five points give a line with corners. For a smooth curve take many points with `np.linspace`:

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(-1, 1, 100)
y = -x**2
plt.plot(x, y)
plt.show()
```
```output
[[fig:py-out-23-2.png]]
```

## 2. Title and axis labels

A graph in physics without names and units on the axes is worthless.

![A graph with its parts: title, labels of the axes, line, marker, legend, grid and ticks](img/py-graph-parts.svg)

| Command | What it does |
|---|---|
| `plt.title("...")` | title |
| `plt.xlabel("...")`, `plt.ylabel("...")` | names of the axes |
| `plt.legend()` | shows the labels of the lines |
| `plt.grid()` | grid |
| `plt.xlim(a, b)`, `plt.ylim(a, b)` | range of the axes |
| `plt.axis([x1, x2, y1, y2])` | both ranges at once |

```python
import numpy as np
import matplotlib.pyplot as plt
t = np.linspace(0, 3, 50)
s = 0.5 * 9.8 * t**2
plt.plot(t, s, label="s = ½gt²")
plt.title("Free fall")
plt.xlabel("Time t (s)")
plt.ylabel("Distance s (m)")
plt.grid()
plt.legend()
plt.show()
```
```output
[[fig:py-out-23-3.png]]
```

`legend()` shows only lines that have a `label`.

## 3. Colour, line and marker

```
plt.plot(x, y, color='g', linestyle='--', linewidth=2, marker='o', markersize=8, label='...')
```

| Parameter | Values |
|---|---|
| **color** | `'r'` red, `'g'` green, `'b'` blue, `'k'` black, or names such as `'orange'`, `'purple'` |
| **linestyle** | `'-'` solid, `'--'` dashed, `'-.'` dash-dot, `':'` dotted, `''` no line |
| **linewidth** | a number, in points |
| **marker** | `'o'` circle, `'s'` square, `'^'` triangle, `'*'` star, `'+'` plus, `'.'` point |
| **markersize** | a number, in points |

```python
import matplotlib.pyplot as plt
x = [1, 2, 3, 4, 5]
y = [10, 5, 8, 4, 2]
plt.plot(x, y, color="green", marker="*", linestyle="dashed",
         linewidth=2, markersize=14, label="sample")
plt.axis([0, 6, 0, 12])
plt.legend()
plt.show()
```
```output
[[fig:py-out-23-4.png]]
```

There is also a short form for colour, marker and line: `plt.plot(x, y, "ro--")`. Change the parameters and make a graph in your own style.

The title and the labels can be styled too:

```python
import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [2, 4, 8])
plt.title("Sample plot", fontsize=18, color="blue")
plt.xlabel("x axis", fontsize=12, color="red")
plt.ylabel("y axis", fontsize=12, color="red")
plt.show()
```
```output
[[fig:py-out-23-5.png]]
```

## 4. Measured points and a line

Readings are drawn as points **without** a joining line, the theory as a line.

```python
import numpy as np
import matplotlib.pyplot as plt
V = np.array([1, 2, 3, 4, 5])
I = np.array([0.21, 0.39, 0.61, 0.79, 1.02])
plt.plot(V, I, "ko", label="readings")
plt.plot(V, V / 5, "r-", label="R = 5 Ω")
plt.xlabel("Voltage (V)")
plt.ylabel("Current (A)")
plt.title("Ohm's law")
plt.legend()
plt.show()
```
```output
[[fig:py-out-23-6.png]]
```

> Greek letters and formulas can be written between dollar signs, as in LaTeX: `plt.ylabel(r"$\theta$ (rad)")`, `plt.title(r"$y = x^2$")`. The `r` is needed because of the backslash.

## 5. A path in space

If x and y both depend on the time, `plt.plot(x, y)` draws the **path** (the trajectory in configuration space). A ball thrown at 20 m/s at 45°:

```python
import numpy as np
import matplotlib.pyplot as plt
v, angle, g = 20, np.radians(45), 9.8
t = np.linspace(0, 2 * v * np.sin(angle) / g, 60)
x = v * np.cos(angle) * t
y = v * np.sin(angle) * t - 0.5 * g * t**2
plt.plot(x, y)
plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.title("Path of a projectile")
plt.axis("equal")
plt.show()
```
```output
[[fig:py-out-23-7.png]]
```

`plt.axis("equal")` gives both axes the same scale, so the angle of 45° looks like 45°.

## 6. A typical mistake

```python
import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [2, 4, 6]
plt.plot(x, y)
plt.show()
```

There are four x-values and only three y-values. Complete the list.

To save a graph as a picture, write `plt.savefig("graph.png")` **before** `plt.show()`.

## 7. Write your own code

[[sim:pylab t=23]]

## 8. Summary

> **Summary:** `plt.plot(x, y)` draws, `plt.show()` displays. `title`, `xlabel`, `ylabel`, `legend` and `grid` complete the graph. Colour, line style and marker are parameters of `plot`. Give the unit on every axis. x and y must have the same length.
