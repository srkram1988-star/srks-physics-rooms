---
title: "List"
date: 2026-12-31
order: 8
unit: 5
---

A **list** keeps many values under one name. Python has four built-in collections:

| Collection | Written with | Ordered? | Can be changed? | Same value twice? |
|---|---|---|---|---|
| **list** | `[1, 2, 3]` | yes | yes | yes |
| **tuple** | `(1, 2, 3)` | yes | no | yes |
| **set** | `{1, 2, 3}` | no | yes | no |
| **dictionary** | `{"a": 1}` | in order of entry | yes | keys: no |

## 1. Making a list

```
list_name = [element1, element2, element3, ...]
```

The elements can be of different types.

```python
A = [1, "Hello", 3.4, 10, complex(5, 7), 345]
print(A)
print(type(A))
print(len(A))        # number of elements
empty = []
print(empty)
```
```output
[1, 'Hello', 3.4, 10, (5+7j), 345]
<class 'list'>
6
[]
```

## 2. The index

Each element has an index. It starts at 0, exactly as in a string. Negative indices count from the end.

![A list with five elements, the indices 0 to 4 above and −5 to −1 below](img/py-list-index.svg)

```python
A = [12.1, 12.4, 11.9, 12.2, 12.0]
print("First:", A[0])
print("Last:", A[-1])
print("Slice:", A[1:3])
A[0] = 12.3            # a list can be changed
print(A)
```
```output
First: 12.1
Last: 12.0
Slice: [12.4, 11.9]
[12.3, 12.4, 11.9, 12.2, 12.0]
```

An index that does not exist gives an **IndexError**:

```python
A = [10, 20, 30]
print(A[3])
```

There are three elements, but the last index is 2.

## 3. Adding elements

| Method | What it does |
|---|---|
| `A.append(x)` | adds x at the end |
| `A.insert(i, x)` | puts x before the element with index i |
| `A.extend(B)` | adds all elements of B at the end |

```python
B = [1, 2, 3, 4]
B.append(5)
print(B)
B.insert(1, "Apple")
print(B)
B.insert(0, "first")
print(B)
B.extend([100, 200])
print(B)
```
```output
[1, 2, 3, 4, 5]
[1, 'Apple', 2, 3, 4, 5]
['first', 1, 'Apple', 2, 3, 4, 5]
['first', 1, 'Apple', 2, 3, 4, 5, 100, 200]
```

What does `B.insert(-1, "c")` do? It puts "c" **before** the last element. Try it.

## 4. Removing elements

| Command | What it does |
|---|---|
| `A.remove(x)` | removes the first element with the value x |
| `A.pop(i)` | removes the element with index i and gives it back; without i, the last one |
| `del A[i]` | deletes the element with index i |
| `del A[i:j]` | deletes a slice |
| `A.clear()` | empties the list |

```python
B = ["a", 2, 5, 6, 7, 2]
B.remove(2)          # only the first 2
print(B)
x = B.pop(0)
print("taken out:", x, " left:", B)
E = [1, 2, 3, 4, 5, 6, 7, 8]
del E[1:5]           # index 1, 2, 3 and 4
print(E)
```
```output
['a', 5, 6, 7, 2]
taken out: a  left: [5, 6, 7, 2]
[1, 6, 7, 8]
```

`remove()` works with the **value**, `pop()` and `del` with the **index**.

## 5. Sorting, reversing, counting

```python
C = [1, 3, 4, 8, 2, 35, 7, 4]
C.sort()
print(C)
C.sort(reverse=True)
print(C)
C.reverse()
print(C)
print("4 occurs", C.count(4), "times")
print("Index of 8:", C.index(8))
```
```output
[1, 2, 3, 4, 4, 7, 8, 35]
[35, 8, 7, 4, 4, 3, 2, 1]
[1, 2, 3, 4, 4, 7, 8, 35]
4 occurs 2 times
Index of 8: 6
```

`C.sort()` changes the list itself. `sorted(C)` leaves C as it is and gives a new list.

```python
C = [3, 1, 2]
D = sorted(C)
print(C, D)
D = C.sort()
print(D)
```
```output
[3, 1, 2] [1, 2, 3]
None
```

> `D = C.sort()` gives `None`, because `sort()` changes C and returns nothing. This mistake is very common.

## 6. max, min and sum

These are functions, not methods: the list stands **inside** the brackets.

```python
t = [2.01, 1.98, 2.03, 2.00, 1.99]
print("Largest  =", max(t))
print("Smallest =", min(t))
mean = sum(t) / len(t)
print(f"Mean     = {mean:.3f} s")
```
```output
Largest  = 2.03
Smallest = 1.98
Mean     = 2.002 s
```

This is the mean of five readings of a period, as you calculate it in the laboratory.

## 7. The operators +, * and in

```python
D = [2, 4, 6]
print(D * 2)
print(D + [8, 10])
print(4 in D, 5 not in D)
```
```output
[2, 4, 6, 2, 4, 6]
[2, 4, 6, 8, 10]
True True
```

`D * 2` writes the list **twice**. It does not multiply the numbers. This question was asked in the Calicut examination of November 2025. To multiply every element, use a loop, the short form below, or a NumPy array (Unit 8).

## 8. List comprehension

A list can be built from a loop in one line:

```
[expression for variable in sequence if condition]
```

```python
D = [2, 4, 6]
print([2 * x for x in D])
squares = [n**2 for n in range(1, 6)]
print(squares)
even = [i for i in range(11) if i % 2 == 0]
print(even)
```
```output
[4, 8, 12]
[1, 4, 9, 16, 25]
[0, 2, 4, 6, 8, 10]
```

## 9. A copy is not made by =

```python
a = [1, 2, 3]
b = a            # a second name for the same list
c = a.copy()     # a real copy
b.append(4)
print(a, b, c)
```
```output
[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3]
```

## 10. Write your own code

[[sim:pylab t=8]]

## 11. Summary

> **Summary:** A list is ordered and can be changed. Indices start at 0. `append`, `insert`, `remove`, `pop`, `del`, `sort`, `reverse` and `count` work on the list; `len`, `max`, `min` and `sum` take the list in brackets. `+` joins two lists and `*` repeats a list.
