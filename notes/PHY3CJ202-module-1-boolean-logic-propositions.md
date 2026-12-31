---
title: "Boolean Logic and Propositions"
date: 2026-12-31
order: 3
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Boolean logic”, pp. 17–18. This note explains the ideas in my own words.

## 1. Why computers like true and false

A computer is built from parts that have two states: a switch is on or off, a voltage is high or low. So it handles “yes or no” very well, and “perhaps” very badly.

**Boolean logic** is the form of logic that fits this. Every statement in it has one of only two values: **true** or **false**. Other pairs of names are also used:

| Value | Digit | Lamp | Voltage | Switch |
|---|---|---|---|---|
| True | 1 | on | high (5 V) | closed switch |
| False | 0 | off | low (0 V) | open switch |

It is named after the mathematician George Boole.

## 2. Propositions

A statement in Boolean logic is called a **proposition**. It has three properties.

### It has only one value at a time

A proposition cannot be true and false together, and it cannot be “70 % true”. The value may **change** later. “The ball is above the ground” is true now and false after it lands.

### Its meaning is clear

“It is travelling fast” is ambiguous. 150 miles per hour is fast for a car and very slow for a spacecraft. We repair the statement by saying what we mean:

“It is travelling fast, where fast means 70 miles per hour or more.”

### Propositions can be combined

“Jenny is wearing the shirt” **and** “the shirt is red” together make one **compound proposition**. The words that join them are the **logical operators** of the next note.

> **SRK's tip:** Before you write a condition in a program, ask: “Can two people disagree about it?” If they can, add a number and a unit.

## 3. From the grey world to black and white

Real problems are grey: warm, near, heavy, bright. Part of the work of a programmer is to choose the **limit** that turns grey into true or false. The choice is ours, and it must be written down.

**Physics comparison.** “The two readings agree” is not a proposition. “The two readings differ by less than 0.05 s” is. Every “equal within the error” in a laboratory record is a Boolean statement with a chosen limit.

## 4. Worked examples

### Example A: which of these are propositions?

| Statement | Proposition? | Reason |
|---|---|---|
| The speed of light in vacuum is 3 × 10⁸ m/s. | yes | true, to one digit |
| 7 is an even number. | yes | it is false, and false is a value |
| Close the door. | no | a command |
| Is the lamp on? | no | a question |
| The room is hot. | not yet | “hot” has no limit |
| The room is above 30 °C. | yes | clear, true or false |

### Example B: repair the statement

“The pendulum has nearly stopped.” Repaired: “The amplitude of the pendulum is less than 1 % of the first amplitude.”

### Example C: units matter

Limit for “fast”: 70 miles per hour = 31.3 m/s. A train moves at 100 km/h = 27.8 m/s. “The train is fast” is **false** with this limit, although 100 is larger than 70. Compare quantities only in the same unit.

## 5. Summary

> **Summary:** Boolean logic uses only true and false, which fits the two states of a computer. A proposition has one value at a time and a clear meaning, and it can be joined to others to make a compound proposition. Unclear words must be replaced by a limit with a unit.
