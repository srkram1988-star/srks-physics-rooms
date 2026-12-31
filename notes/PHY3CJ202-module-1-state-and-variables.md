---
title: "State and Variables"
date: 2026-12-31
order: 7
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Detour: State in algorithms”, pp. 26–27. This note explains the ideas in my own words.

## 1. State

**Definition.** The state of a program is the set of all values that it keeps track of at one instant.

Think of a cook. Take a photograph of the kitchen after each step. In the first photo there are eggs, flour and milk on the table. In the next one the flour is in the bowl. Then the eggs join it. Each photo is a **state**. The recipe is what leads from one photo to the next.

An algorithm has **no view of the whole story**. The computer looks at one step at a time, and after the step it forgets it. Only the state is left. This is why the order of the steps is so important: each step works on the state that the last one left behind.

## 2. Variables

If a value will be needed later, we must tell the computer to keep it. For this we use a **variable**: a named place that holds one value.

Writing a value into a variable is called **assignment**. The new value **replaces** the old one.

[[sim:ctstate]]

| | Variable in mathematics | Variable in an algorithm |
|---|---|---|
| Idea | stands for a quantity | a slate where a value is written |
| x = x + 1 | impossible, it has no solution | “take the value of x, add 1, write the result back into x” |
| In time | the same x in the whole equation | can change at every step |

So **=** in an algorithm is not a statement that two sides are equal. It is an action, from right to left:

1. Work out the right side with the **present** values.
2. Write the result into the variable on the left.

> **SRK's tip:** Read “x = x + 1” aloud as “x **becomes** x + 1”. Some books write x ← x + 1 for this reason.

## 3. The trace table

A **trace table** has one row for each step and one column for each variable. It is a list of all the snapshots. You can do it by hand in the examination, and it is the best way to find a mistake.

Example: x = 4, then x = x + 3, then y = 2 × x, then x = y − x.

| Step | x | y |
|---|---|---|
| x = 4 | 4 | – |
| x = x + 3 | 7 | – |
| y = 2 × x | 7 | 14 |
| x = y − x | 7 | 14 |

In the last step 14 − 7 = 7, so x is 7 again.

**Physics comparison.** In mechanics the state of a particle is its position and its velocity at one instant. From this state and the force, Newton’s law gives the next state a short time later. A simulation of motion is exactly this: a loop that changes the state x, v again and again.

## 4. Worked examples

### Example A: exchange two values

The wrong way: a = b, then b = a. With a = 3 and b = 8, the first step makes a = 8, and the 3 is **lost**. The second step gives b = 8.

The right way uses a third variable:

```
temp = a
a = b
b = temp
```

| Step | a | b | temp |
|---|---|---|---|
| start | 3 | 8 | – |
| temp = a | 3 | 8 | 3 |
| a = b | 8 | 8 | 3 |
| b = temp | 8 | 3 | 3 |

To exchange the drinks in two glasses you also need a third glass.

### Example B: exchange with sums only

a = a + b, b = a − b, a = a − b. With 3 and 8: a = 11, b = 3, a = 8. It works for whole numbers without a third variable.

### Example C: one step of motion

A ball has y = 20 m and v = 0. In each step of Δt = 1 s do v = v − 9.8, then y = y + v. After step 1: v = −9.8, y = 10.2. If you change the order (first y, then v), then y = 20 and v = −9.8. The **order of the two lines** changes the result. The true value is 20 − 4.9 = 15.1 m, so smaller steps are needed. You will meet this in Module 4.

## 5. Summary

> **Summary:** State is the set of all values at one instant. The computer works one step at a time and remembers only what is kept in variables. Assignment replaces the old value, and x = x + 1 is a correct step. A trace table lists the state after every step.
