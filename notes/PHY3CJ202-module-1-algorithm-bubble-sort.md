---
title: "Algorithm: Bubble Sort"
date: 2026-12-31
order: 12
unit: 2
---

Reference: the method follows Karl Beecher, *Computational Thinking* (BCS, 2017), Chapter 2 (sequence, selection, iteration, state and pseudocode, pp. 25–30). The algorithms themselves are named in the syllabus and are not worked out in that chapter.

## 1. The idea

We want to put a list of numbers into ascending order. A computer cannot look at the whole list at once. It can only compare **two** numbers at a time.

**Bubble sort:** go through the list from left to right. Compare each number with its right neighbour. If the left one is larger, exchange them. Repeat until the list is in order.

In the first pass the **largest** number always moves to the right end, like a bubble that rises in water. In the second pass the second largest reaches its place, and so on.

[[sim:ctsort]]

## 2. The algorithm

```
Step 1: Start
Step 2: Read the list A[1], A[2], …, A[n]
Step 3: For pass = 1 to n − 1, repeat steps 4 to 6
Step 4:     For j = 1 to n − pass, repeat steps 5 and 6
Step 5:         If A[j] > A[j + 1],
Step 6:             then exchange A[j] and A[j + 1]
Step 7: Print the list
Step 8: Stop
```

There is a loop **inside** a loop. These are called **nested** loops. The exchange needs a third variable: temp = A[j], A[j] = A[j + 1], A[j + 1] = temp.

### Why n − 1 passes?

Each pass puts one number into its final place. When n − 1 numbers are in place, the last one must be right too.

### Why only up to n − pass?

After pass 1 the last number is in its place, after pass 2 the last two, and so on. There is no need to compare them again.

## 3. A complete example

List: 5, 1, 4, 2, 8.

| Pass | Comparisons | List after the pass |
|---|---|---|
| start | | 5, 1, 4, 2, 8 |
| 1 | 5>1 yes, 5>4 yes, 5>2 yes, 5>8 no | 1, 4, 2, 5, **8** |
| 2 | 1>4 no, 4>2 yes, 4>5 no | 1, 2, 4, **5, 8** |
| 3 | 1>2 no, 2>4 no | 1, 2, **4, 5, 8** |
| 4 | 1>2 no | **1, 2, 4, 5, 8** |

Comparisons: 4 + 3 + 2 + 1 = 10. Exchanges: 3 + 1 = 4.

> **SRK's tip:** In the examination, write the whole list after **every** pass. Marks are given for the passes, not only for the last line.

## 4. How much work?

In pass 1 there are n − 1 comparisons, in pass 2 there are n − 2, and in the last pass there is 1:

$$
C=(n-1)+(n-2)+\cdots+1=\frac{n(n-1)}{2}
$$

For large n this is about n²/2. A list ten times as long needs about 100 times the work. We say that the algorithm is **of order n²**, written O(n²).

| n | 5 | 10 | 100 | 1000 |
|---|---|---|---|---|
| n(n − 1)/2 | 10 | 45 | 4950 | 499 500 |

The largest number of **exchanges** is also n(n − 1)/2. It is needed when the list starts in the opposite order.

## 5. Stopping early

If a whole pass makes **no exchange**, every number is not larger than its right neighbour, so the list is sorted. We keep this fact in a variable:

```
for pass = 1 to n − 1:
    swapped = false
    for j = 1 to n − pass:
        if A[j] > A[j + 1],
            then exchange them, swapped = true
    if swapped = false, exit the loop
```

A sorted list then needs only one pass with n − 1 comparisons. In the example above the algorithm stops after pass 3 with 9 comparisons.

## 6. In Python

```
A = [5, 1, 4, 2, 8]
n = len(A)
for p in range(1, n):
    for j in range(0, n - p):
        if A[j] > A[j + 1]:
            A[j], A[j + 1] = A[j + 1], A[j]
print(A)
```

Python counts from 0, so the first element is A[0]. That is why j runs from 0 to n − p − 1.

## 7. Worked examples

### Example A: by hand

Sort 7, 3, 9, 1. Pass 1: 3, 7, 1, 9. Pass 2: 3, 1, 7, 9. Pass 3: 1, 3, 7, 9. Comparisons: 3 + 2 + 1 = **6**. Exchanges: 2 + 1 + 1 = **4**.

### Example B: descending order

Change only one sign: exchange if A[j] **<** A[j + 1]. Now the smallest number moves to the right end.

### Example C: counting exchanges without sorting

An exchange repairs exactly one pair that stands in the wrong order. In 4, 3, 2, 1 all 6 pairs are wrong, so 6 exchanges are needed. In 7, 3, 9, 1 the wrong pairs are (7,3), (7,1), (3,1), (9,1): **4**, as found above.

### Example D: median of readings

Readings: 9.9, 9.6, 9.8, 9.7, 9.8. Sorted: 9.6, 9.7, 9.8, 9.8, 9.9. The middle one, 9.8, is the median. Sorting is the first step.

## 8. Summary

> **Summary:** Compare neighbours and exchange them if they are in the wrong order. After each pass the largest of the rest is in its place, so n − 1 passes are enough. The number of comparisons is n(n − 1)/2, of order n². With a “swapped” variable the algorithm stops as soon as a pass makes no exchange.
