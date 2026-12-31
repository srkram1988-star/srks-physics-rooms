---
title: "NumPy: Random Numbers"
date: 2026-12-31
order: 22
unit: 8
---

Radioactive decay, the thermal motion of molecules and errors of measurement are random. To simulate them we need **random numbers**. You will use them again in Module IV for the Monte Carlo method.

## 1. The generator

In modern NumPy you first make a **generator** with `np.random.default_rng()`. Its methods give the numbers.

```python
import numpy as np
rng = np.random.default_rng()
print(rng.random())          # one number from 0 to 1
print(rng.random(5))         # five numbers
print(rng.random((2, 3)))    # an array of shape (2, 3)
```
```output
0.7701409510034741
[0.11192724 0.18909773 0.15995526 0.43196882 0.50172847]
[[0.99282659 0.30638124 0.32585403]
 [0.5245939  0.24691523 0.03557349]]
```

Run it several times. The numbers are different each time. They lie in the interval [0, 1): 0 is possible, 1 is not.

## 2. The most useful methods

| Method | Numbers |
|---|---|
| `rng.random(n)` | uniform from 0 to 1 |
| `rng.uniform(a, b, n)` | uniform from a to b |
| `rng.integers(a, b, n)` | whole numbers from a to b − 1 |
| `rng.normal(m, s, n)` | normal distribution with mean m and standard deviation s |
| `rng.choice(L, n)` | elements of the list L |
| `rng.shuffle(A)` | mixes the array A |

```python
import numpy as np
rng = np.random.default_rng()
print(rng.uniform(-5, 5, 4).round(2))
print(rng.integers(1, 7, 10))            # ten throws of a dice
print(rng.normal(9.8, 0.05, 5).round(3)) # readings of g with small errors
print(rng.choice(["up", "down"], 6))
```
```output
[ 2.7  -3.88 -3.11 -3.4 ]
[4 3 4 4 6 6 3 2 2 2]
[9.786 9.714 9.83  9.813 9.818]
['up' 'down' 'down' 'up' 'up' 'up']
```

For a dice the limits are 1 and **7**, because the end is not included.

## 3. The older functions

Many books and examination answers use the older form. It still works.

| Old | New |
|---|---|
| `np.random.rand(3, 2)` | `rng.random((3, 2))` |
| `np.random.random(5)` | `rng.random(5)` |
| `np.random.randint(1, 7, 10)` | `rng.integers(1, 7, 10)` |
| `np.random.randn(5)` | `rng.normal(0, 1, 5)` |

```python
import numpy as np
print(np.random.rand(3, 2))
```
```output
[[0.07630829 0.77991879]
 [0.43840923 0.72346518]
 [0.97798951 0.53849587]]
```

Note that `rand(3, 2)` takes two numbers, while `random((3, 2))` takes a tuple.

## 4. The seed

A computer calculates its “random” numbers from a start value, the **seed**. The same seed gives the same numbers. This is useful when you want to repeat a simulation exactly.

```python
import numpy as np
a = np.random.default_rng(42).random(3)
b = np.random.default_rng(42).random(3)
print(a)
print(b)
```
```output
[0.77395605 0.43887844 0.85859792]
[0.77395605 0.43887844 0.85859792]
```

They are therefore called **pseudo-random** numbers.

## 5. Mean and standard deviation

This was asked in the Calicut examination of November 2025: generate 10 random numbers and find their mean and standard deviation.

```python
import numpy as np
rng = np.random.default_rng()
x = rng.random(10)
print(x.round(3))
print("Mean =", x.mean())
print("Standard deviation =", x.std())
```
```output
[0.77  0.112 0.189 0.16  0.432 0.502 0.993 0.306 0.326 0.525]
Mean = 0.4314474246277859
Standard deviation = 0.2654810469896166
```

For very many numbers the mean comes close to 0.5 and the standard deviation close to 1/√12 = 0.2887. Change 10 into 100000.

## 6. Tossing a coin

```python
import numpy as np
rng = np.random.default_rng()
for n in (10, 100, 1000, 100_000):
    heads = rng.integers(0, 2, n).sum()
    print(f"{n:7d} tosses: {heads/n:.4f} heads")
```
```output
     10 tosses: 0.4000 heads
    100 tosses: 0.4800 heads
   1000 tosses: 0.5020 heads
 100000 tosses: 0.5021 heads
```

The more tosses, the closer the fraction comes to 0.5. The typical deviation falls as 1/√n.

## 7. A first simulation: radioactive decay

Each of 1000 nuclei decays in one second with the probability 0.1. We throw a random number for every nucleus.

```python
import numpy as np
rng = np.random.default_rng()
N = 1000
p = 0.1
for t in range(0, 11):
    print(f"t = {t:2d} s   N = {N:4d}   expected {1000*(1-p)**t:6.1f}")
    decayed = (rng.random(N) < p).sum()
    N = N - decayed
```
```output
t =  0 s   N = 1000   expected 1000.0
t =  1 s   N =  903   expected  900.0
t =  2 s   N =  829   expected  810.0
t =  3 s   N =  748   expected  729.0
t =  4 s   N =  679   expected  656.1
t =  5 s   N =  624   expected  590.5
t =  6 s   N =  558   expected  531.4
t =  7 s   N =  507   expected  478.3
t =  8 s   N =  451   expected  430.5
t =  9 s   N =  407   expected  387.4
t = 10 s   N =  358   expected  348.7
```

## 8. Write your own code

[[sim:pylab t=22]]

## 9. Summary

> **Summary:** `rng = np.random.default_rng()` makes a generator. `rng.random(n)` gives n numbers in [0, 1), `rng.integers(a, b, n)` whole numbers from a to b − 1, `rng.normal(m, s, n)` normally distributed numbers. The same seed gives the same numbers. The older form is `np.random.rand()`.
