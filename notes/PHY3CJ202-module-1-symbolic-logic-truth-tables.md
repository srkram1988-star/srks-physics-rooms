---
title: "Symbolic Logic and Truth Tables"
date: 2026-12-31
order: 5
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Symbolic logic”, pp. 19–24. This note explains the ideas in my own words.

## 1. Why symbols?

Words are long and often have two meanings. “She is a fast reader **or** she has read the book before”: both may be true. “The starter is soup **or** salad”: only one. The same word has two meanings.

**Symbolic logic** puts a letter in place of each proposition and a symbol in place of each operator.

| Operator | Symbol | Example |
|---|---|---|
| AND | ∧ | A ∧ B |
| OR | ∨ | A ∨ B |
| NOT | ¬ | ¬A |
| IMPLIES | → | A → B |
| IF AND ONLY IF | ↔ | A ↔ B |

Example: P = “at least one square is empty”, Q = “no player has a row”, S = “the game goes on”. The long rule becomes

$$
P\wedge Q\;\leftrightarrow\;S
$$

Each letter works like a variable that can be true or false at different times.

> **SRK's tip:** ∧ looks like the letter A without its bar: **A**ND. ∨ is the other one: OR.

## 2. Truth tables

A **truth table** lists all possible combinations of the values and gives the result for each. It is the exact definition of an operator. With one proposition there are 2 rows, with two there are 4, with n there are 2^{n}.

| P | Q | P ∧ Q | P ∨ Q | P → Q | P ↔ Q |
|---|---|---|---|---|---|
| True | True | True | True | True | True |
| True | False | False | True | False | False |
| False | True | False | True | True | False |
| False | False | False | False | True | True |

| P | ¬P |
|---|---|
| True | False |
| False | True |

The same table with 1 and 0 in place of True and False has the same meaning.

Go through every row with the switches:

[[sim:ctlogic o=or]]

## 3. Venn diagrams

Draw a circle for P and a circle for Q. A point inside a circle means that the proposition is true there. Then

- P ∧ Q is the **overlap**,
- P ∨ Q is **everything inside** the two circles,
- ¬P is **everything outside** P,
- P → Q is everything **except** the part of P outside Q,
- P ↔ Q is the overlap **and** the region outside both.

## 4. The strange rows of IMPLIES

Why is P → Q true when P is false?

Take “if it rains (P), then the grass is wet (Q)”. P is called the **antecedent** and Q the **consequent**. Suppose it does not rain. The grass may be dry, or it may be wet because of a sprinkler. Neither case **contradicts** the rule. Since the rule is not broken, we count it as true. Only rain together with dry grass breaks it.

[[sim:ctlogic o=imp]]

## 5. Worked examples

### Example A: a table in three steps

Make the truth table of ¬(P ∧ Q).

| P | Q | P ∧ Q | ¬(P ∧ Q) |
|---|---|---|---|
| True | True | True | False |
| True | False | False | True |
| False | True | False | True |
| False | False | False | True |

This is the NAND gate of digital electronics.

### Example B: two statements with the same table

| P | Q | ¬P | ¬P ∨ Q | P → Q |
|---|---|---|---|---|
| True | True | False | True | True |
| True | False | False | False | False |
| False | True | True | True | True |
| False | False | True | True | True |

The last two columns agree in every row. So P → Q and ¬P ∨ Q mean the same. (This is why the circuit in the panel has a NOT switch for P in parallel with a switch for Q.)

### Example C: De Morgan’s laws

$$
\neg(P\vee Q)=\neg P\wedge\neg Q,\qquad \neg(P\wedge Q)=\neg P\vee\neg Q
$$

“It is not (hot or humid)” means “it is not hot **and** it is not humid”. The book does not name these laws, but they help with the mistakes of the ninth note. Check them with the solver.

### Example D: translate into symbols

P: the net force is zero. Q: the velocity is constant. Newton’s first law for a body of constant mass in an inertial frame: P ↔ Q.

## 6. Summary

> **Summary:** Symbols remove the double meanings of words. A truth table defines an operator by listing all cases: 2^{n} rows for n propositions. An implication with a false antecedent counts as true, because nothing contradicts it. Two statements are equivalent if their tables agree in every row.
