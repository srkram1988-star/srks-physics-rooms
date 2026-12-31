---
title: "User-defined Functions"
date: 2026-12-31
order: 17
unit: 7
---

A **function** is a block of code with a name. You write it once and use it as often as you like.

| Kind | Who made it | Examples |
|---|---|---|
| **Built-in** | comes with Python | `print()`, `len()`, `sum()` |
| **From a module** | must be imported | `math.sqrt()` |
| **User-defined** | you, with `def` | `square()` below |

**Why functions?** The program becomes shorter, because nothing is written twice. It is easier to read, each part can be tested alone, and a mistake has to be corrected in one place only.

## 1. Syntax

```
def function_name(parameters):
    statements
    return value
```

- `def` begins the definition.
- The **parameters** are the names for the values that come in. They may be missing.
- The **body** is indented.
- `return` sends a value back and ends the function. It may be missing.

![A function as a box: arguments go in, the body works, return sends the result back](img/py-function.svg)

## 2. Without parameters

```python
def greet():
    print("Welcome to Python programming!")

greet()
greet()
```
```output
Welcome to Python programming!
Welcome to Python programming!
```

The definition alone does nothing. The function works only when it is **called** with its name and round brackets.

## 3. With parameters

```python
def greet(name):
    print("Hello", name)

greet("Alan")
greet("Meera")
```
```output
Hello Alan
Hello Meera
```

`name` is the **parameter**, `"Alan"` is the **argument**.

## 4. Returning a value

```python
def kinetic_energy(m, v):
    return 0.5 * m * v**2

E = kinetic_energy(2, 3)
print("E =", E, "J")
print("Sum =", kinetic_energy(1, 10) + kinetic_energy(2, 5), "J")
```
```output
E = 9.0 J
Sum = 75.0 J
```

Use **step by step** to watch Python jump into the function and come back.

### print is not return

```python
def f(x):
    print(x**2)       # shows the value, but gives nothing back

def g(x):
    return x**2       # gives the value back

a = f(3)
b = g(3)
print("a =", a, " b =", b)
```
```output
9
a = None  b = 9
```

> A function without `return` gives `None`. If you want to calculate further with a result, you need `return`.

## 5. Several results

```python
def fall(t, g=9.8):
    """Speed and distance after t seconds of free fall."""
    return g * t, 0.5 * g * t**2

v, s = fall(2)
print(f"v = {v} m/s, s = {s} m")
```
```output
v = 19.6 m/s, s = 19.6 m
```

The text in three quotation marks is the **docstring**. It explains the function, and `help(fall)` shows it.

## 6. Default values and keyword arguments

`g=9.8` above is a **default value**. It is used if you give no other.

```python
def weight(m, g=9.8):
    return m * g

print(weight(10))              # on the Earth
print(weight(10, 1.62))        # on the Moon
print(weight(g=3.71, m=10))    # with names, the order does not matter
```
```output
98.0
16.200000000000003
37.1
```

Run `weight()` without any value and read the message.

## 7. Local and global variables

A variable made inside a function is **local**: outside, it does not exist.

```python
def area(r):
    pi = 3.14159
    return pi * r**2

print(area(2))
print(pi)
```

## 8. A function that calls itself

This is called **recursion**. The factorial is the standard example: n! = n × (n − 1)! and 0! = 1.

```python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```
```output
120
```

## 9. lambda: a function in one line

```python
f = lambda x: x**2 + 1
print(f(3))
points = [(1, 5), (2, 1), (3, 3)]
print(sorted(points, key=lambda p: p[1]))     # sort by the second value
```
```output
10
[(2, 1), (3, 3), (1, 5)]
```

## 10. Example: sin x from its series

sin x = x − x³/3! + x⁵/5! − …

```python
import math

def my_sin(x, terms=10):
    total = 0
    for k in range(terms):
        total += (-1)**k * x**(2*k + 1) / math.factorial(2*k + 1)
    return total

x = math.radians(30)
for n in (1, 2, 3, 10):
    print(f"{n:2d} terms: {my_sin(x, n):.10f}")
print(f"math.sin: {math.sin(x):.10f}")
```
```output
 1 terms: 0.5235987756
 2 terms: 0.4996741794
 3 terms: 0.5000021326
10 terms: 0.5000000000
math.sin: 0.5000000000
```

The angle must be in radians.

## 11. Write your own code

[[sim:pylab t=17]]

## 12. Summary

> **Summary:** `def name(parameters):` defines a function, `name(arguments)` calls it, and `return` gives a value back. Parameters can have default values. Variables inside a function are local. A function without `return` gives `None`.
