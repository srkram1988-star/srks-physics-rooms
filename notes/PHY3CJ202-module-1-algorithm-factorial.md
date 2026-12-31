---
title: "Algorithm: Factorial of a Number"
date: 2026-12-31
order: 11
unit: 2
---

Reference: the method follows Karl Beecher, *Computational Thinking* (BCS, 2017), Chapter 2 (sequence, selection, iteration, state and pseudocode, pp. 25–30). The algorithms themselves are named in the syllabus and are not worked out in that chapter.

## 1. The factorial

$$
n!=1\times2\times3\times\cdots\times n,\qquad 0!=1
$$

It is the number of ways to put n different things in a row. Three books A, B, C can stand in 3! = 6 orders: ABC, ACB, BAC, BCA, CAB, CBA. In statistical physics, factorials count the microstates of a system.

The key to the algorithm is that each factorial comes from the one before:

$$
n!=n\times(n-1)!
$$

## 2. The algorithm

```
Step 1: Start
Step 2: Read n
Step 3: f = 1, i = 1
Step 4: While i ≤ n, repeat steps 5 and 6
Step 5:     f = f × i
Step 6:     i = i + 1
Step 7: Print f
Step 8: Stop
```

[[sim:ctrun a=fact only=1]]

- **Input:** a whole number n ≥ 0. **Output:** f = n!.
- **Iteration:** the loop runs n times.
- **Selection:** the condition i ≤ n is tested before each round.

### Trace table for n = 4

| Round | i ≤ 4 ? | f = f × i | i = i + 1 |
|---|---|---|---|
| start | | 1 | 1 |
| 1 | yes | 1 × 1 = 1 | 2 |
| 2 | yes | 1 × 2 = 2 | 3 |
| 3 | yes | 2 × 3 = 6 | 4 |
| 4 | yes | 6 × 4 = 24 | 5 |
| end | no | output 24 | |

> **SRK's tip:** A **sum** starts with **0**, a **product** starts with **1**. If f starts with 0, the answer is 0 for every n.

## 3. Test the strange cases

- **n = 0:** the condition 1 ≤ 0 is false at once. The loop is skipped and f = 1. This is right, because 0! = 1. (With the test at the end of the loop it would also give 1, but only by luck: the round multiplies by 1.)
- **n < 0:** the factorial is not defined. The algorithm above would wrongly print 1. Add a selection:

```
if n < 0, then print "not defined"
else find f with the loop and print f
```

## 4. In Python

```
n = int(input("n = "))
if n < 0:
    print("Factorial is not defined")
else:
    f = 1
    for i in range(1, n + 1):
        f = f * i
    print(f)
```

`range(1, n + 1)` gives 1, 2, …, n. The last number, n + 1, is not included. This question with the program was asked in the Calicut examination of November 2025 (6 marks).

## 5. Factorials grow fast

| n | 5 | 10 | 15 | 20 |
|---|---|---|---|---|
| n! | 120 | 3 628 800 | 1.31 × 10¹² | 2.43 × 10¹⁸ |

An algorithm that has to try all n! orders is hopeless for large n. At 10⁹ trials each second, 20! trials take about 77 years.

## 6. Worked examples

### Example A: a series

e^{x} = 1 + x + x²/2! + x³/3! + … We need not compute each factorial again. Each term comes from the last one: term = term × x/i.

```
input x, n
term = 1,  s = 1
for i = 1 to n:
    term = term × x / i
    s = s + term
output s
```

For x = 1 and n = 4: 1 + 1 + 0.5 + 0.1667 + 0.0417 = **2.7083** (exact: 2.7183).

### Example B: choices

In how many ways can 2 students be chosen from 5? 5!/(2! 3!) = 120/(2 × 6) = **10**.

### Example C: find the mistake

A student writes i = i + 1 before f = f × i, with i = 1 at the start and the test i ≤ n. For n = 3: f = 1 × 2, then 2 × 3, then 6 × 4 = **24**, which is 4!. Two correct lines in the wrong order give a wrong result.

## 7. Summary

> **Summary:** Start with f = 1 and multiply by i = 1, 2, …, n in a loop. The loop runs n times. For n = 0 it does not run, and the answer is 1. Negative numbers need a separate test. A product starts with 1, a sum with 0.
