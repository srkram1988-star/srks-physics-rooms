---
title: "Variables and Data Types"
date: 2026-12-31
order: 2
unit: 3
---

## 1. Variables

A **variable** is a name for a value. It is created at the moment when you first give it a value with `=`.

```python
x = 5
name = "Anusha"
print(x)
print(name)
```
```output
5
Anusha
```

Read `x = 5` as “x becomes 5”. It is not an equation. The right side is worked out first, and then the name on the left is attached to the result.

![A variable is a name that points to a value. After x = x + 1 the name x points to a new value](img/py-variable.svg)

```python
x = 5
x = x + 1
print(x)
a, b = 10, 20     # two variables in one line
a, b = b, a       # exchange them
print(a, b)
```
```output
6
20 10
```

### Rules for names

- Letters, digits and the underscore `_` are allowed, but the first sign cannot be a digit.
- Capital and small letters are different: `y` and `Y` are two variables.
- Words of the language such as `if`, `for`, `class`, `lambda` cannot be names.
- A good name explains itself: `mass`, `initial_velocity`.

## 2. Data types

Every value has a **type**. The type decides what you can do with the value. The function `type()` shows it.

| Group | Type | Example |
|---|---|---|
| **Numbers** | `int` whole number | `25`, `-3` |
| | `float` number with a decimal point | `2.5`, `6.63e-34` |
| | `complex` complex number | `3 + 4j` |
| **Text** | `str` string | `"Python"` |
| **Truth value** | `bool` | `True`, `False` |
| **Collections** | `list`, `tuple` ordered | `[1, 2]`, `(1, 2)` |
| | `set` without order | `{1, 2}` |
| | `dict` pairs of key and value | `{"m": 2}` |
| **Nothing** | `NoneType` | `None` |

The collections have their own notes in Unit 5. Here we look at the simple types.

```python
n = 25
v = 2.5
z = 3 + 4j
s = "Midhun"
ok = True
print(type(n))
print(type(v))
print(type(z))
print(type(s))
print(type(ok))
```
```output
<class 'int'>
<class 'float'>
<class 'complex'>
<class 'str'>
<class 'bool'>
```

## 3. Integers: int

An `int` can have as many digits as you like. Only the memory of the computer limits it. You may write underscores to make long numbers readable.

```python
print(2 ** 100)
c = 299_792_458     # speed of light in m/s
print(c)
```
```output
1267650600228229401496703205376
299792458
```

## 4. Floating point numbers: float

A `float` has a decimal point or an exponent: `6.63e-34` means 6.63 × 10⁻³⁴. It is correct to about 15 to 17 digits.

```python
h = 6.626e-34
f = 5.0e14
print("Photon energy =", h * f, "J")
print(0.1 + 0.2)
```
```output
Photon energy = 3.3129999999999997e-19 J
0.30000000000000004
```

The last result looks strange. The computer stores numbers in binary form, and 0.1 has no exact binary form, just as 1/3 has no exact decimal form. The error is tiny, but for this reason do not test two floats with `==`. Use `math.isclose()`.

```python
import math
print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
```
```output
False
True
```

## 5. Complex numbers: complex

Python writes the imaginary unit as `j`, as engineers do. `complex(x, y)` makes x + yj.

```python
z = complex(3, 4)
print(z)
print(z.real, z.imag)
print(abs(z))            # modulus
print(z.conjugate())
print(z * z.conjugate())
```
```output
(3+4j)
3.0 4.0
5.0
(3-4j)
(25+0j)
```

In a.c. circuits the impedance is such a number: R is the real part, and the reactance is the imaginary part.

## 6. Strings: str

Text in quotation marks is a string, even if it looks like a number.

```python
a = "12"
b = 12
print(a * 2)
print(b * 2)
```
```output
1212
24
```

For the string, `* 2` means “write it twice”. For the number it is a multiplication.

## 7. Dynamic typing

In C you must declare the type of a variable. In Python you do not, and a name may later point to a value of another type. We say that Python has **dynamic typing**. The function `isinstance()` tests the type.

```python
x = 4
print(type(x))
x = "Sally"
print(type(x))
print(isinstance(x, str), isinstance(x, int))
```
```output
<class 'int'>
<class 'str'>
True False
```

You can add a **type hint** for the reader. Python does not check it.

```python
mass: float = 2.5
count: int = 3
print(mass * count)
```
```output
7.5
```

## 8. A typical mistake

```python
velocity = 12
print(Velocity)
```

The names differ in one capital letter. The message even makes a suggestion. Correct the program and run it again.

> Old books list a type `long` for long integers. It belonged to Python 2. In Python 3 there is only `int`, without a limit.

## 9. Write your own code

[[sim:pylab t=2]]

## 10. Summary

> **Summary:** A variable is a name for a value, made with `=`. The basic types are `int`, `float`, `complex`, `str` and `bool`. `type()` shows the type. A variable can change its type, because Python is dynamically typed.
