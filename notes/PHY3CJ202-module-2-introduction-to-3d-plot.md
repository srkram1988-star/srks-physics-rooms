---
title: "Matplotlib: Introduction to 3D Plots"
date: 2026-12-31
order: 27
unit: 9
---

## 1. Axes with three directions

A normal graph has two axes. For a third one we ask for it:

```
ax = plt.axes(projection="3d")
```

Think of `plt.axes()` as a sheet of graph paper. With `projection="3d"` you get a box instead of a sheet. The variable `ax` stands for this box, and you draw with its methods.

| Method | Draws |
|---|---|
| `ax.plot(x, y, z)` | a line in space |
| `ax.scatter(x, y, z)` | points |
| `ax.plot_surface(X, Y, Z)` | a surface |
| `ax.plot_wireframe(X, Y, Z)` | a net |
| `ax.set_xlabel()`, `ax.set_ylabel()`, `ax.set_zlabel()` | names of the axes |
| `ax.view_init(elev, azim)` | direction of view, in degrees |

## 2. A line in space: the helix

An electron in a magnetic field along z moves on a **helix**.

```python
import numpy as np
import matplotlib.pyplot as plt
t = np.linspace(0, 20, 400)
x = np.cos(t)
y = np.sin(t)
z = 0.2 * t
ax = plt.axes(projection="3d")
ax.plot(x, y, z, color="blue")
ax.set_xlabel("x")
ax.set_ylabel("y")
ax.set_zlabel("z")
ax.set_title("Path of an electron in a magnetic field")
plt.show()
```
```output
[[fig:py-out-27-1.png]]
```

### Turn the picture

In your own Python window you can turn the graph with the mouse. Here you do it with `view_init`: `elev` is the height of your eye, `azim` turns the box. Try (90, 0) for the view from above: the helix looks like a circle.

```python
import numpy as np
import matplotlib.pyplot as plt
t = np.linspace(0, 20, 400)
ax = plt.axes(projection="3d")
ax.plot(np.cos(t), np.sin(t), 0.2 * t)
ax.view_init(elev=10, azim=45)
plt.show()
```
```output
[[fig:py-out-27-2.png]]
```

## 3. Points in space

```python
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng()
x, y, z = rng.normal(0, 1, (3, 200))
ax = plt.axes(projection="3d")
ax.scatter(x, y, z, c=z, cmap="viridis")
ax.set_title("200 molecules at random positions")
plt.show()
```
```output
[[fig:py-out-27-3.png]]
```

## 4. A surface: meshgrid

For a surface z = f(x, y) we need z at every point of a **grid**. `np.meshgrid` makes the grid from the two axes.

```python
import numpy as np
x = np.array([0, 1, 2])
y = np.array([0, 10])
X, Y = np.meshgrid(x, y)
print(X)
print(Y)
```
```output
[[0 1 2]
 [0 1 2]]
[[ 0  0  0]
 [10 10 10]]
```

`X` contains the x-value and `Y` the y-value of each grid point. Now the potential of a two-dimensional oscillator, V = ½(x² + y²):

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(-2, 2, 40)
y = np.linspace(-2, 2, 40)
X, Y = np.meshgrid(x, y)
V = 0.5 * (X**2 + Y**2)
ax = plt.axes(projection="3d")
ax.plot_surface(X, Y, V, cmap="viridis")
ax.set_xlabel("x")
ax.set_ylabel("y")
ax.set_zlabel("V")
ax.set_title("Potential of a 2D oscillator")
plt.show()
```
```output
[[fig:py-out-27-5.png]]
```

`cmap` chooses the colours: `"viridis"`, `"plasma"`, `"coolwarm"`.

> For `ax.plot()` the arrays are 1-D. For `ax.plot_surface()` all three must be 2-D, so do not forget `meshgrid`.

## 5. Waves on water

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(-10, 10, 80)
X, Y = np.meshgrid(x, x)
R = np.sqrt(X**2 + Y**2)
Z = np.cos(R) * np.exp(-R / 8)
ax = plt.axes(projection="3d")
ax.plot_surface(X, Y, Z, cmap="Blues")
ax.set_zlim(-2, 2)
ax.set_title("Circular wave")
plt.show()
```
```output
[[fig:py-out-27-6.png]]
```

## 6. A typical mistake

```python
import matplotlib.pyplot as plt
ax = plt.axes()
ax.plot_surface([1, 2], [1, 2], [1, 2])
```

`projection="3d"` is missing, so `ax` is a flat graph and has no `plot_surface`.

## 7. Write your own code

[[sim:pylab t=27]]

## 8. Summary

> **Summary:** `ax = plt.axes(projection="3d")` makes a graph with three axes. `ax.plot` draws a line, `ax.scatter` points and `ax.plot_surface` a surface. A surface needs a grid from `np.meshgrid`. `ax.view_init(elev, azim)` turns the view.
