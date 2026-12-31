---
title: "Operators"
date: 2026-12-31
order: 5
unit: 4
---

An **operator** is a sign that does something with values. The values are called **operands**. In `5 + 2` the operator is `+` and the operands are 5 and 2.

## 1. Arithmetic operators

| Operator | Name | Example | Result |
|---|---|---|---|
| `+` | addition | `7 + 2` | `9` |
| `-` | subtraction | `7 - 2` | `5` |
| `*` | multiplication | `7 * 2` | `14` |
| `/` | division, always gives a float | `7 / 2` | `3.5` |
| `//` | floor division | `7 // 2` | `3` |
| `%` | modulus, the remainder | `7 % 2` | `1` |
| `**` | power | `7 ** 2` | `49` |
| `-x` | negation | `-7` | `-7` |

```python
a = 7
b = 2
print("a + b  =", a + b)
print("a - b  =", a - b)
print("a * b  =", a * b)
print("a / b  =", a / b)
print("a // b =", a // b)
print("a % b  =", a % b)
print("a ** b =", a ** b)
print("-a     =", -a)
```
```output
a + b  = 9
a - b  = 5
a * b  = 14
a / b  = 3.5
a // b = 3
a % b  = 1
a ** b = 49
-a     = -7
```

### Floor division and remainder

`//` rounds **down** to the next lower whole number. For positive numbers this is the same as cutting off the decimals. For negative numbers it is not. If one operand is a float, the result is a float.

```python
print(7 // 2, -7 // 2)
print(7.0 // 2)
print(-7 % 3)
```
```output
3 -4
3.0
2
```

The two belong together: `a == (a // b) * b + a % b`.

```python
seconds = 7384
hours = seconds // 3600
rest = seconds % 3600
print(hours, "h", rest // 60, "min", rest % 60, "s")
```
```output
2 h 3 min 4 s
```

`x % 2 == 0` tests whether a number is even. This is the most common use of `%`.

## 2. Relational operators

They compare two values. The answer is `True` or `False`.

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `>` | greater than | `13 > 33` | `False` |
| `<` | less than | `13 < 33` | `True` |
| `==` | equal to | `13 == 33` | `False` |
| `!=` | not equal to | `13 != 33` | `True` |
| `>=` | greater than or equal to | `13 >= 13` | `True` |
| `<=` | less than or equal to | `13 <= 12` | `False` |

```python
v = 25          # speed in m/s
limit = 22
print(v > limit)
print(v == limit)
print(v != limit)
print(20 < v <= 30)      # as in mathematics
```
```output
True
False
True
True
```

> One `=` gives a value. Two `==` ask a question.

## 3. Logical operators

They join conditions. You know them from Module I as AND, OR and NOT.

| Operator | Result is `True` when |
|---|---|
| `x and y` | both are true |
| `x or y` | at least one is true |
| `not x` | x is false |

```python
T = 25         # temperature in °C
P = 1.0        # pressure in atm
print(T > 0 and T < 100)
print(T < 0 or P > 0.5)
print(not T > 100)
```
```output
True
True
True
```

`and` stops at the first false operand, and `or` stops at the first true one. So `x != 0 and 1/x > 2` is safe: for x = 0 the division is never carried out.

## 4. Assignment operators

`=` gives the value of the right side to the name on the left. The short forms change a variable by a certain amount.

| Short form | Long form |
|---|---|
| `x += 3` | `x = x + 3` |
| `x -= 3` | `x = x - 3` |
| `x *= 3` | `x = x * 3` |
| `x /= 3` | `x = x / 3` |
| `x //= 3`, `x %= 3`, `x **= 3` | in the same way |

```python
v = 0
v += 9.8       # after 1 s of free fall
v += 9.8       # after 2 s
print(v)
v /= 2
print(v)
```
```output
19.6
9.8
```

## 5. Unary and binary operators

A **binary** operator stands between two operands: `a + b`, `a > b`, `a and b`. A **unary** operator has only one operand: the minus sign in `-a`, and `not a`.

## 6. Two more: in and is

`x in y` tests whether x is contained in y. `x is y` tests whether both names point to the same object. Use `is` only with `None`.

```python
print(3 in [1, 2, 3])
print("z" not in "Physics")
result = None
print(result is None)
```
```output
True
True
True
```

## 7. Write your own code

[[sim:pylab t=5]]

## 8. Summary

> **Summary:** Arithmetic operators calculate, relational operators compare and logical operators join conditions. `/` always gives a float, `//` rounds down and `%` gives the remainder. `=` assigns, `==` compares. `x += 1` is short for `x = x + 1`.
