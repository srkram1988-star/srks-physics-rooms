---
title: "Length, Time and Velocity from the Lorentz Transformation"
date: 2027-01-01
order: 9
unit: 4
---

Reference: Kenneth S. Krane, *Modern Physics*, 3rd edition, section 2.5 (length contraction, velocity transformation). This note explains the ideas in my own words.

All the results of Unit 3 are contained in the Lorentz transformation. In this note we take them out again, and we also find how velocities **across** the motion change.

## 1. Length contraction

A rod lies at rest in the frame of O′ with its ends at x₁′ and x₂′. Its proper length is L₀ = x₂′ − x₁′. Observer O, for whom it moves, marks both ends **at the same time** t. So

$$
x_1'=\gamma(x_1-ut),\qquad x_2'=\gamma(x_2-ut)
$$

Subtract. The terms with t cancel:

$$
L_0=\gamma\,(x_2-x_1)=\gamma L\quad\Rightarrow\quad L=L_0\sqrt{1-u^2/c^2}
$$

## 2. Time dilation

A clock stands at a fixed place x₀′ in the frame of O′ and ticks at t₁′ and t₂′. Use the inverse transformation:

$$
t_1=\gamma\left(t_1'+\frac{ux_0'}{c^2}\right),\qquad t_2=\gamma\left(t_2'+\frac{ux_0'}{c^2}\right)
$$

$$
\Delta t=t_2-t_1=\gamma\,\Delta t_0=\frac{\Delta t_0}{\sqrt{1-u^2/c^2}}
$$

> **SRK's tip:** For a **length** put Δt = 0 for the observer who measures. For a **proper time** put Δx′ = 0 for the clock. Choose the form of the transformation, direct or inverse, in which this zero appears.

## 3. The velocity transformation

O measures the velocity (v_x, v_y, v_z) of a particle. What does O′ measure?

### Along the motion

Take differentials of the Lorentz transformation:

$$
dx'=\gamma\,(dx-u\,dt),\qquad dy'=dy,\qquad dt'=\gamma\left(dt-\frac{u}{c^2}\,dx\right)
$$

Divide, and then divide top and bottom by dt:

$$
\boxed{v_x'=\frac{dx'}{dt'}=\frac{dx-u\,dt}{dt-(u/c^2)\,dx}=\frac{v_x-u}{1-v_xu/c^2}}
$$

### Across the motion

$$
\boxed{v_y'=\frac{dy'}{dt'}=\frac{dy}{\gamma\,[dt-(u/c^2)\,dx]}=\frac{v_y\sqrt{1-u^2/c^2}}{1-v_xu/c^2}},\qquad v_z'=\frac{v_z\sqrt{1-u^2/c^2}}{1-v_xu/c^2}
$$

The distance y does not change, but v_y does, because the two observers do not agree about **time**.

[[sim:mrvel]]

### The inverse

Change the sign of u and exchange the primes: v_x = (v_x′ + u)/(1 + v_x′u/c²). This is the addition rule of Unit 3.

## 4. The speed of light again

Let O send a beam along y: v_x = 0, v_y = c. For O′

$$
v_x'=-u,\qquad v_y'=c\sqrt{1-u^2/c^2},\qquad v'=\sqrt{u^2+c^2-u^2}=c
$$

The direction changes, the speed does not. This tilt of the direction is the **aberration** of starlight.

## 5. Worked examples

### Example A: two rockets at right angles

Rocket 1 leaves a space station at 0.60c along x. Rocket 2 leaves at 0.80c along y. What is the velocity of rocket 2 for rocket 1?

Here v_x = 0, v_y = 0.80c and u = 0.60c:

$$
v_x'=\frac{0-0.60c}{1-0}=-0.60c,\qquad v_y'=0.80c\sqrt{1-0.36}=0.64c
$$

$$
v'=\sqrt{(0.60c)^2+(0.64c)^2}=0.88c
$$

The Galilean rule would give v_y′ = 0.80c and a speed of 1.00c.

### Example B: pions from a moving kaon

A K meson at rest decays into two π mesons that fly off along ±x at 0.828c. If the K meson moves at 0.486c, the pions have the velocities

$$
\frac{0.828c+0.486c}{1+0.402}=0.937c,\qquad \frac{-0.828c+0.486c}{1-0.402}=-0.572c
$$

### Example C: a tilted rod

A rod makes an angle of 31° with x′ in its rest frame and 46° for an observer who sees it move along x. Only the x part shrinks, so tan 46° = tan 31°/√(1 − u²/c²). This gives √(1 − u²/c²) = 0.580 and u = **0.814c**.

## 6. Summary

> **Summary:** With Δt = 0 the Lorentz transformation gives length contraction, with Δx′ = 0 time dilation. Velocities change by v_x′ = (v_x − u)/(1 − v_xu/c²) and v_y′ = v_y√(1 − u²/c²)/(1 − v_xu/c²). Light has the speed c for all observers.
