---
title: "Matplotlib: Multiple Plots and Subplots"
date: 2026-12-31
order: 24
unit: 9
---

There are two ways to show several curves:

1. **in the same axes**, one over the other, to compare them
2. **side by side** in one figure, with `subplots()`

## 1. Several curves in one graph

Call `plt.plot()` several times before `plt.show()`. Give each curve a `label`.

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(0, 2 * np.pi, 200)
deg = np.degrees(x)
plt.plot(deg, np.sin(x), "b-", label="sin x")
plt.plot(deg, np.cos(x), "g--", linewidth=3, label="cos x")
plt.title("Sine and cosine")
plt.xlabel("x (degrees)")
plt.ylabel("y")
plt.legend()
plt.grid()
plt.show()
```
```output
[[fig:py-out-24-1.png]]
```

With a loop you can draw a whole family of curves:

```python
import numpy as np
import matplotlib.pyplot as plt
t = np.linspace(0, 10, 300)
for b in (0.1, 0.3, 1.0):
    plt.plot(t, np.exp(-b * t) * np.cos(2 * t), label=f"b = {b}")
plt.title("Damped oscillations")
plt.xlabel("t (s)")
plt.ylabel("x (m)")
plt.legend()
plt.show()
```
```output
[[fig:py-out-24-2.png]]
```

## 2. subplots()

```
fig, ax = plt.subplots(nrows, ncols, sharex=False, sharey=False)
```

- **nrows, ncols**: number of rows and columns
- **sharex, sharey**: `True` if all graphs use the same axis
- **fig** is the whole figure, **ax** is the array of the single graphs

One row with two graphs: `ax[0]` and `ax[1]`.

```python
import numpy as np
import matplotlib.pyplot as plt
t = np.linspace(0, 3, 100)
fig, ax = plt.subplots(1, 2, figsize=(9, 3.5))
ax[0].plot(t, 9.8 * t, "r")
ax[0].set_title("Speed")
ax[0].set_xlabel("t (s)")
ax[0].set_ylabel("v (m/s)")
ax[1].plot(t, 4.9 * t**2, "b")
ax[1].set_title("Distance")
ax[1].set_xlabel("t (s)")
ax[1].set_ylabel("s (m)")
fig.tight_layout()
plt.show()
```
```output
[[fig:py-out-24-3.png]]
```

`fig.tight_layout()` keeps the labels from overlapping.

### The names change a little

| For the whole graph with `plt` | For one graph with `ax` |
|---|---|
| `plt.title()` | `ax.set_title()` |
| `plt.xlabel()` | `ax.set_xlabel()` |
| `plt.xlim()` | `ax.set_xlim()` |
| `plt.plot()`, `plt.legend()`, `plt.grid()` | `ax.plot()`, `ax.legend()`, `ax.grid()` |

`fig.suptitle()` gives a title for the whole figure.

## 3. Two rows and two columns

Now `ax` is a 2-D array: `ax[row, column]`, and both start at 0.

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(0, 2 * np.pi, 300)
fig, ax = plt.subplots(2, 2, sharex=True, sharey=True, figsize=(8, 6))
fig.suptitle("Four functions in one figure")

ax[0, 0].plot(x, np.sin(x), color="orange")
ax[0, 0].set_title("sin x")

ax[0, 1].plot(x, np.cos(x), color="magenta", linestyle="--")
ax[0, 1].set_title("cos x")

ax[1, 0].plot(x, np.sin(x**2), color="purple")
ax[1, 0].set_title("sin x²")
ax[1, 0].set_xlabel("x")

ax[1, 1].plot(x, np.cos(x**2), color="brown")
ax[1, 1].set_title("cos x²")
ax[1, 1].set_xlabel("x")
plt.show()
```
```output
[[fig:py-out-24-4.png]]
```

In each of the four graphs you can draw several curves, just as in Section 1.

## 4. The older way: subplot()

`plt.subplot(rows, columns, number)`, without an s, chooses one place. Here the numbers start at **1**.

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(0, 5, 100)
plt.subplot(2, 1, 1)
plt.plot(x, np.exp(-x))
plt.title("Decay")
plt.subplot(2, 1, 2)
plt.plot(x, 1 - np.exp(-x), "r")
plt.title("Growth")
plt.tight_layout()
plt.show()
```
```output
[[fig:py-out-24-5.png]]
```

> If `ax[0, 1]` gives an IndexError, look at the number of rows. With one row only, `ax` has one dimension: write `ax[1]`.

## 5. Write your own code

[[sim:pylab t=24]]

## 6. Summary

> **Summary:** Several calls of `plt.plot()` before `plt.show()` give several curves in one graph; `label` and `legend()` tell them apart. `fig, ax = plt.subplots(2, 2)` gives four graphs, `ax[0, 0]` to `ax[1, 1]`, with `set_title`, `set_xlabel` and `set_ylabel`.
