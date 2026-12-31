---
title: "Logical Operators"
date: 2026-12-31
order: 4
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Logical operators”, pp. 18–19. This note explains the ideas in my own words.

## 1. Joining propositions

“If the weather is sunny **and** I am on holiday, then I will lie in the garden.” Two propositions are joined by **AND**. If one of them is false, I stay inside.

A **logical operator** joins propositions, or changes one. We use five of them every day, but in logic each has one exact meaning.

| Operator | Technical name | True when |
|---|---|---|
| AND | conjunction | both are true |
| OR | disjunction | at least one is true |
| NOT | negation | the statement is false |
| IMPLIES | implication | always, except when the first is true and the second false |
| IF AND ONLY IF | biconditional | both have the same value |

[[sim:ctlogic]]

## 2. The five operators, one by one

We use the game of noughts and crosses for the examples, as the book does.

### AND (conjunction)

**All** parts must be true.

“If at least one square is empty **and** no player has a row, then the game goes on.”

### OR (disjunction)

**At least one** part must be true. Both may be true together.

“If a player has a row **or** all squares are full, then the game is over.” Both can happen with the last move, and the game is still over.

### NOT (negation)

It does not join. It turns one value into the other.

“If a square is **not** occupied, then a player may use it.”

### IMPLIES (implication)

“If a player has a row, then the game is over.” If the first part is true, the second must be true.

**You cannot go backwards.** “The game is over, so a player has a row” is wrong: it may be a draw. Also, an implication tells us that two statements go together. It does not say that one is the **cause** of the other.

### IF AND ONLY IF (biconditional)

“No more moves are possible **if and only if** all squares are full.” Now you **can** go backwards. Both parts are true together or false together.

> **SRK's tip:** To choose between IMPLIES and IF AND ONLY IF, turn the sentence round. If the reversed sentence is still always true, it is IF AND ONLY IF.

## 3. Operators as switches

In the panel each operator is an electric circuit with a lamp.

- **AND:** two switches in **series**. Both must be closed.
- **OR:** two switches in **parallel**. One is enough.
- **NOT:** a switch that **opens** when it is pressed, as in the door of a refrigerator.
- **IF AND ONLY IF:** the two switches of a staircase lamp.

The gates in the digital electronics course do the same job with voltages.

## 4. Worked examples

### Example A: physics statements

- “A body is in equilibrium if the net force is zero **AND** the net torque is zero.” A beam with zero net force can still start to turn, so OR would be wrong.
- “A photon ejects electrons **if and only if** its energy is at least the work function” (one photon for each electron).
- “If a body moves in a circle, then it has an acceleration.” **IMPLIES** only. A falling stone has an acceleration without any circle.

### Example B: find the operator

“You may enter the lab with shoes and with a record book.” Both are needed: **AND**.
“Bring a pencil or a pen.” At least one: **OR**.
“You get tea or coffee.” In daily life this means one, not both. This is **not** the logical OR. It is “(tea OR coffee) AND NOT (tea AND coffee)”.

### Example C: evaluate

A trolley has v = 3 m/s and m = 2 kg. P: v > 2 m/s. Q: m > 5 kg. P is true, Q is false. So P AND Q is false, P OR Q is true, NOT Q is true, P IMPLIES Q is false, and P IF AND ONLY IF Q is false.

## 5. Summary

> **Summary:** AND needs all parts. OR needs at least one. NOT turns the value round. IMPLIES is broken only by “true, then false”, and it does not work backwards. IF AND ONLY IF works both ways.
