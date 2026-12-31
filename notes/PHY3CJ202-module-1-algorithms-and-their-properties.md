---
title: "Algorithmic Thinking: What Is an Algorithm?"
date: 2026-12-31
order: 6
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Algorithmic thinking”, pp. 25–26. This note explains the ideas in my own words.

## 1. From logic to algorithms

Logic tells us what is true. But it does not **do** anything. The rules of noughts and crosses tell us when the game is over. They do not play the game.

To build something that works, we must put the decisions and the actions in order. This is the job of an algorithm.

**Definition.** An algorithm is a finite sequence of clearly defined, unambiguous steps, with a clear start and a clear end, that carries out a task.

A recipe, the assembly plan of a cupboard and the procedure in your lab manual are close to algorithms. But a real algorithm works on **data**, not on onions.

## 2. The properties of an algorithm

### A collection of individual steps

The task is broken into single steps. “Heat the oven to 180 °C.” “Add two spoons of sugar.”

### Definiteness

Every step has **one and only one meaning**. “Some sugar” and “cook for a while” are not allowed. A computer has no common sense to fill the gap.

### Sequence

The steps are carried out **in the given order**. Cutting an onion and then frying it is not the same as frying it and then cutting it. With numbers:

- 3, multiply by 2, add 5: 3 → 6 → **11**
- 3, add 5, multiply by 2: 3 → 8 → **16**

[[sim:ctrobot]]

### More properties asked in examinations

The book describes the three properties above and puts “finite” and “clear start and end” into its definition. Examination answers usually list these:

| Property | Meaning |
|---|---|
| Input | It takes zero or more values from outside |
| Output | It gives at least one result |
| Definiteness | Each step is clear and has one meaning |
| Finiteness | It ends after a finite number of steps |
| Effectiveness | Each step is simple enough to be carried out exactly in a finite time |
| Generality | It works for all inputs of the same kind, not for one example |

> **SRK's tip:** To remember five properties for the examination: **I O D F E** (input, output, definiteness, finiteness, effectiveness).

## 3. How do we write an algorithm?

1. **Numbered steps** in simple English.
2. **Pseudocode:** short lines that look like a program, but are written for people. There is no fixed grammar. Lines inside a loop are indented.
3. **Flowchart:** boxes and arrows (see the notes of Unit 2).

From any of these, the step to a Python program is small.

**Physics comparison.** The procedure for the simple pendulum in your record book is an algorithm: set the length, start 20 oscillations, read the time, divide by 20, repeat for the next length, stop after six lengths. If you exchange “divide by 20” and “read the time”, nothing sensible comes out.

## 4. Worked examples

### Example A: is this an algorithm?

“1. Think of a large number. 2. Add 1. 3. Go to step 2.” Not an algorithm. Step 1 is not definite (how large?) and it never ends.

### Example B: repair a step

“Measure the diameter of the wire a few times and take the average.” Definite form: “Repeat 5 times: read the screw gauge at a new place and add the reading to S. Then d = S/5.”

### Example C: write one

Convert a temperature from Celsius to Fahrenheit.

```
1. start
2. input C
3. F = 1.8 × C + 32
4. output F
5. stop
```

For C = 37 we get F = 66.6 + 32 = **98.6**. If step 3 were “add 32, then multiply by 1.8”, we would get 124.2.

## 5. Summary

> **Summary:** An algorithm is a finite sequence of definite steps with a clear start and end. Its steps are separate, each has only one meaning, and the order matters. It takes input, gives output, ends in a finite time and works for all inputs of its kind. We write it as numbered steps, as pseudocode or as a flowchart.
