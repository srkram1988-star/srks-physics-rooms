---
title: "Expressions, Statements and Operator Precedence"
date: 2026-12-31
order: 6
unit: 4
---

## 1. Expressions

An **expression** is a combination of values, variables and operators that Python can work out to **one value**.

| Kind | Example | Value |
|---|---|---|
| Arithmetic | `40 + 12 * 2` | `64` |
| Relational | `21 + 13 >= 40 - 37` | `True` |
| Logical | `7 > 5 and not 10 == 9` | `True` |
| String | `"ab" * 2 + "c"` | `'ababc'` |

```python
a, b, c, d = 21, 13, 40, 37
print(a + b)
print((a + b) >= (c - d))
P = (10 == 9)
Q = (7 > 5)
print(P and Q, P or Q, not P)
```
```output
34
True
False True True
```

## 2. Statements

A **statement** is a complete instruction. It does something. An expression *has* a value, a statement *does* something.

| Statement | What it does |
|---|---|
| `x = 5` | assignment |
| `import math` | loads a module |
| `if x > 3:` | decision |
| `for i in range(3):` | loop |
| `del x` | deletes a name |
| `pass` | does nothing |

`x = 3 + 4` is a statement which contains the expression `3 + 4`. A long expression may go over several lines if it stands in brackets.

```python
total = (10 + 20 + 30
         + 40 + 50)
print(total)
m = 2; v = 3          # two statements in one line: possible, but hard to read
print(0.5 * m * v**2)
```
```output
150
9.0
```

With `:=`, the “walrus” operator, you can give a value to a name inside an expression.

```python
if (n := len("Mechanics")) > 5:
    print("long word with", n, "letters")
```
```output
long word with 9 letters
```

## 3. Operator precedence

If there are several operators, the one with the higher **precedence** is worked out first.

| Order | Operator | Name |
|---|---|---|
| 1 | `( )` | brackets |
| 2 | `**` | power |
| 3 | `+x`, `-x` | signs |
| 4 | `*`, `/`, `//`, `%` | multiplication and division |
| 5 | `+`, `-` | addition and subtraction |
| 6 | `==`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `is` | comparisons |
| 7 | `not` | logical NOT |
| 8 | `and` | logical AND |
| 9 | `or` | logical OR |

```python
a, b, c, d = 2, 1, 4, 3
print(a + b / (c - d))
print((a + b * d) / (a - c))
print(2 + 3 * 4 ** 2)
```
```output
3.0
-2.5
50
```

### Work one out by hand

`2 + 3 * 4 ** 2`: the power first, 4 ** 2 = 16. Then the product, 3 * 16 = 48. Then the sum, 2 + 48 = **50**.

### Two surprises

```python
print(-2 ** 2)
print((-2) ** 2)
print(1 / 2 * 3)
```
```output
-4
4
1.5
```

- The power binds more strongly than the sign, so `-2 ** 2` is −(2²) = −4.
- `1 / 2 * 3` is (1/2) × 3 = 1.5, not 1/6. This is the most common mistake in physics formulas. For 1/(2m) write `1 / (2 * m)`.

## 4. Associativity

What happens if two operators have the **same** precedence? Then the direction decides. Almost all operators go from **left to right**.

```python
print(5 * 2 // 3)      # (5 * 2) // 3
print(5 * (2 // 3))    # brackets change the order
print(20 - 5 - 3)      # (20 - 5) - 3
print(2 ** 3 ** 2)     # 2 ** (3 ** 2)
```
```output
3
0
12
512
```

The power is the exception: it goes from **right to left**. So `2 ** 3 ** 2` is 2⁹ = 512 and not 8² = 64.

## 5. Formulas of physics in Python

| Formula | Python |
|---|---|
| s = ut + ½at² | `s = u*t + 0.5*a*t**2` |
| T = 2π√(l/g) | `T = 2*math.pi*math.sqrt(l/g)` |
| F = Gm₁m₂/r² | `F = G*m1*m2/r**2` |

```python
import math
l = 1.0
g = 9.8
T = 2 * math.pi * math.sqrt(l / g)
print("Period =", T, "s")
```
```output
Period = 2.007089923154493 s
```

Every product needs its `*`. `2x` or `m(v)` is not a product in Python. Run this and read the message:

```python
x = 3
print(2x + 1)
```

> If you are not sure about the order, write brackets. They cost nothing, and the reader understands the formula at once.

## 6. Write your own code

[[sim:pylab t=6]]

## 7. Summary

> **Summary:** An expression has a value, a statement does something. The order is: brackets, power, sign, `* / // %`, `+ -`, comparisons, `not`, `and`, `or`. Equal operators go from left to right, only `**` goes from right to left.
