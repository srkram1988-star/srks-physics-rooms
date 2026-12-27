---
title: "Probability and Randomness"
date: 2026-12-27
order: 13
unit: 21
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 4.7 (first part). This note explains the ideas in my own words.

## 1. Quantum physics predicts chances

Put one electron through a double slit. Where will it land? Nobody can say. Send ten thousand electrons. Now everybody can say how the spots will be spread. **Quantum theory gives the chance of each result, not the result itself.**

Measure the distance of the electron from the nucleus in a hydrogen atom. One atom gives 0.05 nm, the next, prepared in exactly the same way, gives 0.11 nm. The theory gives the curve that these results follow, and it gives it with great accuracy.

[[sim:chance]]

## 2. Randomness is not disorder

| | One event | Many events |
|---|---|---|
| Toss of a coin | cannot be told | half are heads |
| Electron at a slit | cannot be told | fringes |
| Decay of a nucleus | cannot be told | half are left after one half-life |

If the chance of a result is P, then in N trials it happens about NP times. The number varies from one set of trials to the next by about √(NP(1 − P)). Compared with NP this gets **smaller** when N grows. So large numbers follow the law closely, although each event is free.

> **SRK's tip:** To test a law of chance, repeat the experiment on many particles prepared **in the same way**. One particle can never prove or disprove a probability.

## 3. A coin and an electron are different

The coin is random only because we do not know enough. If we knew the push, the height and the air, Newton’s laws would give the result.

**Mechanics comparison.** A coin tossed by a machine in the same way each time lands on the same side almost every time. Its randomness is lack of knowledge.

Is the electron the same? Perhaps it carries some hidden instructions that we have not found. Such ideas are called **hidden variable** theories. Einstein liked this kind of view. In 1964 John Bell showed that such theories, if they obey certain reasonable conditions, give results that differ from quantum theory in some experiments. The experiments have been done many times since then, and they agree with quantum theory. So as far as we know, the randomness of the electron is a **basic part of nature**.

## 4. The language of probability

- P always lies between 0 (never) and 1 (certain).
- The probabilities of all possible results add up to 1.
- For a quantity that can take any value, such as a position, we use a **probability density** P(x). The chance of finding the particle in a small interval dx is P(x)dx, and

$$
\int_{-\infty}^{\infty}P(x)\,dx=1
$$

## 5. Worked examples

### Example A: coins

100 coins are tossed. About 50 heads are expected, give or take √(100 × ½ × ½) = 5. For 10 000 coins, 5000 ± 50. The uncertain part falls from 10 % to **1 %**.

### Example B: spots on a screen

In a small strip of a screen the probability per electron is 0.002. After 70 000 electrons we expect **140** spots, give or take about 12. After 100 electrons we expect 0.2, so most likely none. This is why the fringes cannot be seen at first.

### Example C: the ground state of hydrogen

The probability of finding the electron nearer than one Bohr radius is 1 − 5e⁻² = **0.32**. In 1000 atoms, about 320 would show the electron inside a₀ and 680 outside.

## 6. Summary

> **Summary:** Quantum theory predicts the probability of each result, not a single result. Single events are random, but large numbers follow the probabilities closely, with a relative error of about 1/√N. For a coin the randomness comes from what we do not know. For an electron, experiments show that it is part of nature.
