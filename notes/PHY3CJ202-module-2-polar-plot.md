---
title: "Matplotlib: Polar Plot"
date: 2026-12-31
order: 26
unit: 9
---

## 1. Polar coordinates

A point can be given by its distance **r** from the origin and the **angle θ** from the x-axis. For circles, spirals, orbits and radiation patterns this is simpler than x and y.

![A point with the distance r and the angle θ, and its coordinates x = r cos θ and y = r sin θ](img/py-polar.svg)

## 2. The polar() function

```
plt.polar(theta, r)
```

> The **angle comes first** and it must be in **radians**. The circle around the graph is labelled in degrees.

A circle has a constant r. We need an array of the same length as `theta`, filled with 2:

```python
import numpy as np
import matplotlib.pyplot as plt
theta = np.linspace(0, 2 * np.pi, 200)
r = 2 * np.ones(len(theta))
plt.polar(theta, r)
plt.title("Circle, r = 2")
plt.show()
```
```output
[[fig:py-out-26-1.png]]
```

r = sin θ is also a circle, but it passes through the origin:

```python
import numpy as np
import matplotlib.pyplot as plt
theta = np.linspace(0, np.pi, 200)
plt.polar(theta, np.sin(theta), color="green")
plt.title("r = sin θ")
plt.show()
```
```output
[[fig:py-out-26-2.png]]
```

## 3. The cardioid

The **cardioid** (heart curve) is the path of a point on a circle that rolls around another circle of the same size: r = a(1 + cos θ).

```python
import numpy as np
import matplotlib.pyplot as plt
a = 2
theta = np.linspace(0, 2 * np.pi, 300)
r = a * (1 + np.cos(theta))
plt.polar(theta, r, color="red", linewidth=2)
plt.title("Cardioid, a = 2")
plt.show()
```
```output
[[fig:py-out-26-3.png]]
```

With arrays one single call of `polar` is enough. A loop over the points is not necessary and is much slower.

## 4. A spiral and a rose

In the **Archimedean spiral** r grows with the angle: r = θ. The rose r = cos(kθ) has k leaves if k is odd and 2k leaves if k is even.

```python
import numpy as np
import matplotlib.pyplot as plt
fig, ax = plt.subplots(1, 2, subplot_kw={"projection": "polar"}, figsize=(9, 4.5))
theta = np.linspace(0, 6 * np.pi, 500)
ax[0].plot(theta, theta, "purple")
ax[0].set_title("Spiral r = θ")
theta = np.linspace(0, 2 * np.pi, 500)
ax[1].plot(theta, np.abs(np.cos(2 * theta)), "crimson")
ax[1].set_title("Rose |cos 2θ|")
plt.show()
```
```output
[[fig:py-out-26-4.png]]
```

For several polar graphs in one figure write `subplot_kw={"projection": "polar"}`. A negative r is confusing in a graph, so here `np.abs()` is used.

## 5. An orbit

The orbit of a planet around the Sun, with the Sun at the origin: r = p / (1 + e cos θ), where e is the eccentricity.

```python
import numpy as np
import matplotlib.pyplot as plt
theta = np.linspace(0, 2 * np.pi, 400)
for e in (0, 0.3, 0.6):
    plt.polar(theta, 1 / (1 + e * np.cos(theta)), label=f"e = {e}")
plt.legend(loc="lower right")
plt.title("Orbits with the Sun at the centre")
plt.show()
```
```output
[[fig:py-out-26-5.png]]
```

For e = 0 the orbit is a circle, for 0 < e < 1 an ellipse.

## 6. Write your own code

[[sim:pylab t=26]]

## 7. Summary

> **Summary:** `plt.polar(theta, r)` draws a curve in polar coordinates. The angle comes first and is in radians. Circle: r constant. Cardioid: r = a(1 + cos θ). Spiral: r = θ. With `subplots` use `projection="polar"`.
