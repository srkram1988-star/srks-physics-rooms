---
title: "Common Mistakes: Clarity, If–Then–Else and Brackets"
date: 2026-12-31
order: 9
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Gotchas”, pp. 30–36. This note explains the ideas in my own words.

This note goes a little beyond the three headings named in the unit. But it uses exactly their ideas, and it saves marks.

## 1. Be clear and complete

A computer

- does exactly what it is told, even if it is silly or impossible,
- does nothing that it was not told,
- has no common sense and never asks what you meant.

If a recipe says “stir the milk, flour and eggs in a bowl”, a robot may climb into the bowl. It was not its mistake.

## 2. Wrong use of AND and OR

“Everyone whose name begins with A **and** B goes to group 1.” A person understands it. The computer tests: does the name begin with A **and** does the **same** name begin with B? This is never true, so group 1 stays empty. Correct: “begins with A **or** begins with B”.

Also, in daily talk “and” can mean “and then”: “the player made a move and the game was over”. In logic, AND joins two facts at the **same instant**. It has nothing to do with order.

### “If” in logic and in an algorithm

In logic, P → Q is a **statement** that is true or false. In an algorithm, “if P, then do Q” is an **order**: step Q is carried out only when P is true.

## 3. Missing cases

A student passes with more than 50 %.

```
if score > 50, then grade = pass
```

What happens for a score of 40? **Nothing.** The grade stays empty. A person guesses “fail”, a computer does not. So use the else part:

```
if score > 50,
    then grade = pass
    else grade = fail
```

> **SRK's tip:** For every “if”, ask “and if not?” For every limit, test three values: just below, exactly at, and just above it.

## 4. Order of precedence

In arithmetic 9 − 3 × 4 = −3, because multiplication comes first. With your own brackets, (9 − 3) × 4 = 24. Logic has such an order too:

| Rank | Operator |
|---|---|
| 1 | brackets ( ) |
| 2 | NOT ¬ |
| 3 | comparisons >, < |
| 4 | AND ∧ |
| 5 | OR ∨ |

(This is the order in the book. Python works out comparisons **before** `not`. In conditions like `not score < 51` both readings are meant as ¬(score < 51).)

## 5. The grading example

Now there are three grades: fail up to 50, ordinary pass above 50 up to 80, distinguished pass above 80. Somebody writes the test for an ordinary pass like this:

“if score is **not less than 51 or greater than 80**”

In daily English “the car is not big or red” means neither big nor red. But the computer reads

$$
(\neg(\text{score}<51))\vee(\text{score}>80)
$$

because NOT is worked out before OR.

[[sim:ctprec]]

### Score 85, without brackets

$$
\neg(85<51)\vee(85>80)=\neg\,\text{false}\vee\text{true}=\text{true}\vee\text{true}=\text{true}
$$

The student gets an ordinary pass, which is **wrong**.

### Score 85, with brackets

$$
\neg\big((85<51)\vee(85>80)\big)=\neg(\text{false}\vee\text{true})=\neg\,\text{true}=\text{false}
$$

Now the answer is right. For 55 both forms give true, so a test with 55 alone would not show the mistake.

By De Morgan’s law the correct condition is the same as

$$
(\text{score}>50)\wedge(\text{score}\le 80)
$$

for whole numbers. This form has no NOT and is the easiest to read.

> **SRK's tip:** Avoid NOT before a long expression. And when in doubt, write the brackets.

## 6. Worked examples

### Example A: evaluate step by step

P = true, Q = false, R = false. Find ¬P ∨ Q ∧ R. First NOT: ¬P = false. Then AND: Q ∧ R = false. Then OR: false ∨ false = **false**.

### Example B: AND before OR

P = true, Q = true, R = false. P ∨ Q ∧ R = P ∨ (Q ∧ R) = true ∨ false = **true**. But (P ∨ Q) ∧ R = true ∧ false = **false**.

### Example C: a range in physics

“Visible light: wavelength between 400 and 700 nm.” Correct: λ ≥ 400 ∧ λ ≤ 700. With ∨ the condition is true for **every** wavelength. With λ < 400 ∧ λ > 700 it is true for none.

### Example D: the order of the tests

```
if score > 50, then grade = ordinary pass
else if score > 80, then grade = distinguished pass
else grade = fail
```

A score of 90 satisfies the first test, so the second is never reached. Put the **stricter** test first.

## 7. Summary

> **Summary:** A computer follows the words, not the meaning. Use AND and OR in their logical sense, give every “if” an answer for the other case, and remember the order: brackets, NOT, comparisons, AND, OR. If a condition has several parts, write the brackets yourself and test the limits.
