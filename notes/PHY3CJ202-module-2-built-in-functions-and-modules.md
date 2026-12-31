---
title: "Built-in Functions and Modules"
date: 2026-12-31
order: 18
unit: 7
---

## 1. Built-in functions

These are always available, without any import.

| Function | What it does | Example |
|---|---|---|
| `abs(x)` | absolute value, modulus | `abs(-5)` is `5` |
| `round(x, n)` | rounds to n decimals | `round(3.14159, 2)` is `3.14` |
| `pow(x, y)` | power | `pow(2, 5)` is `32` |
| `divmod(a, b)` | quotient and remainder | `divmod(17, 5)` is `(3, 2)` |
| `max()`, `min()`, `sum()` | largest, smallest, sum | `max(3, 8, 5)` is `8` |
| `len(x)` | number of elements | `len("Physics")` is `7` |
| `sorted(x)` | sorted list | `sorted([3, 1, 2])` |
| `type(x)`, `isinstance(x, t)` | type | |
| `int()`, `float()`, `str()`, `list()` … | change the type | |
| `range()`, `enumerate()`, `zip()` | for loops | |
| `print()`, `input()`, `open()` | output, input, files | |
| `chr(n)`, `ord(c)` | sign for a number, number of a sign | `chr(65)` is `'A'` |
| `any(x)`, `all(x)` | is one true, are all true | |
| `help(x)` | shows an explanation | |

```python
print(abs(-5), abs(3 + 4j))
print(round(3.14159, 2))
print(pow(2, 5), divmod(17, 5))
print(sum([1, 2, 3, 4]), max(3, 8, 5))
print(chr(65), ord("A"))
readings = [9.79, 9.81, 9.80]
print(all(r > 9 for r in readings))
```
```output
5 5.0
3.14
32 (3, 2)
10 8
A 65
True
```

### round(2.5) is 2

```python
print(round(0.5), round(1.5), round(2.5), round(3.5))
```
```output
0 2 2 4
```

If a number lies exactly in the middle, Python rounds to the **even** neighbour. Over many numbers the errors then cancel.

## 2. Modules

A **module** is a file with functions and constants that others have written for you. Before use it must be **imported**. There are four ways:

| Import | Use |
|---|---|
| `import math` | `math.sqrt(2)` |
| `import math as m` | `m.sqrt(2)` |
| `from math import sqrt, pi` | `sqrt(2)`, `pi` |
| `from math import *` | everything without a prefix; not recommended |

```python
import math
from math import sqrt, pi
print(math.sqrt(64))
print(sqrt(2) * pi)
```
```output
8.0
4.442882938158366
```

Why is `import *` not recommended? If two modules have a function with the same name, the second hides the first without a warning. `math.sin` and `numpy.sin` are such a pair.

What happens if you forget the import? Run this:

```python
print(math.sqrt(16))
```

## 3. The math module

| Function | Meaning |
|---|---|
| `math.sqrt(x)` | square root |
| `math.pow(x, y)` | power, always a float |
| `math.sin(x)`, `cos`, `tan` | angle in **radians** |
| `math.asin(x)`, `acos`, `atan` | inverse functions |
| `math.radians(d)`, `math.degrees(r)` | degrees to radians and back |
| `math.exp(x)`, `math.log(x)`, `math.log10(x)` | eˣ, natural logarithm, logarithm to base 10 |
| `math.factorial(n)` | n! |
| `math.floor(x)`, `math.ceil(x)` | round down, round up |
| `math.pi`, `math.e` | constants |

```python
import math
print(math.factorial(5))
print(math.pow(3, 2))
print(math.sin(30))                    # wrong: 30 radians
print(math.sin(math.radians(30)))      # right: 30 degrees
print(math.log(math.e), math.log10(1000))
print(math.floor(3.7), math.ceil(3.2))
```
```output
120
9.0
-0.9880316240928618
0.49999999999999994
1.0 3.0
3 4
```

## 4. Other useful modules

| Module | For |
|---|---|
| `random` | random numbers |
| `statistics` | mean, standard deviation |
| `cmath` | functions of complex numbers |
| `time`, `datetime` | time and date |
| `os`, `pathlib` | files and folders |
| `pickle`, `json` | saving data |

```python
import random, statistics, cmath
print(random.randint(1, 6))               # a dice
print(random.choice(["head", "tail"]))
t = [2.01, 1.98, 2.03, 2.00, 1.99]
print(statistics.mean(t), round(statistics.stdev(t), 4))
print(cmath.sqrt(-4))
```
```output
3
head
2.002 0.0192
2j
```

## 5. Libraries

A **library** is a collection of modules. These are the most important ones for physics:

| Library | For |
|---|---|
| **NumPy** | arrays, matrices, fast calculation (Unit 8) |
| **Matplotlib** | graphs (Unit 9) |
| **SciPy** | integration, differential equations, fitting |
| **Pandas** | tables, CSV and Excel files |
| **scikit-learn** | machine learning |

```python
import numpy as np
a = np.array([1, 2, 3, 4])
print(a.mean(), a.std())
```
```output
2.5 1.118033988749895
```

On your own computer you install a library once with `python -m pip install numpy`. In Colab all five are ready. This page has NumPy and Matplotlib.

## 6. Write your own code

[[sim:pylab t=18]]

## 7. Summary

> **Summary:** Built-in functions such as `len()` and `sum()` are always there. Functions from a module need an `import`. `math` has roots, logarithms and trigonometric functions, with angles in radians. A library such as NumPy is a collection of modules.
