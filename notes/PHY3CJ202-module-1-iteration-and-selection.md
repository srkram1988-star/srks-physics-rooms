---
title: "Controlling an Algorithm: Iteration and Selection"
date: 2026-12-31
order: 8
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, sections “Controlling algorithm execution” and “Example algorithm”, pp. 27–30. This note explains the ideas in my own words.

## 1. Three building blocks

Every algorithm, however long, is built from three things only.

| Block | Meaning | Words |
|---|---|---|
| **Sequence** | one step after the other | step 1, step 2, … |
| **Iteration** | repeat steps | repeat, loop, while, for |
| **Selection** | choose between steps | if … then … else |

## 2. Iteration (looping)

The song “99 Bottles of Beer” has 99 verses that differ only in a number. Nobody writes them all down. We write **one** verse and an instruction to repeat it:

```
X = 99
begin loop:
    sing the verse with X bottles
    X = X − 1
repeat loop if X > 0
```

The example shows the two things that every loop needs:

1. A **variable** that changes from one round to the next.
2. A **condition** that says when to stop.

[[sim:ctloop]]

If the line X = X − 1 is forgotten, X stays 99, the condition is always true and the loop never ends. This is an **infinite loop**, the most common mistake of beginners.

> **SRK's tip:** For every loop ask three questions. Where does it **start**? What **changes**? When does it **stop**?

### Test at the end or at the start?

In the bottle song the condition is tested at the **end**, so the verse is sung at least once. In a **while** loop it is tested at the **start**, so the steps may be skipped completely. If you do not know whether there is anything to do, test at the start.

## 3. Selection (conditional)

A selection tests the present value of a variable and decides what to do.

```
if height > 0,
    then output "in the air"
    else output "on the ground"
```

- If the condition is true, only the **then** part is carried out.
- If it is false, only the **else** part is carried out.

The end of the loop above is a selection too: “repeat if X > 0”. A selection can stand anywhere in an algorithm.

## 4. All three together: noughts and crosses

This is the idea of the example algorithm in the book:

```
1.  game = started
2.  begin loop:
3.      ask the player for a square
4.      if the square is not occupied, then put the symbol there
5.      check the board for a row
6.      if there is a row, then game = won
7.      if there is no row and no empty square, then game = drawn
8.      switch to the other player
9.  exit loop if game is won or drawn
10. display "Game over"
```

[[sim:ctox]]

- The lines are followed one after another: **sequence**.
- Line 1 gives the variable `game` its first value: **state**.
- Lines 2 to 9 form the loop: **iteration**.
- Lines 4, 6, 7 and 9 decide: **selection**.

There is a weak point. If a player taps an occupied square by mistake, line 4 does nothing, and line 8 gives the turn to the other player. The computer does not see that this is unfair. The friendly version in the panel repairs it with one more loop.

**Physics comparison.** “Increase the angle of the plane by 1°. If the block slides, stop. Otherwise repeat.” This is how you measure the angle of friction: one loop with one selection.

## 5. Worked examples

### Example A: how many rounds?

X = 20; loop: X = X − 6; repeat if X > 0. The values are 14, 8, 2, −4. The loop runs **4** times. X never equals zero, so the condition “repeat if X ≠ 0” would give an infinite loop.

### Example B: bouncing ball

A ball falls from 2 m and rises to 60 % after each bounce. After how many bounces is the height below 0.1 m?

```
h = 2,  count = 0
while h ≥ 0.1:
    h = 0.6 × h
    count = count + 1
output count
```

h = 1.2, 0.72, 0.432, 0.259, 0.156, 0.093. The output is **6**.

### Example C: a queue

In a shop, a customer with a few items in the hand needs 1 minute, one with a basket 2 minutes, one with a half-full trolley 5 and one with a full trolley 10. A self-service checkout needs 80 % of the time. The algorithm goes through the queue with a loop and adds the time of each customer with a selection:

```
time = 0
while there is a next customer:
    if items are in the hand, then time = time + 1
    if there is a basket, then time = time + 2
    if there is a half-full trolley, then time = time + 5
    if there is a full trolley, then time = time + 10
if the checkout is self-service, then time = time × 0.8
output time
```

For 2 in the hand, 3 baskets, 1 half-full and 1 full trolley: 2 + 6 + 5 + 10 = **23 min**, or 18.4 min at self-service. (The printed answer to this exercise says “reduce time by 80 per cent”. The rule means “to 80 per cent”, and the algorithm in the book also uses 0.8.)

## 6. Summary

> **Summary:** Sequence, iteration and selection are the three building blocks. A loop needs a variable that changes and a condition that ends it. A selection tests a condition and carries out one of two parts. A test at the end gives at least one round; a test at the start may give none.
