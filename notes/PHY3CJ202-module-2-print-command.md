---
title: "The print() Command"
date: 2026-12-31
order: 1
unit: 3
---

Python is a language that you learn by typing. Every grey box in these notes is a small program that you can change. Press **▶ Run** and the output appears below the box, as in a Colab notebook. If something is wrong, the error message appears there too, with the line marked in red.

## 1. Your first program

`print()` writes a message on the screen. Text must stand between quotation marks, single `'...'` or double `"..."`.

```python
print("I am learning Python")
print('Physics is fun')
print(1234)
print(3 + 4)
```
```output
I am learning Python
Physics is fun
1234
7
```

The first two lines print text exactly as it is written. In the last line there are no quotation marks, so Python works out 3 + 4 first and prints the result.

### Three things about this panel

- **Run** carries out the whole program from the first line to the last.
- **Step by step** shows which line is carried out next and what every variable holds.
- **Start again** brings back the original program. You cannot break anything.

## 2. Syntax

```
print(object1, object2, ..., sep=' ', end='\n')
```

| Part | Meaning | If you leave it out |
|---|---|---|
| **objects** | what to print; as many as you like, with commas between them | an empty line is printed |
| **sep** | what to put between two objects | one space |
| **end** | what to put after the last object | `\n`, a new line |

```python
v = 23.5
print("The velocity of the body is", v, "m/s")
```
```output
The velocity of the body is 23.5 m/s
```

A comma inside `print()` joins text and numbers and puts a space between them.

## 3. The separator: sep

```python
print("Hello", "how are you?", sep="---")
print("velocity", 23.5, sep=" = ")
print(31, 12, 2026, sep="/")
print("a", "b", "c", sep="")
```
```output
Hello---how are you?
velocity = 23.5
31/12/2026
abc
```

## 4. The end of the line: end

Every `print()` normally moves to a new line. With `end` you decide what comes after the message.

```python
print("Loading", end="...")
print("done")
for t in range(5):
    print(t, end=" ")
```
```output
Loading...done
0 1 2 3 4
```

## 5. New line and tab

Inside a string, a backslash gives the next letter a special meaning.

| Code | Effect |
|---|---|
| `\n` | new line |
| `\t` | tab, moves to the next column |
| `\\` | the backslash itself |
| `\"` | a quotation mark inside the text |

```python
print("The velocity is 23.5 m/s.\nThe moving body is a car.")
print("time\tdistance")
print("1 s\t4.9 m")
print("2 s\t19.6 m")
```
```output
The velocity is 23.5 m/s.
The moving body is a car.
time	distance
1 s	4.9 m
2 s	19.6 m
```

Text with several lines can also be written between three quotation marks:

```python
print("""Newton's laws
1. Inertia
2. F = ma
3. Action and reaction""")
```
```output
Newton's laws
1. Inertia
2. F = ma
3. Action and reaction
```

## 6. Comments

Everything after `#` is a **comment**. Python skips it. Comments tell the reader what the program does.

```python
# Weight of a body
m = 2.0      # mass in kg
g = 9.8      # acceleration due to gravity in m/s^2
print("Weight =", m * g, "N")
```
```output
Weight = 19.6 N
```

## 7. When something goes wrong

Everybody makes mistakes while typing. Python stops and tells you where it had difficulty. Run this program, read the message, and then correct the line.

```python
print("Mass = 5 kg)
```

Read an error message from the bottom: the last line gives the **kind** of error and the reason. The lines above give the **place**. Here a quotation mark is missing at the end of the text.

> Python 2 wrote `print "hello"` without brackets. Old books still show it. In Python 3 the brackets are necessary.

> If the last line of a program is only a value, such as `3 + 4`, this panel and Colab show it without `print()`. A program that you save as a file and run does not. Make it a habit to use `print()`.

## 8. Write your own code

[[sim:pylab t=1]]

## 9. Summary

> **Summary:** `print()` shows text and values. Text needs quotation marks. `sep` is written between the objects and `end` after the last one. `\n` starts a new line, `\t` moves to the next column, and `#` begins a comment.
