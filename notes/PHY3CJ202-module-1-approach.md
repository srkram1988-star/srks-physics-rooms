---
title: "The Approach: Logic and Algorithms"
date: 2026-12-31
order: 1
unit: 1
---

Reference: Karl Beecher, *Computational Thinking: A beginner’s guide to problem-solving and programming* (BCS, 2017), Chapter 2, section “Approach”, p. 14. This note explains the ideas in my own words.

## 1. What is computational thinking?

**Computational thinking** (CT) is a way of solving a problem so that a computer can carry out the solution. It uses ideas from computer science, but it is not only for programmers. A physicist who plans an experiment, a doctor who follows a chart and a cook who follows a recipe all use parts of it.

In physics we need it whenever pen and paper are not enough: the motion of a planet pulled by many bodies, the fit of a curve to a hundred readings, or the decay of a million nuclei.

## 2. Two foundations

The whole subject stands on two legs.

| | Logic | Algorithms |
|---|---|---|
| Question | Is this statement true? Does this conclusion follow? | What do I do, and in what order? |
| Result | true or false | a finished task |
| Physics example | If the net force is zero, then the acceleration is zero. | Read u, a, t. Compute v = u + at. Print v. |

An algorithm **uses** logic. At many points it has to decide something (“is the ball still above the ground?”), and each decision is a logical statement.

## 3. Intuition is a good start, but not enough

We already use logic and algorithms every day, without any training. This is the good news.

The bad news is that both are **mathematical** ideas. They have exact rules and definitions, and our intuition does not always agree with them. In daily talk the word “or” has two meanings. In logic it has only one. A friend understands “add some sugar”. A computer does not.

So the approach of this module is:

1. Take the everyday idea.
2. Learn its exact definition and rules.
3. Practise, with special attention to the points where beginners make mistakes.

> **SRK's tip:** If your program gives a wrong answer, the computer has almost always done what you **wrote**. The mistake lies between what you wrote and what you **meant**.

**Physics comparison.** The same thing happened to you in mechanics. Everybody has a feeling for “force” and “work”. But a man who holds a heavy box at rest does no work in physics. You had to replace the feeling by a definition. Here we do the same with “and”, “or”, “if” and “step”.

## 4. Worked examples

### Example A: the two parts in one problem

A stone is thrown up with speed u. Print whether it reaches a roof of height H.

- **Logic:** the stone reaches the roof if and only if u²/2g ≥ H.
- **Algorithm:** input u and H; compute h = u²/(2 × 9.8); if h ≥ H, then print “yes”, else print “no”.

For u = 15 m/s and H = 10 m: h = 225/19.6 = 11.5 m. The statement 11.5 ≥ 10 is true, so the output is “yes”.

### Example B: a daily instruction made exact

“Heat the water for a while.” A computer cannot do this. Exact form: “Repeat: heat for 1 minute, read the temperature. Stop when the temperature is 80 °C or more.” Now there is a clear step, a clear condition and a clear end.

## 5. Summary

> **Summary:** Computational thinking solves problems in a form that a computer can carry out. Its foundations are logic (what is true, what follows) and algorithms (which steps, in which order). We know both by intuition, but intuition makes mistakes, so we learn the exact rules.
