---
title: "Simultaneity and Clock Synchronization"
date: 2027-01-01
order: 10
unit: 4
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.5 (simultaneity and clock synchronization). This note explains the ideas in my own words.

## 1. How to start two clocks together

Two clocks stand a distance L apart at rest for O. To start them at the same time O puts a lamp **midway** between them. The flash needs the time L/2c to reach each clock, and each clock starts when the light arrives. For O the clocks are **synchronized**.

[[sim:mrsim]]

## 2. What the moving observer finds

O′ moves at u along the line from clock 1 to clock 2. Put clock 1 at x₁ = 0 and clock 2 at x₂ = L. Both start at t₁ = t₂ = L/2c for O. By the Lorentz transformation

$$
t_1'=\frac{t_1-(u/c^2)x_1}{\sqrt{1-u^2/c^2}}=\frac{L/2c}{\sqrt{1-u^2/c^2}}
$$

$$
t_2'=\frac{t_2-(u/c^2)x_2}{\sqrt{1-u^2/c^2}}=\frac{L/2c-(u/c^2)L}{\sqrt{1-u^2/c^2}}
$$

The difference is

$$
\boxed{\Delta t'=t_1'-t_2'=\frac{uL/c^2}{\sqrt{1-u^2/c^2}}}
$$

For O′ **clock 2 starts first**. Two events that are simultaneous for O at different places are not simultaneous for O′.

### Why, in plain words

For O′ the two clocks and the lamp all move backwards. Clock 2 runs to meet the light. Clock 1 runs away from it. The light has the speed c in both directions for O′ too, so it reaches clock 2 first. Nobody makes a mistake, and it has nothing to do with the time light needs to reach the eyes of the observers.

## 3. Physical significance

- “At the same time” has no meaning until you say **for whom**.
- Events at the **same place** and the same time are simultaneous for everybody. Only events at **different places** are affected.
- The row of clocks of a moving observer is out of step for us. The clock in front is **behind** in time by uL₀/c², where L₀ is the distance between the clocks in their own frame.
- With this idea length contraction stops being a mystery. To measure a moving rod you mark both ends “at the same time”, and the two observers do not agree about that.

> **SRK's tip:** “**Leading clocks lag.**” In a moving row of synchronized clocks, the one in front shows the earlier time.

### Cause and effect are safe

If event 1 causes event 2, a signal not faster than light joins them, so Δx ≤ cΔt. Then

$$
\Delta t'=\gamma\left(\Delta t-\frac{u\,\Delta x}{c^2}\right)\ge\gamma\,\Delta t\left(1-\frac{u}{c}\right)>0
$$

The order is the same for every observer. Only events that cannot influence each other can change their order.

## 4. Worked examples

### Example A: the rocket and the platform

In the last unit both ends of a rocket lined up with the ends of a 65 m platform at one instant for O. The crew passes at 0.80c. For them the two events are separated by

$$
\Delta t'=\frac{uL/c^2}{\sqrt{1-u^2/c^2}}=\frac{0.80\,(65\ \text{m})/c}{0.60}=0.29\ \mu\text{s}
$$

This is the same number that we found from length contraction.

### Example B: two lamps

Two lamps 300 m apart flash together for O. For O′ at 0.60c the flashes are separated by 1.25 × 0.60 × 300 m/c = **0.75 μs**.

### Example C: a question from GATE

Two events happen at the same time, one on the Earth and one on the Sun, which is 8.3 light-minutes away. For a ship that flies from the Earth to the Sun at 0.5c they are separated by γuL/c² = 1.155 × 0.5 × 8.3 min = **4.79 min**.

## 5. Summary

> **Summary:** Clocks that are synchronized for O are out of step for O′ by Δt′ = (uL/c²)/√(1 − u²/c²). Simultaneity is relative for events at different places. The order of cause and effect is never changed.
