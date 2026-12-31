---
title: "Writing an Algorithm: Sum of Two Numbers"
date: 2026-12-31
order: 10
unit: 2
---

Reference: the method follows Karl Beecher, *Computational Thinking* (BCS, 2017), Chapter 2 (sequence, selection, iteration, state and pseudocode, pp. 25–30). The algorithms themselves are named in the syllabus and are not worked out in that chapter.

## 1. Four questions before you write

1. What is the **input**?
2. What is the **output**?
3. Which steps lead from one to the other? (sequence, selection, iteration)
4. Does it work for **every** input, also for the strange ones?

For the sum of two numbers: the input is A and B, the output is S, and one step is enough.

## 2. The algorithm

### As numbered steps

```
Step 1: Start
Step 2: Read two numbers A and B
Step 3: S = A + B
Step 4: Print S
Step 5: Stop
```

### As a flowchart

| Symbol | Used for |
|---|---|
| Oval | start and stop |
| Parallelogram | input and output |
| Rectangle | a calculation or an assignment |
| Diamond | a decision, with one exit for Yes and one for No |
| Arrow | the direction of flow |

Run it and follow the gold box:

[[sim:ctrun a=sum only=1]]

This algorithm is a pure **sequence**. There is no loop and no decision.

> **SRK's tip:** In the examination write **Start**, **Input**, **Process**, **Output**, **Stop** even for the simplest algorithm. A flowchart without Start and Stop loses marks.

### Trace table for A = 7, B = 5

| Step | A | B | S |
|---|---|---|---|
| 2 | 7 | 5 | – |
| 3 | 7 | 5 | 12 |
| 4 | output 12 | | |

### In Python (a look ahead to Module 2)

```
A = float(input("First number: "))
B = float(input("Second number: "))
S = A + B
print("Sum =", S)
```

`input` gives a text, so `float` is needed to change it to a number. Without it, "7" + "5" would give "75".

## 3. What if the order is wrong?

If step 3 stands before step 2, the computer has no values for A and B, and it stops with an error. The step is right, only its place is wrong.

## 4. Worked examples

### Example A: area and perimeter

```
1. start
2. input l, b
3. area = l × b
4. perimeter = 2 × (l + b)
5. output area, perimeter
6. stop
```

For l = 4 and b = 3: area = 12, perimeter = 14.

### Example B: final velocity

Input u, a, t. v = u + a × t. Output v. For u = 5 m/s, a = 2 m/s², t = 3 s: v = **11 m/s**. The structure is the same as for the sum.

### Example C: sum of many numbers

With 100 numbers we do not write 100 variables. We use a loop:

```
input n
S = 0
repeat n times:
    input x
    S = S + x
output S
```

S is called an **accumulator**. It must start with 0. With readings 9.7, 9.9, 9.8 the values of S are 0, 9.7, 19.6, 29.4, and the mean is 29.4/3 = 9.8.

[[sim:ctrun a=sumn only=1]]

## 5. Summary

> **Summary:** Find the input, the output and the steps between them. The sum of two numbers is a pure sequence: start, input, process, output, stop. Ovals mark the ends, parallelograms input and output, rectangles calculations, diamonds decisions. For many numbers use a loop and an accumulator that starts with 0.
