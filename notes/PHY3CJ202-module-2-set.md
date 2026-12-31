---
title: "Set"
date: 2026-12-31
order: 9
unit: 5
---

A **set** is a collection without order and without repetition, like a set in mathematics.

## 1. Making a set

```
set_name = {element1, element2, element3, ...}
```

```python
A = {1, 3.4, 10, 5, 7, 10, 5}
print(A)
print(len(A))
print(type(A))
```
```output
{1, 5, 3.4, 7, 10}
5
<class 'set'>
```

10 and 5 were given twice, but the set keeps each of them only once.

### Three properties

- **Unordered.** There is no first element, so there is no index. The output may show another order than the one you typed.
- **No duplicates.** A value is in the set or it is not.
- **Elements cannot be changed**, but you can add and remove elements. A list cannot be an element of a set.

```python
A = {10, 20, 30}
print(A[0])
```

The message says that a set has no index.

> Empty curly brackets `{}` make an empty **dictionary**. For an empty set write `set()`.

## 2. Adding and removing

| Method | What it does |
|---|---|
| `A.add(x)` | adds x |
| `A.update(B)` | adds all elements of B |
| `A.remove(x)` | removes x; KeyError if it is not there |
| `A.discard(x)` | removes x; no error if it is not there |

```python
A = {1, 2, 3}
A.add(4)
A.add(2)           # is already there, nothing happens
print(A)
A.remove(1)
A.discard(99)
print(A)
print(3 in A)
```
```output
{1, 2, 3, 4}
{2, 3, 4}
True
```

## 3. Operations with two sets

![Four pairs of circles: union, intersection, difference and symmetric difference, with the coloured part as the result](img/py-sets.svg)

| Operation | Contains | Method | Operator |
|---|---|---|---|
| **Union** | all elements of both | `a.union(b)` | `a \| b` |
| **Intersection** | elements that are in both | `a.intersection(b)` | `a & b` |
| **Difference** | elements of a that are not in b | `a.difference(b)` | `a - b` |
| **Symmetric difference** | elements that are in only one of them | `a.symmetric_difference(b)` | `a ^ b` |

```python
a = {1, 2, 3}
b = {2, 3, 4}
print("union               ", a.union(b))
print("intersection        ", a.intersection(b))
print("difference a - b    ", a.difference(b))
print("difference b - a    ", b.difference(a))
print("symmetric difference", a.symmetric_difference(b))
```
```output
union                {1, 2, 3, 4}
intersection         {2, 3}
difference a - b     {1}
difference b - a     {4}
symmetric difference {1, 4}
```

The difference depends on the order: a − b is not b − a. The other three do not.

### A small proof with Python

The symmetric difference is the union of the two differences:

```python
a = {1, 2, 3}
b = {2, 3, 4}
print(a ^ b)
print((a - b) | (b - a))
print(a ^ b == (a - b) | (b - a))
```
```output
{1, 4}
{1, 4}
True
```

## 4. Subsets

```python
vector = {"velocity", "force", "momentum"}
mechanics = {"velocity", "force", "momentum", "mass", "energy"}
print(vector.issubset(mechanics))
print(vector <= mechanics)
print(mechanics - vector)
```
```output
True
True
{'mass', 'energy'}
```

## 5. What sets are good for

**Removing duplicates** from a list, and **finding common elements**:

```python
readings = [12, 15, 12, 18, 15, 12]
print(sorted(set(readings)))

semester_3 = {"Anu", "Rahul", "Meera", "Vishnu"}
passed = {"Meera", "Anu", "Fathima"}
print("Passed from semester 3:", sorted(semester_3 & passed))
```
```output
[12, 15, 18]
Passed from semester 3: ['Anu', 'Meera']
```

`sorted()` gives a list in order, so the output is the same every time.

## 6. Write your own code

[[sim:pylab t=9]]

## 7. Summary

> **Summary:** A set has no order, no index and no duplicates. `add` and `remove` change it. Union `|`, intersection `&`, difference `-` and symmetric difference `^` work as in mathematics. `set(list)` removes duplicates. An empty set is `set()`.
