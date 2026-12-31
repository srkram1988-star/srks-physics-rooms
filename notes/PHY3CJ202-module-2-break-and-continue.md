---
title: "break and continue"
date: 2026-12-31
order: 14
unit: 6
---

Two statements change the normal course of a loop. Both are written inside the loop, usually after an `if`.

| Statement | Effect |
|---|---|
| `break` | leaves the loop at once |
| `continue` | skips the rest of this round and goes on with the next one |

## 1. break

![Flowchart of break: a condition inside the loop leads out of the loop](img/py-break.svg)

```python
for ch in "momentum":
    if ch == "n":
        print("found n, out of the loop")
        break
    print(ch)
print("Thank you")
```
```output
m
o
m
e
found n, out of the loop
Thank you
```

When `ch` is "n", the loop ends. The letters after it are never reached.

### Searching

Once you have found what you were looking for, there is no need to go on.

```python
readings = [9.79, 9.81, 9.78, 12.5, 9.80]
for r in readings:
    if r > 10:
        print("Something is wrong with this reading:", r)
        break
```
```output
Something is wrong with this reading: 12.5
```

### An endless loop with an exit

`while True:` would never end by itself. `break` is the way out. Type a few numbers and then `q`.

```python
total = 0
while True:
    s = input("Number, or q to finish: ")
    if s == "q":
        break
    total += float(s)
print("Total =", total)
```
```output
Number, or q to finish: 4
Number, or q to finish: 7.5
Number, or q to finish: q
Total = 11.5
```

## 2. continue

![Flowchart of continue: a condition inside the loop leads back to the start of the loop](img/py-continue.svg)

```python
for i in range(1, 11):
    if i == 6:
        continue
    print(i, end=" ")
```
```output
1 2 3 4 5 7 8 9 10
```

6 is missing. The loop does not end, it only leaves out this one round.

### Leaving out bad readings

```python
readings = [2.01, -1, 1.98, 0, 2.03]
total, n = 0, 0
for t in readings:
    if t <= 0:
        continue        # a time cannot be zero or negative
    total += t
    n += 1
print(f"{n} good readings, mean = {total/n:.3f} s")
```
```output
3 good readings, mean = 2.007 s
```

## 3. The difference, side by side

```python
print("break:   ", end=" ")
for i in range(1, 8):
    if i == 4:
        break
    print(i, end=" ")
print()
print("continue:", end=" ")
for i in range(1, 8):
    if i == 4:
        continue
    print(i, end=" ")
```
```output
break:    1 2 3 
continue: 1 2 3 5 6 7
```

Run it **step by step** and compare what happens at i = 4.

> In a `while` loop, change the variable **before** `continue`. Otherwise the change is skipped as well, and the loop never ends.

## 4. else after a loop

A loop can have an `else`. It is carried out only if the loop was **not** left with `break`. This is just right for the test of a prime number.

```python
n = int(input("Enter a number greater than 1: "))
for d in range(2, int(n**0.5) + 1):
    if n % d == 0:
        print(n, "is not prime, it is divisible by", d)
        break
else:
    print(n, "is prime")
```
```output
Enter a number greater than 1: 91
91 is not prime, it is divisible by 7
```

Look at the indentation: `else` stands under `for`, not under `if`.

## 5. break and nested loops

`break` leaves only the **inner** loop, the one in which it stands.

```python
for i in range(1, 4):
    for j in range(1, 4):
        if j == 2:
            break
        print("i =", i, " j =", j)
```
```output
i = 1  j = 1
i = 2  j = 1
i = 3  j = 1
```

`pass` is a third small statement. It does nothing at all and holds the place where Python expects a block.

## 6. Write your own code

[[sim:pylab t=14]]

## 7. Summary

> **Summary:** `break` ends the loop. `continue` ends only the present round. In nested loops both act on the inner loop. The `else` of a loop is carried out if there was no `break`.
