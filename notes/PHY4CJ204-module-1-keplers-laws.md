---
title: "Kepler’s Laws"
order: 1
unit: 1
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, sections 10.1 and 10.2. This note explains the ideas in my own words.

## 1. Before Newton: Tycho and Kepler

Tycho Brahe measured the positions of the planets for many years with the naked eye. Johannes Kepler inherited these data. He first believed in a beautiful idea of his own: the orbits are circles on spheres, nested with the five perfect solids. The data did not agree with it, so he gave it up. Hamill draws the lesson: however beautiful a theory is, it must be discarded if it does not agree with the measurements.

## 2. The three laws

1. **Law of orbits.** The orbit of a planet is an ellipse with the Sun at one focus.
2. **Law of areas.** The radius vector from the Sun to the planet sweeps out equal areas in equal times.
3. **Law of periods.** The square of the period is proportional to the cube of the semimajor axis of the ellipse:

$$
\tau^2\propto a^3
$$

They are **empirical laws**: read from data, with no reason given. About 70 years later Newton showed that all three follow from his laws of motion and the law of gravitation. This module does the same.

[[sim:orbit]]

## 3. What each law tells us about the force

| Law | Where it comes from |
| --- | --- |
| Second (areas) | The force points to the Sun: it is central. True for *every* central force. |
| First (ellipse, Sun at a focus) | The force falls as 1/r². |
| Third (τ² ∝ a³) | Again the 1/r² force, with a strength proportional to the mass of the planet. |

**Physical significance.** The planet is fast when it is near the Sun and slow when it is far away. The Earth is nearest to the Sun in early January, and moves fastest then.

> **SRK's tip:** The third law needs the *semimajor axis a*, not the distance at one moment. For a circle a is the radius.

## 4. The third law in handy units

Measure a in astronomical units (1 AU = distance from the Sun to the Earth) and τ in years. For the Earth both are 1, so the constant is 1:

$$
\tau^2=a^3\qquad(\tau\text{ in years},\ a\text{ in AU, bodies that go round the Sun})
$$

| Planet | a (AU) | a³ | τ (years) | τ² |
| --- | --- | --- | --- | --- |
| Mercury | 0.387 | 0.058 | 0.241 | 0.058 |
| Mars | 1.524 | 3.54 | 1.88 | 3.53 |
| Jupiter | 5.203 | 140.9 | 11.86 | 140.7 |
| Saturn | 9.537 | 867 | 29.45 | 867 |

## Worked examples

### Example A: the model question paper

The period of a planet is 1.88 years. a = τ^(2/3) = 1.88^(2/3) = **1.52 AU**. It is Mars.

### Example B: Exercise 10.15

An asteroid has a period of 4 years. a = 4^(2/3) = **2.52 AU**, between Mars and Jupiter.

> **Summary:** (1) Ellipse, Sun at one focus. (2) Equal areas in equal times. (3) τ² ∝ a³. The laws were found from Tycho's data. Newton explained them with one force, GMm/r².
