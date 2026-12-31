---
title: "Logical Thinking: Deductive and Inductive Arguments"
date: 2026-12-31
order: 2
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Logical thinking”, pp. 15–17. This note explains the ideas in my own words.

## 1. Logic, premise, conclusion

**Logic** is a system for telling correct arguments from incorrect ones. Here an **argument** is not a quarrel. It is a chain of reasoning that ends in a conclusion.

- A **premise** is a statement that we know or assume. It must be either true or false. We say that it has a **truth value**.
- The **conclusion** is the statement that we draw from the premises.

The classic example:

1. Socrates is a man.
2. All men are mortal.
3. Therefore, Socrates is mortal.

Lines 1 and 2 are premises, line 3 is the conclusion. A question (“What time is it?”) or a command (“Switch on the lamp!”) is neither true nor false, so it cannot be a premise.

## 2. Deductive arguments

In a **deductive** argument the conclusion **must** follow from the premises. If the premises are true and the form is right, the conclusion is certain. This is the strongest kind of reasoning.

A deductive argument can fail in two ways.

### A premise is false

1. Missie is a dog.
2. All dogs are brown.
3. Therefore, Missie is brown.

The form is the same as in the Socrates example, but premise 2 is false. Computer people call this **garbage in, garbage out**.

### The conclusion does not follow

1. All tennis balls are round.
2. The Earth is round.
3. Therefore, the Earth is a tennis ball.

Both premises are true, but the form is wrong. Many other things are round too.

To see the form, put letters in place of the things:

| | Good form | Bad form |
|---|---|---|
| Premise 1 | A is a B | All As are B |
| Premise 2 | All Bs are C | C is a B |
| Conclusion | A is C | C is an A |

[[sim:ctsets]]

> **SRK's tip:** To show that a form is bad, one **counterexample** is enough: true premises with a false conclusion.

## 3. Inductive arguments

Real life seldom gives us perfect premises. In an **inductive** argument the premises support the conclusion, but they do not force it. The conclusion is only **probable**.

1. A bag holds 99 red balls and 1 black ball.
2. 100 people each drew one ball.
3. Sarah is one of them.
4. Therefore, Sarah **probably** drew a red ball.

This is good reasoning, as long as we keep the word “probably”.

[[sim:ctjar]]

| | Deductive | Inductive |
|---|---|---|
| Conclusion | certain | probable |
| Needs | true premises and a valid form | good evidence |
| In physics | from Newton’s laws to the path of a ball | from many readings to a law |
| Weak point | hard to find perfect premises | one new fact can overturn it |

## 4. Why this matters for a computer

A computer automates **your** reasoning. So you have three duties:

1. The reasoning must be valid.
2. The input must be reliable.
3. You must know how to read the answer: is it certainly true (deductive) or probably true (inductive)?

**Physics comparison.** “This nucleus will decay within the next half-life” is right with probability ½ only. “Out of 10⁶ nuclei about half will decay in one half-life” is a very strong inductive statement. The Monte Carlo programs of Module 4 give answers of this second kind.

## 5. Worked examples

### Example A: test the argument

“All metals conduct electricity. Graphite conducts electricity. So graphite is a metal.”

Form: all As are B; C is a B; so C is an A. This is the bad form of the tennis ball. **Invalid**, although both premises are true.

### Example B: deductive or inductive?

- “The net force on this body is zero, so its velocity is constant.” **Deductive** (from Newton’s first law).
- “The spring stretched by 2 cm for each of the last ten weights of 100 g, so it will do so for the next one.” **Inductive.** If the weight passes the elastic limit, the conclusion is false.

### Example C: how probable?

A bag has 95 red and 5 black balls. The chance that a ball is red is 95/100 = 0.95. If 3 people draw in turn and put the ball back, the chance that all three get red is 0.95³ = **0.857**. Each single conclusion is strong, but a chain of them is weaker.

## 6. Summary

> **Summary:** An argument leads from premises to a conclusion. Premises have a truth value. A deductive argument with true premises and a valid form gives a certain conclusion. It fails if a premise is false or if the conclusion does not follow. An inductive argument gives a probable conclusion.
