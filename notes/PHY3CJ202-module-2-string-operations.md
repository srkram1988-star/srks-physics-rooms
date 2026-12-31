---
title: "String Operations"
date: 2026-12-31
order: 4
unit: 3
---

A **string** is a chain of characters. Every character has a place, and Python can take the chain apart and join it again.

## 1. Joining and repeating

| Operation | Name | Example | Result |
|---|---|---|---|
| `s1 + s2` | concatenation | `"Hello" + " " + "World"` | `'Hello World'` |
| `s * n` | repetition | `"Hi" * 3` | `'HiHiHi'` |
| `len(s)` | length | `len("Python")` | `6` |
| `a in s` | membership | `"th" in "Python"` | `True` |

```python
s1 = "Hello"
s2 = "World"
print(s1 + " " + s2)
print("Hi" * 3)
print("-" * 30)
print(len("Python"))
print("th" in "Python")
```
```output
Hello World
HiHiHi
------------------------------
6
True
```

## 2. Indexing

The number of a place is called the **index**. It starts at **0**. Negative numbers count from the end.

![The word Python in boxes with the indices 0 to 5 above and −6 to −1 below, and the slice from 1 to 4](img/py-string-index.svg)

```python
s = "Python"
print(s[0])
print(s[3])
print(s[-1])      # the last character
```
```output
P
h
n
```

The last index is `len(s) - 1`. A larger index gives an **IndexError**. Try `s[6]`.

## 3. Slicing

A **slice** takes a piece of the string:

```
s[start : stop : step]
```

- It begins at `start` and ends **before** `stop`.
- Without `start` it begins at the first character. Without `stop` it goes to the end.
- `step` is 1 if you leave it out.

```python
s = "Python"
print(s[1:4])
print(s[:3])
print(s[3:])
print(s[::2])     # every second character
print(s[::-1])    # backwards
```
```output
yth
Pyt
hon
Pto
nohtyP
```

> The length of `s[a:b]` is b − a. And `s[:3] + s[3:]` is the whole string again. That is why the end is not included.

## 4. Strings cannot be changed

A string is **immutable**: you cannot replace one of its characters. Make a new string.

```python
s = "Jython"
new = "P" + s[1:]
print(new)
s[0] = "P"
```

The last line gives a **TypeError**.

## 5. String methods

A **method** is a function that belongs to a value. It is written after a dot. All these methods give a new string (or a number or list) and leave the old one as it was.

| Method | What it does |
|---|---|
| `s.upper()`, `s.lower()` | capital letters, small letters |
| `s.title()` | a capital letter for each word |
| `s.strip()` | removes spaces at both ends |
| `s.replace(a, b)` | puts b in place of a |
| `s.find(a)` | index of the first a, or −1 |
| `s.count(a)` | how many times a occurs |
| `s.split(a)` | cuts at a and gives a list |
| `a.join(list)` | joins the strings of a list with a between them |
| `s.startswith(a)`, `s.endswith(a)` | `True` or `False` |
| `s.isdigit()` | `True` if there are only digits |

```python
s = "  classical mechanics "
t = s.strip()
print(t)
print(t.upper())
print(t.title())
print(t.replace("classical", "quantum"))
print(t.count("c"), t.find("m"))
```
```output
classical mechanics
CLASSICAL MECHANICS
Classical Mechanics
quantum mechanics
4 10
```

```python
line = "12.1,12.4,11.9"
readings = line.split(",")
print(readings)
print(" | ".join(readings))
print(line.startswith("12"))
```
```output
['12.1', '12.4', '11.9']
12.1 | 12.4 | 11.9
True
```

## 6. Going through a string

A `for` loop takes the characters one after another. Loops are explained in Unit 6; here is a first look.

```python
word = "momentum"
vowels = 0
for ch in word:
    if ch in "aeiou":
        vowels = vowels + 1
print(word, "has", vowels, "vowels")
```
```output
momentum has 3 vowels
```

Use **Step by step** to see `ch` move through the word.

## 7. Text and numbers

```python
m = 5
print("Mass = " + str(m) + " kg")
print("Mass = " + m + " kg")
```

`+` cannot join text and a number, so the second line gives a **TypeError**. Use `str()`, or better an f-string, which you meet in Unit 4: `f"Mass = {m} kg"`.

## 8. Write your own code

[[sim:pylab t=4]]

## 9. Summary

> **Summary:** `+` joins strings, `*` repeats them, `len()` counts the characters. Indices start at 0, and −1 is the last character. A slice `s[a:b]` begins at a and ends before b. Strings are immutable: methods such as `upper()` and `replace()` give a new string.
