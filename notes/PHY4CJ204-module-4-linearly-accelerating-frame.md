---
title: "A Linearly Accelerating Reference Frame"
order: 1
unit: 21
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 15.1. This note explains the ideas in my own words.

## 1. Inertial and accelerated frames

An **inertial frame** is a frame in which Newton's first and second laws hold. A frame at rest "with respect to the fixed stars" is one. Any frame that moves with *constant* velocity relative to it is one too.

A starting bus, a lift that speeds up and a turning car are **noninertial** frames. So is the rotating Earth, but only a little.

## 2. Derivation

Let O be an inertial frame. Let O′ be a frame that moves with the constant acceleration **r̈** relative to O. At one moment:

- **r_O** is the position of the particle from O,
- **r_O′** is its position from O′,
- **r** is the position of the origin O′ from O.

**Step 1.** Add the arrows, tip to tail:

$$
\mathbf r_O=\mathbf r+\mathbf r_{O'}\tag{15.1}
$$

**Step 2.** O is inertial, so Newton's second law holds there:

$$
m\ddot{\mathbf r}_O=\mathbf F\tag{15.2}
$$

**F** and m are the same in both frames.

**Step 3.** Differentiate Eq. 15.1 twice:

$$
\ddot{\mathbf r}_O=\ddot{\mathbf r}_{O'}+\ddot{\mathbf r}
$$

**Step 4.** Put it into Eq. 15.2 and solve for the acceleration in O′. For the observer in the accelerating frame

$$
\boxed{\ m\ddot{\mathbf r}_{O'}=\mathbf F-m\ddot{\mathbf r}\ }
$$

There seems to be an additional force **f** = −m**r̈**. It is called a **fictitious force**: it is only a term "mass times acceleration" that was brought to the other side of the equation.

[[sim:malift]]

## 3. Are Newton's laws valid in an accelerating frame? (Calicut April 2026)

No, not in the form **F** = m**a**. A ball lying on the smooth floor of a starting bus rolls backward although nobody pushes it. If you *add* the fictitious force −m**r̈**, the second law can be used again. But this force has no reaction partner, so the third law fails for it: no body exerts it.

> **SRK's tip:** The fictitious force always points *against* the acceleration of the frame. The bus starts forward, you are "thrown" backward.

## 4. The lift

A person of mass m stands on scales in a lift with the upward acceleration r̈. In the frame of the lift the person is at rest:

$$
N-mg-m\ddot r=0\quad\Rightarrow\quad N=m(g+\ddot r)
$$

- Speeding up upwards, or braking on the way down: heavier.
- Speeding up downwards, or braking on the way up: lighter.
- Free fall, r̈ = −g: N = 0, weightless.

Only the acceleration counts, not the velocity.

## 5. The pendulum in a car

In a car with the acceleration a, a bob hangs at rest at the angle θ. In the frame of the car the forces are T, mg and the fictitious ma toward the back:

$$
T\sin\theta=ma,\quad T\cos\theta=mg\quad\Rightarrow\quad\tan\theta=\frac ag,\qquad T=m\sqrt{g^2+a^2}
$$

It hangs as if gravity were g_eff = √(g² + a²) in a tilted direction. Its period is 2π√(l/g_eff).

[[sim:accframe]]

## Worked examples

### Example A: the model question paper

A 2 kg mass is in a rocket that accelerates at 9.8 m/s² far from all stars. The fictitious force is 2 × 9.8 = **19.6 N** toward the tail. It is just like standing on the Earth.

### Example B: on the scales

60 kg, lift speeding up upwards at 2 m/s². N = 60 × 11.8 = **708 N**. At rest it is 588 N.

### Example C: a helium balloon

In an accelerating car the balloon on a string leans **forward**, with tan θ = a/g. The effective gravity points down and back, and the balloon rises against it.

> **Summary:** In a frame with the acceleration **r̈** write m**a**′ = **F** − m**r̈**. The extra force is fictitious. Lift: N = m(g + r̈). Car: tan θ = a/g.
