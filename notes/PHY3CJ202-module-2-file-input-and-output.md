---
title: "File Input and Output"
date: 2026-12-31
order: 15
unit: 7
---

Variables disappear when the program ends. What is written to a **file** stays. In the laboratory you write your readings to a file and evaluate them later.

These panels have a small folder of their own on your device. After a run, open **Files in the folder of this page** under the output to see what was written. The folder is emptied when you load the page again.

## 1. Three steps

1. **Open** the file: `f = open("name.txt", "mode")`
2. **Read** or **write**
3. **Close** the file: `f.close()`

```python
f = open("myfile.txt", "w")
f.write("Hello\n")
f.write("This is my first file.\n")
f.close()

f = open("myfile.txt", "r")
print(f.read())
f.close()
```
```output
Hello
This is my first file.
```

`open()` gives a **file object**. All reading and writing goes through it. If the file is not in the same folder as the program, write its full address, for example `r"D:\Data\myfile.txt"`. The `r` before the quotation mark makes Python take the backslashes as they are.

## 2. Access modes

The second word in `open()` is the **mode**. It says what you want to do.

| Mode | Name | If the file exists | If it does not exist | Starts at |
|---|---|---|---|---|
| `'r'` | read only | reads it | error | the beginning |
| `'r+'` | read and write | keeps the content | error | the beginning |
| `'w'` | write only | **deletes** the content | makes the file | the beginning |
| `'w+'` | write and read | **deletes** the content | makes the file | the beginning |
| `'a'` | append only | keeps the content | makes the file | the end |
| `'a+'` | append and read | keeps the content | makes the file | the end |

![The modes r, w and a: where the pointer stands after opening the file](img/py-file-modes.svg)

If you leave the mode out, it is `'r'`. A `b` at the end, as in `'rb'` and `'wb'`, means a **binary** file (see the note on pickling).

> Be careful with `'w'`. It empties an existing file at the moment of opening, without any warning.

## 3. The with statement

If an error occurs before `close()`, the file stays open and data may be lost. With `with` the file is closed automatically at the end of the block. This is the recommended way.

```python
with open("myfile.txt", "w", encoding="utf-8") as f:
    f.write("Velocity in m/s\n")
    f.write("v = 12.5\n")
print("Closed?", f.closed)
```
```output
Closed? True
```

- The work with the file must be **indented** under `with`.
- `encoding="utf-8"` makes sure that signs such as °, θ or Malayalam letters are stored correctly on every computer.

## 4. Writing

| Method | What it does |
|---|---|
| `f.write(s)` | writes one string |
| `f.writelines(L)` | writes all strings of a list, one after another |

Neither of them adds a new line. You must write `\n` yourself. Numbers must first become text, best with an f-string.

```python
lines = ["Delhi\n", "Paris\n", "London\n"]
with open("cities.txt", "w") as f:
    f.writelines(lines)

with open("fall.txt", "w") as f:
    for t in range(5):
        f.write(f"{t}\t{0.5*9.8*t**2:.1f}\n")

with open("fall.txt") as f:
    print(f.read())
```
```output
0	0.0
1	4.9
2	19.6
3	44.1
4	78.4
```

## 5. Reading

| Method | What it gives |
|---|---|
| `f.read()` | the whole file as one string |
| `f.read(n)` | the next n characters |
| `f.readline()` | the next line |
| `f.readlines()` | a list of all lines |
| `for line in f:` | one line after another |

```python
with open("cities.txt", "w") as f:
    f.write("Delhi\nParis\nLondon\n")

with open("cities.txt") as f:
    print(f.read(3))
    print(f.readline())
    print(f.readlines())

with open("cities.txt") as f:
    for line in f:
        print(line.strip())
```
```output
Del
hi

['Paris\n', 'London\n']
Delhi
Paris
London
```

After `read(3)` the pointer stands behind the third character, so `readline()` gives only the rest of the first line. `strip()` removes the `\n` at the end of each line.

## 6. Appending

```python
with open("log.txt", "w") as f:
    f.write("first line\n")
with open("log.txt", "a") as f:
    f.write("second line\n")
with open("log.txt") as f:
    print(f.read())
```
```output
first line
second line
```

## 7. Reading numbers for a calculation

Everything in a text file is text. Split each line and change the parts into numbers.

```python
with open("ohm.txt", "w") as f:
    f.write("1.0 0.21\n2.0 0.39\n3.0 0.61\n")

V, I = [], []
with open("ohm.txt") as f:
    for line in f:
        v, i = line.split()
        V.append(float(v))
        I.append(float(i))
R = [v / i for v, i in zip(V, I)]
print("Mean resistance =", round(sum(R) / len(R), 2), "ohm")
```
```output
Mean resistance = 4.94 ohm
```

## 8. Student records

A question of this kind was asked for 10 marks in the Calicut examination of November 2025.

```python
n = int(input("Number of students: "))
with open("students.txt", "w") as f:
    for k in range(n):
        name = input("Name: ")
        mark = float(input("Mark: "))
        f.write(f"{name},{mark}\n")

print("\nFrom the file:")
with open("students.txt") as f:
    for line in f:
        name, mark = line.strip().split(",")
        print(f"{name:10s} {float(mark):6.2f}")
```
```output
Number of students: 2
Name: Alan
Mark: 85.5
Name: Meera
Mark: 92

From the file:
Alan        85.50
Meera       92.00
```

## 9. If the file is not there

```python
with open("missing.txt") as f:
    print(f.read())
```

With `try` the program can react:

```python
try:
    with open("missing.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("There is no such file.")
```
```output
There is no such file.
```

## 10. Write your own code

[[sim:pylab t=15]]

## 11. Summary

> **Summary:** `open(name, mode)` opens a file. `'r'` reads, `'w'` writes and deletes the old content, `'a'` adds at the end. `with open(...) as f:` closes the file by itself. `write()` needs strings and an explicit `\n`. `read()`, `readline()` and `readlines()` read the content.
