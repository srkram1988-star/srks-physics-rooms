---
title: "Formatted Printing"
date: 2026-12-31
order: 7
unit: 4
---

A result such as 12.549000000000001 is hard to read. With **formatting** you decide how many decimals are shown, how wide a column is and on which side the number stands.

## 1. f-strings: the modern way

Write an `f` before the quotation mark. Everything inside curly brackets `{ }` is worked out and put into the text.

```python
name = "Alan"
age = 20
score = 85.5
print(f"Name: {name}, Age: {age}, Score: {score:.2f}")
print(f"Next year {name} will be {age + 1}.")
```
```output
Name: Alan, Age: 20, Score: 85.50
Next year Alan will be 21.
```

`{score:.2f}` means: show `score` with 2 decimals.

## 2. The placeholder

After the colon comes the format:

```
{value:width.precisiontype}
```

![The number 59.058 in the format 8.2f: eight places, two of them after the decimal point, filled with spaces on the left](img/py-format.svg)

- **width** is the total number of places, including the decimal point. If the number is shorter, spaces are added.
- **.precision** is the number of decimals.
- **type** says how to show the value.

| Type | Meaning | Example | Output |
|---|---|---|---|
| `d` | whole number | `f"{42:5d}"` | `   42` |
| `f` | fixed decimals | `f"{59.058:8.2f}"` | `   59.06` |
| `e` | exponent | `f"{35608977:.3e}"` | `3.561e+07` |
| `g` | short form, chosen by Python | `f"{0.00001234:g}"` | `1.234e-05` |
| `%` | per cent | `f"{0.256:.1%}"` | `25.6%` |
| `s` | text | `f"{'Physics':10s}"` | `Physics   ` |

```python
x = 59.058
print(f"[{x:8.2f}]")
print(f"[{x:.1f}]")
print(f"[{35608977:.3e}]")
print(f"[{0.256:.1%}]")
print(f"[{42:5d}] [{42:05d}]")
print(f"{299792458:,}")
```
```output
[   59.06]
[59.1]
[3.561e+07]
[25.6%]
[   42] [00042]
299,792,458
```

The square brackets are printed only to make the spaces visible.

## 3. Left, right, centre

`<` puts the value on the left, `>` on the right and `^` in the centre.

```python
print(f"[{'Banana':<10}]")
print(f"[{'Banana':>10}]")
print(f"[{'Banana':^10}]")
print(f"[{'Banana':*^10}]")
```
```output
[Banana    ]
[    Banana]
[  Banana  ]
[**Banana**]
```

## 4. A table with straight columns

```python
g = 9.8
print(f"{'t (s)':>6} {'v (m/s)':>9} {'s (m)':>9}")
for t in range(1, 6):
    print(f"{t:6d} {g*t:9.2f} {0.5*g*t**2:9.2f}")
```
```output
 t (s)   v (m/s)     s (m)
     1      9.80      4.90
     2     19.60     19.60
     3     29.40     44.10
     4     39.20     78.40
     5     49.00    122.50
```

Change `9.2f` to `12.4f` and look at the columns.

## 5. The % operator: the older way

Before f-strings, the operator `%` was used for formatting. On its left is the text with **placeholders**, on its right the values in a tuple. You will meet it in many books and in examinations.

```
"format string" % (value1, value2)
```

The general placeholder is `%[width][.precision]type`.

```python
print("Unit price: %6.2f" % 59.058)
print("%8s %8d %6.1f" % ("Students", 240, 120))
print("%5.3E" % 35608977)
print("%d %% of the marks" % 85)
```
```output
Unit price:  59.06
Students      240  120.0
3.561E+07
85 % of the marks
```

`%%` prints the per cent sign itself.

There is a third way, the method `format()`: `"{:.2f}".format(59.058)`. It uses the same codes as the f-string.

| Way | The same output |
|---|---|
| f-string | `f"{x:8.2f}"` |
| `%` operator | `"%8.2f" % x` |
| `format()` | `"{:8.2f}".format(x)` |

## 6. A quick check of values

With `=` after the name, an f-string prints the name and the value. This is handy when you look for a mistake.

```python
m, v = 2.0, 3.5
print(f"{m = }, {v = }, {0.5*m*v**2 = :.3f}")
```
```output
m = 2.0, v = 3.5, 0.5*m*v**2 = 12.250
```

> Formatting changes only what is **shown**. The variable keeps all its digits. Round at the end, when you print, and not in the middle of a calculation.

## 7. A typical mistake

The `f` before the quotation mark is easily forgotten. There is no error message, but the output is wrong. Correct it.

```python
T = 2.007
print("The period is {T:.2f} s")
```
```output
The period is {T:.2f} s
```

> **New in Python 3.14:** There are now also *t-strings*, `t"..."`. They keep the text and the values apart, for programs that must check the values before use. For printing you still use f-strings.

## 8. Write your own code

[[sim:pylab t=7]]

## 9. Summary

> **Summary:** `f"{x:8.2f}"` shows x in 8 places with 2 decimals. The types are `d` for whole numbers, `f` for decimals, `e` for exponents and `s` for text. `<`, `>` and `^` set the side. The older form is `"%8.2f" % x`.
