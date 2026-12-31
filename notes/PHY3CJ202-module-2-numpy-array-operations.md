---
title: "NumPy: Index, Slice, Reshape and Operations"
date: 2026-12-31
order: 20
unit: 8
---

## 1. Index and slice in 1-D

This works as in a list.

```python
import numpy as np
A = np.array([1, 2, 3, 4, 5, 6, 7, 8])
print(A[0], A[-1])
print(A[1:5])
print(A[1:5:2])
print(A[::-1])
A[0] = 100
print(A)
```
```output
1 8
[2 3 4 5]
[2 4]
[8 7 6 5 4 3 2 1]
[100   2   3   4   5   6   7   8]
```

## 2. Index and slice in 2-D

Give the row first and then the column: `A[row, column]`. Both start at 0. A colon alone means “all”.

```python
import numpy as np
M = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])
print(M[0, 0], M[1, 2])
print("row 1:   ", M[1, :])
print("column 2:", M[:, 2])
print("corner:\n", M[0:2, 1:3])
```
```output
1 6
row 1:    [4 5 6]
column 2: [3 6 9]
corner:
 [[2 3]
 [5 6]]
```

In mathematics the element in the second row and third column is a₂₃. In Python it is `M[1, 2]`.

## 3. Selecting with a condition

A comparison gives an array of `True` and `False`. Put it into the square brackets and you get only the elements for which it is true.

```python
import numpy as np
r = np.array([9.79, 9.81, 12.5, 9.80, 3.1])
print(r > 10)
print(r[r > 10])
good = r[(r > 9) & (r < 10)]
print(good, "mean =", good.mean())
```
```output
[False False  True False False]
[12.5]
[9.79 9.81 9.8 ] mean = 9.8
```

For arrays write `&` and `|` instead of `and` and `or`, with brackets around each condition.

## 4. Changing the shape: reshape() and resize()

```python
import numpy as np
A = np.arange(1, 13)
print(A.reshape(4, 3))
print(A.reshape(2, -1))        # -1: Python works out this number
print(A)                       # A itself is unchanged
print(A.reshape(4, 3).flatten())
```
```output
[[ 1  2  3]
 [ 4  5  6]
 [ 7  8  9]
 [10 11 12]]
[[ 1  2  3  4  5  6]
 [ 7  8  9 10 11 12]]
[ 1  2  3  4  5  6  7  8  9 10 11 12]
[ 1  2  3  4  5  6  7  8  9 10 11 12]
```

The number of elements must stay the same. 12 elements fit into (4, 3), (2, 6) or (3, 4), but not into (5, 2):

```python
import numpy as np
print(np.arange(12).reshape(5, 2))
```

**reshape and resize** are easily mixed up. The difference was asked in an examination in November 2025.

| `reshape` | `resize` |
|---|---|
| gives an array with the new shape and leaves the old one as it is | `a.resize(...)` changes the array `a` itself and gives back `None` |
| the number of elements must be the same | the number may change |
| | `a.resize()` fills up with zeros, `np.resize(a, ...)` repeats the elements |

```python
import numpy as np
a = np.array([1, 2, 3, 4])
print(np.resize(a, (2, 3)))
b = np.array([1, 2, 3, 4])
b.resize((2, 3), refcheck=False)
print(b)
```
```output
[[1 2 3]
 [4 1 2]]
[[1 2 3]
 [4 0 0]]
```

## 5. Calculating with arrays

All arithmetic operators work **element by element**. The shapes must be the same, or one of the two is a single number.

```python
import numpy as np
a = np.array([1, 2, 3])
b = np.array([10, 20, 30])
print(a + b)
print(a * b)
print(b / a)
print(a ** 2)
print(a + 100)
```
```output
[11 22 33]
[10 40 90]
[10. 10. 10.]
[1 4 9]
[101 102 103]
```

Free fall for five times at once, without a loop:

```python
import numpy as np
t = np.linspace(0, 2, 5)
s = 0.5 * 9.8 * t**2
for ti, si in zip(t, s):
    print(f"{ti:4.1f} s  {si:6.2f} m")
```
```output
 0.0 s    0.00 m
 0.5 s    1.23 m
 1.0 s    4.90 m
 1.5 s   11.03 m
 2.0 s   19.60 m
```

If the shapes do not fit, you get a ValueError:

```python
import numpy as np
print(np.array([1, 2, 3]) + np.array([1, 2]))
```

## 6. Mathematical functions

NumPy has its own `sin`, `cos`, `exp`, `log` and `sqrt`. They take a whole array. The functions of the module `math` take only one number.

```python
import numpy as np
angle = np.array([0, 30, 45, 60, 90])
x = np.radians(angle)
print(np.sin(x).round(4))
print(np.sqrt([1, 4, 9]))
```
```output
[0.     0.5    0.7071 0.866  1.    ]
[1. 2. 3.]
```

## 7. Statistics

| Function | Meaning |
|---|---|
| `a.sum()`, `a.mean()` | sum, mean |
| `a.std()` | standard deviation (`ddof=1` for a sample) |
| `a.max()`, `a.min()` | largest, smallest |
| `a.argmax()` | index of the largest |

```python
import numpy as np
M = np.array([[1, 2, 3], [4, 5, 6]])
print(M.sum())
print(M.sum(axis=0))      # down the rows: sum of each column
print(M.sum(axis=1))      # along the columns: sum of each row
t = np.array([2.01, 1.98, 2.03, 2.00, 1.99])
print(f"{t.mean():.3f} ± {t.std(ddof=1):.3f} s")
```
```output
21
[5 7 9]
[ 6 15]
2.002 ± 0.019 s
```

## 8. A slice is a window, not a copy

```python
import numpy as np
a = np.arange(5)
w = a[1:4]
c = a[1:4].copy()
w[0] = 99
print(a)
print(c)
```
```output
[ 0 99  2  3  4]
[1 2 3]
```

A slice of an array shows the **same** numbers. Changing it changes the original. With a list this is not so. Use `copy()` when you need independent numbers.

## 9. Write your own code

[[sim:pylab t=20]]

## 10. Summary

> **Summary:** `A[i, j]` is row i and column j. A condition in square brackets selects elements. `reshape` keeps the number of elements, `resize` may change it. Arithmetic works element by element, and NumPy functions take whole arrays. `axis=0` works down the rows, `axis=1` along the columns.
