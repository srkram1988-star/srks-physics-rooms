---
title: "Algorithm: Fibonacci Series"
date: 2026-12-31
order: 13
unit: 2
---

Reference: the method follows Karl Beecher, *Computational Thinking* (BCS, 2017), Chapter 2 (sequence, selection, iteration, state and pseudocode, pp. 25–30). The algorithms themselves are named in the syllabus and are not worked out in that chapter.

## 1. The series

0, 1, 1, 2, 3, 5, 8, 13, 21, 34, …

The first two terms are given. Every other term is the sum of the two before it:

$$
F_1=0,\quad F_2=1,\quad F_n=F_{n-1}+F_{n-2}
$$

(Some books start with 1, 1. Say in your answer which start you use.) The numbers appear in the spirals of a sunflower and in the scales of a pine cone.

Such a rule, which gives the next value from earlier ones, is called a **recurrence**. The step-by-step solution of the equation of motion in Module 4 has the same form.

## 2. The idea: two variables that move along

To find the next term we need only the last two. So we keep two variables, a and b, and move them along the series:

- output a,
- c = a + b,
- a takes the value of b, and b takes the value of c.

[[sim:ctfib]]

## 3. The algorithm (first n terms)

```
Step 1: Start
Step 2: Read n
Step 3: a = 0, b = 1, i = 1
Step 4: While i ≤ n, repeat steps 5 to 8
Step 5:     Print a
Step 6:     c = a + b
Step 7:     a = b, then b = c
Step 8:     i = i + 1
Step 9: Stop
```

[[sim:ctrun a=fib only=1]]

### Trace table for n = 5

| i | printed a | c = a + b | new a | new b |
|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 1 |
| 2 | 1 | 2 | 1 | 2 |
| 3 | 1 | 3 | 2 | 3 |
| 4 | 2 | 5 | 3 | 5 |
| 5 | 3 | 8 | 5 | 8 |

Output: 0, 1, 1, 2, 3.

> **SRK's tip:** The order in step 7 matters. If you write b = c first and then a = b, the old b is lost, and the output becomes 0, 1, 2, 4, 8, …

## 4. “Up to a term” or “up to a value”?

Read the question with care.

| Question | Condition of the loop |
|---|---|
| Print the first n terms | while i ≤ n |
| Print the terms not larger than N | while a ≤ N |

For the second form no counter is needed:

```
input N
a = 0,  b = 1
while a ≤ N:
    print a
    c = a + b
    a = b
    b = c
```

With N = 50: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34. The next term, 55, is too large.

## 5. In Python

```
n = int(input("Number of terms: "))
a, b = 0, 1
for i in range(n):
    print(a, end=" ")
    a, b = b, a + b
```

The last line works out the whole right side first, so no third variable is needed.

## 6. Worked examples

### Example A: the golden ratio

8/5 = 1.6, 13/8 = 1.625, 21/13 = 1.6154, 34/21 = 1.6190. The ratio of neighbours comes closer and closer to 1.6180, the **golden ratio** (1 + √5)/2. Reason: if x is the ratio, F_n = F_{n−1} + F_{n−2} gives x = 1 + 1/x.

### Example B: the tenth term

0, 1, 1, 2, 3, 5, 8, 13, 21, **34**. (With the start 1, 1 the tenth term is 55.)

### Example C: sum of the terms

Add S = 0 before the loop and S = S + a inside it. For n = 6: 0 + 1 + 1 + 2 + 3 + 5 = **12**. Check: the sum is always the term F_{n+2} minus 1. Here F₈ = 13, and 13 − 1 = 12.

## 7. Summary

> **Summary:** Keep the last two terms in a and b. In each round print a, find c = a + b, then move on: a = b, b = c, in this order. A counter stops the loop after n terms; the condition a ≤ N stops it at a value. The ratio of neighbours approaches 1.618.
