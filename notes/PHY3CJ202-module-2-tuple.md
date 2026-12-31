---
title: "Tuple"
date: 2026-12-31
order: 10
unit: 5
---

A **tuple** is an ordered collection that **cannot be changed**.

## 1. Making a tuple

```
tuple_name = (element1, element2, element3, ...)
```

```python
A = (1, "Hello", 3.4, 10, 10)
print(A)
print(type(A))
print(len(A))
```
```output
(1, 'Hello', 3.4, 10, 10)
<class 'tuple'>
5
```

### Three properties

- **Ordered.** The elements have a fixed order and an index.
- **Immutable.** After it has been made, nothing can be changed, added or removed.
- **Duplicates are allowed.**

> For a tuple with one element the comma is necessary: `(5,)`. Without the comma, `(5)` is just the number 5 in brackets.

```python
print(type((5,)))
print(type((5)))
```
```output
<class 'tuple'>
<class 'int'>
```

## 2. Reading the elements

Index and slice work as in a list.

```python
g = (9.78, 9.80, 9.83, 9.81)
print(g[0], g[-1])
print(g[1:3])
print(9.80 in g)
print(g.count(9.81), g.index(9.83))
print(max(g), min(g), sum(g) / len(g))
```
```output
9.78 9.81
(9.8, 9.83)
True
1 2
9.83 9.78 9.805
```

`count()` and `index()` are the only two methods of a tuple.

## 3. A tuple cannot be changed

Run this and read the message:

```python
A = (1, 2, 3)
A[0] = 100
```

If you really need another version, make a new tuple. You can go through a list:

```python
A = (1, 2, 3)
B = list(A)
B[0] = 100
A = tuple(B)
print(A)
print(A + (4, 5))       # joining gives a new tuple
```
```output
(100, 2, 3)
(100, 2, 3, 4, 5)
```

## 4. Packing and unpacking

Several values with commas between them make a tuple, even without brackets. This is **packing**. The opposite is **unpacking**.

```python
point = 3, 4, 12             # packing
x, y, z = point              # unpacking
print(point)
print("x =", x, " y =", y, " z =", z)
first, *rest = (10, 20, 30, 40)
print(first, rest)
```
```output
(3, 4, 12)
x = 3  y = 4  z = 12
10 [20, 30, 40]
```

This is how `a, b = b, a` exchanges two values, and how a function gives back several results:

```python
print(divmod(17, 5))         # quotient and remainder
q, r = divmod(17, 5)
print(q, r)
```
```output
(3, 2)
3 2
```

## 5. Tuple and list compared

| Tuple | List |
|---|---|
| round brackets `( )` | square brackets `[ ]` |
| immutable | mutable |
| 2 methods: `count`, `index` | many: `append`, `insert`, `remove`, `sort`, … |
| needs a little less memory and is a little faster | needs more memory |
| can be the key of a dictionary | cannot be a key |
| for things that belong together and stay fixed: coordinates, constants | for data that grow or change: readings |

```python
import sys
print(sys.getsizeof((1, 2, 3)) < sys.getsizeof([1, 2, 3]))
city = {(10.5, 76.2): "Thrissur", (11.3, 75.8): "Kozhikode"}
print(city[(11.3, 75.8)])
```
```output
True
Kozhikode
```

Here the coordinates, a tuple, are the key of a dictionary. With a list this would give an error.

## 6. Changing one type into another

```python
B = [3, 1, 3, 2]
print(tuple(B))
print(set(B))
print(list("abc"))
print(tuple(range(4)))
```
```output
(3, 1, 3, 2)
{1, 2, 3}
['a', 'b', 'c']
(0, 1, 2, 3)
```

## 7. Write your own code

[[sim:pylab t=10]]

## 8. Summary

> **Summary:** A tuple is ordered, has an index, may contain duplicates and cannot be changed. One element needs a comma: `(5,)`. `x, y = point` unpacks a tuple. Use a tuple for values that must stay fixed and a list for values that change.
