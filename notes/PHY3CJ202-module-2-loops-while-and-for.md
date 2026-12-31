---
title: "Iterative Flow: while and for Loops"
date: 2026-12-31
order: 13
unit: 6
---

A **loop** carries out the same lines again and again.

## 1. The while loop

```
while condition:
    statements
```

The condition is tested **before** each round. As long as it is true, the block is repeated.

![Flowchart of the while loop](img/py-while.svg)

```python
count = 1
while count <= 3:
    print("Hello, round", count)
    count = count + 1
print("Thank you")
```
```output
Hello, round 1
Hello, round 2
Hello, round 3
Thank you
```

A while loop needs three things:

1. a **start value**: `count = 1`
2. a **condition**: `count <= 3`
3. a **change** in every round: `count = count + 1`

If you forget the change, the loop never ends. Delete the line `count = count + 1` and run. This panel stops a program that prints too much. If an endless loop prints nothing, press **■ Stop**.

### When is while the right loop?

Use `while` when you do not know the number of rounds beforehand. A ball falls from 2 m and rises to 60 % of the height after each bounce. After how many bounces is it below 10 cm?

```python
h = 2.0
bounces = 0
while h >= 0.10:
    h = 0.6 * h
    bounces += 1
    print(f"after bounce {bounces}: {h:.3f} m")
```
```output
after bounce 1: 1.200 m
after bounce 2: 0.720 m
after bounce 3: 0.432 m
after bounce 4: 0.259 m
after bounce 5: 0.156 m
after bounce 6: 0.093 m
```

## 2. The for loop

```
for variable in sequence:
    statements
```

The variable takes the elements of the sequence one after another. The sequence can be a list, a tuple, a string, a dictionary or a `range`.

![Flowchart of the for loop](img/py-for.svg)

```python
for t in [2.01, 1.98, 2.03]:
    print("Reading:", t, "s")
for ch in "SRK":
    print(ch)
```
```output
Reading: 2.01 s
Reading: 1.98 s
Reading: 2.03 s
S
R
K
```

## 3. The range() function

```
range(start, stop, step)
```

| Part | Meaning | If you leave it out |
|---|---|---|
| **start** | first number | 0 |
| **stop** | the end, which is **not** included | cannot be left out |
| **step** | distance between two numbers | 1 |

```python
print(list(range(5)))
print(list(range(2, 7)))
print(list(range(1, 10, 2)))
print(list(range(10, 0, -3)))
```
```output
[0, 1, 2, 3, 4]
[2, 3, 4, 5, 6]
[1, 3, 5, 7, 9]
[10, 7, 4, 1]
```

`range` accepts whole numbers only. For steps such as 0.1 use NumPy (Unit 8).

### Sum of the first N numbers

```python
N = int(input("N = "))
total = 0
for i in range(1, N + 1):
    total = total + i
print("Sum of the first", N, "numbers:", total)
print("Formula N(N+1)/2:       ", N * (N + 1) // 2)
```
```output
N = 10
Sum of the first 10 numbers: 55
Formula N(N+1)/2:        55
```

Why `N + 1`? Because the end is not included.

[[sim:ctrun a=sumn only=1]]

> Do not call the variable `sum`. It would hide the function `sum()`, and later `sum([1, 2])` would give the error “int object is not callable”.

## 4. for or while?

| `for` | `while` |
|---|---|
| the number of rounds is known | the number of rounds is not known |
| goes through a sequence | repeats as long as a condition is true |
| ends by itself | you must take care that it ends |

The factorial, written in both ways. It was asked in the Calicut examination of November 2025.

```python
n = int(input("n = "))
f = 1
for i in range(1, n + 1):
    f = f * i
print("for:  ", f)

f, i = 1, 1
while i <= n:
    f = f * i
    i = i + 1
print("while:", f)
```
```output
n = 5
for:   120
while: 120
```

## 5. A loop inside a loop

The inner loop runs completely for every single round of the outer loop.

```python
for i in range(1, 4):
    for j in range(1, 6):
        print(f"{i*j:4d}", end="")
    print()              # new line after each row
```
```output
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
```

## 6. enumerate and zip

`enumerate` gives the number together with the element. `zip` goes through two lists at the same time.

```python
V = [1.0, 2.0, 3.0]
I = [0.21, 0.39, 0.61]
for k, v in enumerate(V, start=1):
    print("Reading", k, ":", v, "V")
for v, i in zip(V, I):
    print(f"V = {v} V, I = {i} A, R = {v/i:.2f} ohm")
```
```output
Reading 1 : 1.0 V
Reading 2 : 2.0 V
Reading 3 : 3.0 V
V = 1.0 V, I = 0.21 A, R = 4.76 ohm
V = 2.0 V, I = 0.39 A, R = 5.13 ohm
V = 3.0 V, I = 0.61 A, R = 4.92 ohm
```

## 7. Write your own code

[[sim:pylab t=13]]

## 8. Summary

> **Summary:** `while` repeats as long as its condition is true and needs a start, a condition and a change. `for` goes through a sequence. `range(a, b, s)` gives a, a + s, a + 2s, … and stops before b. Use `for` if the number of rounds is known, otherwise `while`.
