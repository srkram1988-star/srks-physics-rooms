---
title: "More Algorithms for the Examination"
date: 2026-12-31
order: 14
unit: 2
---

Reference: the method follows Karl Beecher, *Computational Thinking* (BCS, 2017), Chapter 2 (sequence, selection, iteration, state and pseudocode, pp. 25–30). The algorithms themselves are named in the syllabus and are not worked out in that chapter.

The syllabus says that algorithms **other** than the four listed can be asked as application questions. In the first examinations of this course, in November 2025, this did happen: the largest of three numbers (Calicut, 3 marks), a test for prime numbers (Christ College, 6 marks), and odd or even (minor paper of Christ College, 3 marks). Learn the method, not only the answers.

Choose any algorithm from the list, change the input and follow the steps:

[[sim:ctrun a=max3]]

## 1. Largest of three numbers

```
1. Start
2. Read a, b, c
3. max = a
4. If b > max, then max = b
5. If c > max, then max = c
6. Print max
7. Stop
```

For 12, 31, 25: max = 12, then 31, and 25 > 31 is false. Output **31**.

The other method compares directly: if a ≥ b and a ≥ c, then a is the largest; else if b ≥ c, then b; else c. Use **≥**, not >. Suppose you write “if a > b and a > c, print a; else if b > a and b > c, print b; else print c”. For the input 5, 5, 3 both tests fail and the output is 3, which is wrong.

> **SRK's tip:** The method with `max` is better. It works in the same way for 3 numbers or for 3000: put step 4 in a loop.

## 2. Odd or even

```
1. Start
2. Read n
3. r = remainder of n ÷ 2   (n mod 2)
4. If r = 0, then print "even", else print "odd"
5. Stop
```

17 = 2 × 8 + 1, so r = 1: odd. Zero is even.

## 3. Prime number

A prime number is larger than 1 and has no divisors except 1 and itself.

```
1. Start
2. Read n
3. If n < 2, then print "not prime" and stop
4. i = 2
5. While i × i ≤ n, repeat steps 6 and 7
6.     If n mod i = 0, then print "not prime" and stop
7.     i = i + 1
8. Print "prime"
9. Stop
```

**Why only up to √n?** If n = p × q, then p and q cannot both be larger than √n. So if there is a divisor, there is one that is not larger than √n. For n = 97 the divisors 2 to 9 are enough: 8 tests in place of 95.

The simpler version tests i = 2 to n − 1. It is also correct, only slower.

Check with 91: 91 mod 7 = 0, so 91 = 7 × 13 is **not** prime.

## 4. Sum of the first n natural numbers

s = 0; for i = 1 to n: s = s + i. For n = 10 the result is 55, the same as n(n + 1)/2.

## 5. Greatest common divisor (Euclid)

```
input a, b
while b ≠ 0:
    r = a mod b
    a = b
    b = r
output a
```

84 and 36: 84 mod 36 = 12, 36 mod 12 = 0. Answer **12**. This is one of the oldest algorithms, about 2300 years old.

## 6. Sum of the digits

```
input n
s = 0
while n > 0:
    s = s + n mod 10
    n = whole part of n ÷ 10
output s
```

1729: 9 + 2 + 7 + 1 = **19**.

## 7. Roots of a quadratic equation

```
input a, b, c      (a ≠ 0)
D = b² − 4ac
if D > 0, then print (−b + √D)/2a and (−b − √D)/2a
else if D = 0, then print −b/2a
else print "no real roots"
```

For x² − 5x + 6 = 0: D = 25 − 24 = 1, roots 3 and 2. This is a **ladder** of selections with three cases. A flowchart needs two diamonds.

## 8. Physics: table of free fall

```
input T
t = 0
while t ≤ T:
    s = 0.5 × 9.8 × t × t
    print t, s
    t = t + 1
```

For T = 3: 0, 4.9, 19.6, 44.1 m. With the condition s < H in place of t ≤ T, the same loop finds when a stone reaches the ground.

## 9. How to write any algorithm in the examination

1. Write the input and the output in one line.
2. Do one small example by hand, and watch what you do.
3. Write Start, Input, the steps, Output, Stop. Number them.
4. Indent the steps inside a loop or an “if”.
5. Trace it for a small number, and for one strange case (0, 1, equal numbers, a negative number).

> **Summary:** Take the first number as the largest and compare the others with it. Use the remainder for odd or even, for divisors and for digits. A prime number needs tests only up to √n. For a new problem: find input and output, do an example by hand, write the steps, then trace them.
