---
title: "Sequential and Selective Flow: if, if-else, Nested and Ladder if"
date: 2026-12-31
order: 12
unit: 6
---

The **flow of control** is the order in which the lines of a program are carried out. There are three kinds:

| Flow | Meaning | In Python |
|---|---|---|
| **Sequential** | one line after the other | the normal case |
| **Selective** | choose between parts | `if`, `elif`, `else`, `match` |
| **Iterative** | repeat a part | `while`, `for` |

## 1. Sequential flow

Without any other instruction, Python goes from the top to the bottom.

```python
u = 5            # m/s
a = 2            # m/s²
t = 3            # s
v = u + a * t
s = u * t + 0.5 * a * t**2
print("v =", v, "m/s")
print("s =", s, "m")
```
```output
v = 11 m/s
s = 24.0 m
```

Order matters. If you move the first `print` above the line `v = ...`, you get a NameError. Try it.

## 2. Simple if

```
if condition:
    statements
```

The statements are carried out only if the condition is `True`. Otherwise they are skipped.

![Flowchart of the simple if](img/py-if.svg)

```python
v = float(input("Speed in km/h: "))
if v > 80:
    print("Too fast!")
    print("The limit is 80 km/h.")
print("Drive safely.")
```
```output
Speed in km/h: 120
Too fast!
The limit is 80 km/h.
Drive safely.
```

### Indentation

The lines that belong to `if` are moved **4 spaces** to the right. In C this is done with curly brackets. In Python the spaces themselves form the **block**. The last line above is not indented, so it is carried out in every case.

Run this program and read the message. Then correct it.

```python
T = 105
if T > 100:
print("Water boils")
```

## 3. if ... else

`else` gives the way for the case that the condition is false. Exactly one of the two blocks is carried out.

```
if condition:
    statements 1
else:
    statements 2
```

![Flowchart of if-else](img/py-ifelse.svg)

```python
n = int(input("Enter a whole number: "))
if n % 2 == 0:
    print(n, "is even")
else:
    print(n, "is odd")
```
```output
Enter a whole number: 7
7 is odd
```

The same algorithm as a moving flowchart:

[[sim:ctrun a=even only=1]]

For a short choice there is a form in one line:

```python
q = -1.6e-19
sign = "negative" if q < 0 else "positive"
print("The charge is", sign)
```
```output
The charge is negative
```

## 4. Nested if

An `if` inside another `if` is called **nested**. The inner question is asked only if the outer one had a certain answer. The inner block is moved 8 spaces.

![Flowchart of a nested if](img/py-nested.svg)

```python
m = float(input("Mark out of 100: "))
if m >= 80:
    print("Distinction")
    if m >= 90:
        print("Grade A+")
    else:
        print("Grade A")
else:
    if m >= 60:
        print("First class")
    else:
        if m >= 35:
            print("Second class")
        else:
            print("Fail")
```
```output
Mark out of 100: 93
Distinction
Grade A+
```

With many cases the text moves further and further to the right. Then the ladder is better.

## 5. Ladder if: if ... elif ... else

`elif` is short for “else if”. Python tests the conditions from the top. The **first** one that is true wins, and all the others are skipped.

```
if condition 1:
    statements 1
elif condition 2:
    statements 2
else:
    statements 3
```

![Flowchart of the ladder if](img/py-ladder.svg)

```python
m = float(input("Mark out of 100: "))
if m >= 80:
    print("Distinction")
elif m >= 60:
    print("First class")
elif m >= 35:
    print("Second class")
else:
    print("Fail")
```
```output
Mark out of 100: 72
First class
```

> The order of the conditions matters. If `m >= 35` came first, a student with 90 marks would get “Second class”. Begin with the strictest condition.

## 6. An example from the examination: the quadratic equation

For ax² + bx + c = 0 the discriminant D = b² − 4ac decides the kind of roots.

```python
a = float(input("a = "))
b = float(input("b = "))
c = float(input("c = "))
D = b**2 - 4*a*c
if a == 0:
    print("This is not a quadratic equation.")
elif D > 0:
    x1 = (-b + D**0.5) / (2*a)
    x2 = (-b - D**0.5) / (2*a)
    print("Two real roots:", x1, "and", x2)
elif D == 0:
    print("Two equal roots:", -b / (2*a))
else:
    re = -b / (2*a)
    im = (-D)**0.5 / (2*a)
    print("Two complex roots:", complex(re, im), "and", complex(re, -im))
```
```output
a = 1
b = -5
c = 6
Two real roots: 3.0 and 2.0
```

Run it with 1, −5, 6, then with 1, −4, 4, and with 1, 2, 5.

## 7. match ... case

Since Python 3.10 there is another way to choose between fixed values. `_` means “anything else”. It is not in the syllabus, but you will see it in modern programs.

```python
unit = "kg"
match unit:
    case "kg" | "g":
        print("mass")
    case "m" | "cm":
        print("length")
    case _:
        print("unknown")
```
```output
mass
```

## 8. Write your own code

[[sim:pylab t=12]]

## 9. Summary

> **Summary:** Programs run from the top to the bottom. `if` carries out a block only if a condition is true, `else` covers the other case, and `elif` adds more conditions. In a ladder the first true condition wins. The colon and the 4 spaces are part of the syntax.
