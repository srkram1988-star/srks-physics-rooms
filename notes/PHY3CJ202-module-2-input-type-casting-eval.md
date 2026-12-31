---
title: "input(), Type Casting and eval()"
date: 2026-12-31
order: 3
unit: 3
---

## 1. The input() statement

`input()` stops the program, waits for the user to type something and gives it back to the program. The text in the brackets is shown as a question.

```
variable = input("message")
```

Run the program. A box appears in the output. Type your name and press Enter.

```python
name = input("Enter your name: ")
print("Hello", name)
```
```output
Enter your name: Anusha
Hello Anusha
```

## 2. input() always gives a string

This is the most important point of this note. Whatever you type, even a number, arrives as **text**.

```python
age = input("Enter your age: ")
print(age)
print(type(age))
```
```output
Enter your age: 19
19
<class 'str'>
```

So a calculation goes wrong. Run this one and type 5:

```python
x = input("Enter a number: ")
print(x * 3)       # the text three times
print(x + 1)       # this line gives an error
```

## 3. Type casting

To change a value into another type, use the name of the type as a function. This is called **type casting**.

| Function | Result | Example |
|---|---|---|
| `int(x)` | whole number; cuts off the decimals | `int(3.9)` gives `3` |
| `float(x)` | decimal number | `float("2.5")` gives `2.5` |
| `str(x)` | text | `str(3)` gives `'3'` |
| `complex(x, y)` | complex number | `complex(1, 2)` gives `(1+2j)` |
| `bool(x)` | `False` for 0 and for empty things, otherwise `True` | `bool(0)` gives `False` |

```python
x = str(3)
y = int(3.9)
z = float("3")
print(x, type(x))
print(y, type(y))
print(z, type(z))
print(int("25") + 1)
print(round(3.9))
```
```output
3 <class 'str'>
3 <class 'int'>
3.0 <class 'float'>
26
4
```

`int(3.9)` is 3, not 4: the decimals are thrown away. Use `round()` to round.

## 4. Input and casting together

Now we can calculate with the input. Free fall: s = ½gt².

```python
t = float(input("Time in s: "))
s = 0.5 * 9.8 * t**2
print("Distance =", s, "m")
```
```output
Time in s: 2.5
Distance = 30.625000000000004 m
```

## 5. Several values in one line: split()

`split()` is not a kind of input. It is a string method that cuts a text at the spaces and gives a list. Together with `input()` it reads several values from one line.

```python
line = input("Enter x y z with spaces: ")
parts = line.split()
print(parts)
x, y, z = map(float, parts)     # change each part into a float
print("Length of the vector =", (x**2 + y**2 + z**2) ** 0.5)
```
```output
Enter x y z with spaces: 3 4 12
['3', '4', '12']
Length of the vector = 13.0
```

`split(",")` cuts at commas.

| `input()` | `input().split()` |
|---|---|
| one string with the whole line | a list of strings |
| `'3 4 12'` | `['3', '4', '12']` |

## 6. The eval() function

`eval()` takes a string and works it out **as a Python expression**.

```python
print(eval("3 + 4 * 2"))
x = 5
print(eval("x**2 + 1"))
print(type(eval("2")), type(eval("2.0")), type(eval("[1, 2]")))
```
```output
11
26
<class 'int'> <class 'float'> <class 'list'>
```

With `eval(input())` the user may type a whole number, a decimal number or even a formula such as `22/7`, and the type is found automatically.

```python
r = eval(input("Radius of the circle: "))
print("r =", r, type(r))
print("Area =", 3.14159 * r**2)
```
```output
Radius of the circle: 22/7
r = 3.142857142857143 <class 'float'>
Area = 31.031215510204078
```

### Be careful with eval()

`eval()` runs whatever is typed, including harmful commands. It is fine for your own exercises. In a program for other people use `int()` or `float()`. If you want to read a list or a number safely, use `ast.literal_eval()`: it accepts only plain values.

```python
from ast import literal_eval
print(literal_eval("[1, 2.5, 3]"))
```
```output
[1, 2.5, 3]
```

## 7. When the input does not fit

`int("2.5")` and `float("five")` give a **ValueError**. With `try` and `except` a program can answer politely instead of stopping. Try a number and then a word.

```python
try:
    m = float(input("Mass in kg: "))
    print("Weight =", m * 9.8, "N")
except ValueError:
    print("Please type a number, such as 2.5")
```
```output
Mass in kg: five
Please type a number, such as 2.5
```

> Old notes mention `raw_input()`. It belonged to Python 2 and no longer exists. Use `input()`.

## 8. Write your own code

[[sim:pylab t=3]]

## 9. Summary

> **Summary:** `input()` reads one line and always gives a string. `int()` and `float()` change it into a number. `split()` cuts a line into parts. `eval()` works out a string as a Python expression, so use it only with input that you trust.
