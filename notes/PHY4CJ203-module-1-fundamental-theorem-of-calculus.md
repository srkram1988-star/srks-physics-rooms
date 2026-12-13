---
title: "The Fundamental Theorem of Calculus"
date: 2026-12-13
order: 16
unit: 3
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.3.2 (Eq. 1.54). This note explains the ideas in my own words.

## 1. The theorem

For a function f(x) of one variable,

$$
\int_a^b\frac{df}{dx}\,dx=f(b)-f(a)
$$

Written another way: if F(x) = df/dx, then ∫ₐᵇ F(x) dx = f(b) − f(a). To integrate F, think of a function f whose derivative is F, and subtract its values at the two ends.

## 2. Geometrical interpretation: adding up the small steps

From the note on ordinary derivatives, df = (df/dx) dx is the small change in f when x moves from x to x + dx. Now chop the whole interval from a to b into many tiny pieces dx, and add up the small changes df from every piece. The result must be the **total change** f(b) − f(a).

So there are two ways to find the total change in a function:

- go step by step and **add up all the small changes** (the left side), or
- simply **subtract the value at the start from the value at the end** (the right side).

Both give the same answer.

> **SRK's tip:** Notice the pattern: *the integral of a derivative over a region equals the value of the function on the boundary of that region.* For a line segment, the "boundary" is just its two end points a and b. The three vector theorems in the next notes (for gradients, divergences and curls) all follow this same pattern.

## 3. Physical example: distance from velocity

The velocity of a car is v = dx/dt. In a short time dt, the car moves dx = v dt. Adding up all these small moves from time a to time b gives the total displacement:

$$
\int_a^b v\,dt=x(b)-x(a)
$$

This is exactly how a car's trip meter works: it keeps adding small bits of distance, and the total equals the difference between where you ended and where you started. Geometrically, the displacement is the **area under the velocity–time graph**.

Try it below. The top graph shows v(t), cut into bars. The area of each bar is a small displacement v dt, and the bottom graph stacks these steps on top of each other. Increase the number of steps: the staircase hugs the curve x(t), and the sum of the steps becomes x(b) − x(a) exactly.

[[sim:ftc]]

The same idea appears everywhere in mechanics:

- **Velocity from acceleration:** ∫ a dt = v(b) − v(a).
- **Impulse and momentum:** ∫ F dt = p(b) − p(a), since F = dp/dt.
- **Work and potential energy (one dimension):** if F = −dU/dx, then ∫ₐᵇ F dx = −[U(b) − U(a)].

## 4. Worked examples

### Example A: a car speeding up

A car moves with v = 0.6 t m/s. Here x = 0.3 t² is a function whose derivative is v. From t = 1 s to t = 6 s:

$$
\int_1^6 0.6\,t\,dt=0.3\,(6^2)-0.3\,(1^2)=10.8-0.3=10.5\ \text{m}
$$

### Example B: a mass on a spring

A mass oscillates with v = 2 cos t. Since d(2 sin t)/dt = 2 cos t, the displacement from t = 0 to t = π/2 is 2 sin(π/2) − 2 sin 0 = 2 m. From t = 0 to t = π it is 2 sin π − 0 = 0: the mass has gone out and come back, even though it travelled 4 m in total.

### Example C: impulse of a varying force

A bat hits a ball with a force F = 6000 t (1 − 500 t) N for 0 ≤ t ≤ 2 ms. The impulse is ∫ F dt = 6000 [t²/2 − 500 t³/3] from 0 to 0.002 = 6000 (2 × 10⁻⁶ − 1.33 × 10⁻⁶) = 0.004 N s, which equals the change in the ball's momentum.

> **Summary:** ∫ₐᵇ (df/dx) dx = f(b) − f(a). Adding up all the small changes gives the total change. For motion, ∫ v dt is the displacement. The integral of a derivative over a region is fixed by the values on its boundary.
