---
title: "Classical Relativity"
date: 2027-01-01
order: 1
unit: 1
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.1. This note explains the ideas in my own words.

## 1. What a theory of relativity does

Two observers who move relative to each other look at the same event. They do not write down the same numbers. A **theory of relativity** gives the rules that turn the numbers of one observer into the numbers of the other.

An **event** is something that happens at one place and one time. Observer O gives it the coordinates x, y, z, t. Observer O′ gives the same event the coordinates x′, y′, z′, t′.

### Inertial frames

An **inertial frame** is a frame of reference in which a body with no net force on it stays at rest or moves with constant velocity. Any frame that moves with constant velocity relative to an inertial frame is also inertial. Special relativity, and this whole module, compares only inertial frames.

## 2. The Galilean transformation

Let O′ move with constant velocity u along the x axis of O. Let the two origins coincide when both clocks read zero. Classical physics takes one thing for granted: **time is the same for everybody**, t′ = t.

After a time t the origin of O′ has moved a distance ut. So an event at x, as measured by O, is at the distance x − ut from the origin of O′:

$$
x'=x-ut,\qquad y'=y,\qquad z'=z,\qquad t'=t
$$

### Velocities

Differentiate with respect to t, and remember that u is constant and t′ = t:

$$
v_x'=\frac{dx'}{dt'}=\frac{d}{dt}(x-ut)=v_x-u,\qquad v_y'=v_y,\qquad v_z'=v_z
$$

This is the rule of everyday life: velocities simply add and subtract.

### Accelerations

Differentiate once more. Since du/dt = 0,

$$
a_x'=a_x,\qquad a_y'=a_y,\qquad a_z'=a_z
$$

Both observers measure the same acceleration. The mass is also the same for both, so the force is the same, and **F = ma holds for both**. Newton’s laws are the same in every inertial frame. No mechanical experiment inside a closed, smoothly moving carriage can tell you that it moves.

> **SRK's tip:** Always write the sentence “velocity **of** what, **measured by** whom” before you use a velocity formula. Most mistakes come from mixing v and v′.

## 3. Swimming in a river

This example looks simple, but it is the whole idea behind the Michelson–Morley experiment. A swimmer moves at speed c through still water. The river flows at speed u. The swimmer goes a distance L and comes back, once along the river and once across it.

[[sim:mrswim]]

### Along the river

Upstream the speed over the ground is c − u. Downstream it is c + u. The total time is

$$
t_{\parallel}=\frac{L}{c-u}+\frac{L}{c+u}=\frac{2Lc}{c^2-u^2}=\frac{2L}{c}\,\frac{1}{1-u^2/c^2}
$$

### Across the river

To land straight opposite, the swimmer must aim partly upstream, so that the sideways part of the velocity cancels the current. By Pythagoras the speed straight across is √(c² − u²), the same in both directions:

$$
t_{\perp}=\frac{2L}{\sqrt{c^2-u^2}}=\frac{2L}{c}\,\frac{1}{\sqrt{1-u^2/c^2}}
$$

### Comparing

The ratio is

$$
\frac{t_{\parallel}}{t_{\perp}}=\frac{1}{\sqrt{1-u^2/c^2}}>1
$$

The trip along the river always takes longer. If you measure the two times, you can find the speed u of the current without looking at the bank.

## 4. Physical significance

- The laws of **mechanics** are the same for all inertial observers in the Galilean theory.
- The laws of **electromagnetism** are not. Maxwell’s equations give one fixed speed for light, c = 1/√(μ₀ε₀). If velocities add in the Galilean way, this can be true in one special frame only.
- So by 1900 there were two choices. Either there is a special frame for light, or the Galilean rule is wrong. The next note shows what experiment says.

## 5. Worked examples

### Example A: two cars

Car A moves at 60 km/h and car B at 40 km/h in the same direction, both measured by O at the roadside. The speed of A for the driver of B is v′ = v − u = 60 − 40 = **20 km/h**.

### Example B: an aeroplane in a cross wind

A plane flies due east at 320 km/h relative to the air. The wind blows due north at 65 km/h. For an observer on the ground v_x = 320 km/h and v_y = 65 km/h, so

$$
v=\sqrt{320^2+65^2}=327\ \text{km/h},\qquad \phi=\tan^{-1}\frac{65}{320}=11.5^\circ
$$

The plane moves at 327 km/h in a direction 11.5° north of east.

### Example C: a moving sidewalk

A sidewalk 95 m long moves at 0.53 m/s. A passenger who walks at 1.24 m/s relative to it has v = v′ + u = 1.77 m/s relative to the building, and needs 95/1.77 = **53.7 s**. Walking back at twice the normal speed, v = −2.48 + 0.53 = −1.95 m/s, and the time is **48.7 s**.

### Example D: the two swimmers in numbers

L = 50 m, c = 1.5 m/s and u = 0.6 m/s. Then u/c = 0.4.

- Along: 2(50)/1.5 ÷ (1 − 0.16) = 66.7/0.84 = **79.4 s**
- Across: 66.7/√0.84 = **72.7 s**

## 6. Summary

> **Summary:** The Galilean transformation is x′ = x − ut, t′ = t. It gives v′ = v − u and a′ = a, so Newton’s laws are the same in all inertial frames. A round trip along a current takes 1/√(1 − u²/c²) times as long as the same trip across it. The rule cannot hold for light, because it would give light a different speed for every observer.
