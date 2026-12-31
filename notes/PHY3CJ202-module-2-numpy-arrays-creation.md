---
title: "NumPy: Creating Arrays"
date: 2026-12-31
order: 19
unit: 8
---

**NumPy** (Numerical Python) is the library for calculations with many numbers. Its central object is the **array**, in Python called `ndarray`.

## 1. Why not a list?

```python
import numpy as np
L = [2, 4, 6]
A = np.array([2, 4, 6])
print(L * 2)
print(A * 2)
```
```output
[2, 4, 6, 2, 4, 6]
[ 4  8 12]
```

The list is written twice. The array is **multiplied**, element by element, as you expect in physics. There are more reasons:

- The elements lie next to each other in the memory and have the same type. So calculations with arrays are much faster, often 10 to 100 times.
- Whole formulas can be written without a loop.
- NumPy has functions for matrices, statistics and random numbers.

`import numpy as np` is written once at the beginning. Everybody uses the short name `np`.

> The first program with NumPy takes a few seconds, because your browser has to fetch the library.

## 2. array()

```
np.array(object, dtype=None, ndmin=0)
```

- **object**: a list or a tuple, also a nested one
- **dtype**: the type of the elements. If you leave it out, NumPy takes the simplest type that fits all elements.
- **ndmin**: the smallest number of dimensions

```python
import numpy as np
x1 = np.array([1, 2, 3, 4])
x2 = np.array([2.0, 3, 1, 0])
x3 = np.array([1 + 1j, 3.0])
x4 = np.array([2, 3, 1, 0], dtype=float)
print(x1, x1.dtype)
print(x2, x2.dtype)
print(x3, x3.dtype)
print(x4, x4.dtype)
```
```output
[1 2 3 4] int32
[2. 3. 1. 0.] float64
[1.+1.j 3.+0.j] complex128
[2. 3. 1. 0.] float64
```

One float is enough to make all elements float.

In this panel whole numbers have the type `int32`, on your own computer usually `int64`. The number tells how many bits each element has. An `int32` cannot be larger than about 2 × 10⁹, so use floats for large numbers.

## 3. The dimension of an array

![An array of dimension 0, 1 and 2, with the directions axis 0 and axis 1 and the shape (2, 3)](img/py-array-axis.svg)

| Dimension | What it is | Example in physics |
|---|---|---|
| **0-D** | a single number | scalar |
| **1-D** | a row of numbers | vector, list of readings |
| **2-D** | an array of 1-D arrays | matrix, table |

```python
import numpy as np
A0 = np.array(121)
A1 = np.array([1, 2, 3, 4, 5])
A2 = np.array([[1, 2, 3], [4, 5, 6]])
for A in (A0, A1, A2):
    print("ndim =", A.ndim, " shape =", A.shape, " size =", A.size)
print(A2)
```
```output
ndim = 0  shape = ()  size = 1
ndim = 1  shape = (5,)  size = 5
ndim = 2  shape = (2, 3)  size = 6
[[1 2 3]
 [4 5 6]]
```

- `ndim` is the number of dimensions, `size` the number of elements.
- `shape` is the order of the matrix: `(2, 3)` means 2 rows and 3 columns.
- **axis 0** goes down the rows, **axis 1** goes along the columns.

Note the double square brackets of a 2-D array: one pair for each row and one pair around everything.

## 4. arange()

```
np.arange(start, stop, step)
```

It works like `range()`, but gives an array, and the step can be a decimal number. The end is **not** included.

```python
import numpy as np
print(np.arange(5))
print(np.arange(3, 7))
print(np.arange(0, 10, 2.5))
print(np.arange(5, 0, -1))
```
```output
[0 1 2 3 4]
[3 4 5 6]
[0.  2.5 5.  7.5]
[5 4 3 2 1]
```

## 5. linspace()

```
np.linspace(start, stop, num=50, endpoint=True)
```

Here you do not give the step but the **number of points**. The end is included.

```python
import numpy as np
print(np.linspace(0, 1, 5))
print(np.linspace(0, 1, 5, endpoint=False))
x, dx = np.linspace(0, 10, 101, retstep=True)
print(len(x), "points, step", dx)
```
```output
[0.   0.25 0.5  0.75 1.  ]
[0.  0.2 0.4 0.6 0.8]
101 points, step 0.1
```

| `arange` | `linspace` |
|---|---|
| you give the step | you give the number of points |
| the end is not included | the end is included |
| best for whole numbers | best for graphs and decimal numbers |

> For steps such as 0.1, `arange` can give one point too many because of rounding. Use `linspace`.

## 6. zeros(), ones() and others

```python
import numpy as np
print(np.zeros(4))
print(np.zeros(4, dtype=int))
print(np.ones((2, 3)))        # the shape is a tuple
print(np.full((2, 2), 9.8))
print(np.eye(3))              # unit matrix
print(np.diag([1, 2, 3]))     # diagonal matrix
```
```output
[0. 0. 0. 0.]
[0 0 0 0]
[[1. 1. 1.]
 [1. 1. 1.]]
[[9.8 9.8]
 [9.8 9.8]]
[[1. 0. 0.]
 [0. 1. 0.]
 [0. 0. 1.]]
[[1 0 0]
 [0 2 0]
 [0 0 3]]
```

An array of zeros is often made first and then filled in a loop:

```python
import numpy as np
Z = np.zeros((3, 3))
for i in range(3):
    for j in range(3):
        Z[i, j] = i + j
print(Z)
```
```output
[[0. 1. 2.]
 [1. 2. 3.]
 [2. 3. 4.]]
```

For the shape `(2, 3)` the inner brackets are necessary. Run `np.zeros(2, 3)` and read the message.

## 7. Write your own code

[[sim:pylab t=19]]

## 8. Summary

> **Summary:** `np.array()` makes an array from a list. `np.arange(a, b, step)` excludes the end, `np.linspace(a, b, n)` gives n points and includes it. `np.zeros`, `np.ones` and `np.eye` make special arrays. `ndim`, `shape`, `size` and `dtype` describe an array.
