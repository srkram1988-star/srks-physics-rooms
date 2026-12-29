---
title: "Tunnelling through a Barrier"
date: 2026-12-27
order: 9
unit: 2
---

Reference: Chattopadhyay and Banerjee, *Introduction to Nanoscience and Nanotechnology*, section 5.3.6(c) (Eqs. 5.70 – 5.72, Figs. 5.20 and 5.21). This note explains the ideas in my own words.

## 1. A step that ends

Let the potential step stop after a distance d:

$$
V=V_0\ \ (0<x<d),\qquad V=0\ \ \text{elsewhere}
$$

A particle with E < V₀ comes from the left. Inside the barrier its wave dies away, but it has not reached zero at x = d. From there on it is again an ordinary wave. The particle has got through a wall it did not have the energy to climb. This is **tunnelling**.

[[sim:qbarrier m=bar]]

**Mechanics comparison.** A ball rolled up a hill that is too high always rolls back. Tunnelling would mean that, once in a very long while, it is found on the far side, with the same energy as before and without having gone over the top.

## 2. The chance of getting through

With F the amplitude of the wave beyond the barrier, T = |F/A|². Matching ψ and dψ/dx at x = 0 and at x = d gives

$$
T=\left[1+\frac{V_0^2}{4E(V_0-E)}\sinh^2(k_3d)\right]^{-1},\qquad k_3=\frac{\sqrt{2m(V_0-E)}}{\hbar}
$$

For a thick barrier, k₃d ≫ 1, sinh(k₃d) is nearly ½e^{k₃d}, and

$$
T\approx\frac{16E(V_0-E)}{V_0^2}\,e^{-2k_3d}
$$

The exponential decides everything. T falls very quickly with

- the **width** d,
- the square root of the **missing energy** V₀ − E,
- the square root of the **mass** m (so electrons tunnel, and cricket balls do not).

> **SRK's tip:** For an electron, **k₃ = 5.12 √(V₀ − E) nm⁻¹** with the energy in eV. For V₀ − E = 4 eV, 2k₃ = 20.5 nm⁻¹: add 0.1 nm to the barrier and T falls to about one eighth.

## 3. The scanning tunnelling microscope (STM)

This is the best-known use of tunnelling. The STM feels the surface of a material with a needle and shows its atoms one by one. Gerd Binnig and Heinrich Rohrer built it in 1981 and shared the Nobel Prize in 1986.

### The idea

Bring a very sharp metal tip to within about half a nanometre of a conducting surface, without touching it. The empty gap is a potential barrier. Apply a small voltage between tip and sample, and electrons tunnel across. The weak current is

$$
I\propto V\,e^{-2k_3d},\qquad k_3=\frac{\sqrt{2m\phi}}{\hbar}
$$

Here d is the gap and φ is the work function, which plays the part of V₀ − E. The current depends so strongly on d that almost all of it flows through the **last atom of the tip**. So the STM sees details as small as an atom.

### The parts (Fig. 5.21a)

| Part | What it does |
|---|---|
| Tip | A metal needle that ends, ideally, in a single atom |
| Piezoelectric tube | Bends and stretches by tiny amounts when voltages are put on its electrodes. It moves the tip along x, y and z in steps much smaller than an atom |
| Tunnelling voltage | Pushes electrons across the gap. A few millivolts to a few volts |
| Current amplifier | Makes the current, less than about a nanoampere, large enough to measure |
| Distance control and scanning unit | Moves the tip line by line and corrects its height |
| Computer and display | Joins the lines into a picture |

### Watch it work

[[sim:stmlab]]

Try these:

1. **Drag** the microscope to turn it, and **tap a part** to see what it does.
2. Press **Scan** and watch the small window. The tip rises over each atom and sinks between atoms, while the current stays the same. Press **Atoms large** to see this closely.
3. Watch the tube. When one side turns red and the opposite side blue, they have opposite voltages, and the tube bends.
4. Choose **Constant height**. Now the tip stays level and the current goes up and down.
5. Choose the **graphite step** with constant height. The current becomes too large for the amplifier on the upper terrace and the atoms there are lost. Constant current handles the step well.
6. Choose the **blunt tip**. Many atoms share the current and the picture is washed out.
7. Raise the gap to 0.8 nm. The current falls below the noise and the picture disappears.

### Two ways to scan

| | Constant current | Constant height |
|---|---|---|
| Tip | moves up and down to keep I fixed | stays level |
| Picture shows | the height of the tip | the current |
| Good for | rough surfaces and steps | small flat areas, scanned fast |
| Weak point | slower, the height must be corrected all the time | the tip may hit a high step |

### Reading the picture (Fig. 5.21b)

The result for graphite is a regular pattern of bright hills, like the one in the book. Two points to remember:

- The STM does not photograph atoms. It follows the **cloud of electrons** near the surface that can tunnel.
- On ordinary graphite the hills are **0.246 nm** apart, although neighbouring carbon atoms are only 0.142 nm apart. Usually only **every second atom** shows up. The hidden ones have an atom directly below them in the next layer, and this leaves fewer electrons free to tunnel there.

### What it can and cannot do

- It is **not** an optical microscope. There is no lens and no light, so the wavelength of light sets no limit.
- It works on **conductors and semiconductors** only, because a current must flow.
- The **sign of the voltage** decides which way the electrons tunnel. With the sample positive they go from the tip to the sample.
- Hold the tip still and change the voltage, and the way I changes tells about the energy levels of the surface. This is **tunnelling spectroscopy**.

> **SRK's tip:** Remember the STM in one line: **0.1 nm closer, almost 10 times more current.**

## 4. Why nano devices care

When an insulating layer in a transistor is only a few atoms thick, electrons tunnel through it. The book calls this the "quantum leak". It sets one limit to making devices smaller, and it is also put to use in tunnel diodes and in the STM.

## 5. Worked examples

### Example A: how much does thickness matter?

An electron of 2 eV meets a barrier 5 eV high. V₀ − E = 3 eV, so k₃ = 5.12√3 = 8.87 nm⁻¹.

- d = 0.3 nm: k₃d = 2.66 and T = **0.019** (about 1 electron in 54)
- d = 0.6 nm: k₃d = 5.32 and T = **9.1 × 10⁻⁵** (about 1 in 11 000)

The barrier is twice as thick and T is 200 times smaller.

### Example B: how sensitive is an STM?

The work function is 4.5 eV, so k₃ = 5.12√4.5 = 10.9 nm⁻¹. If the gap grows by 0.1 nm the current falls by e^{2 × 10.9 × 0.1} = e^{2.17} = **8.8 times**. A change of 0.01 nm still changes it by 24 %, which is easy to measure.

### Example C: the tunnelling current

For a gap one atom wide a simple estimate is I ≈ (2e²/h) V e^(−2k₃d), with 2e²/h = 7.75 × 10⁻⁵ A/V. Take φ = 4.5 eV, V = 0.10 V and d = 0.45 nm.

- 2k₃d = 21.7 × 0.45 = 9.78 and e^(−9.78) = 5.6 × 10⁻⁵
- I = 7.75 × 10⁻⁵ × 0.10 × 5.6 × 10⁻⁵ = **4.4 × 10⁻¹⁰ A**, or 0.44 nA

This is about 2.7 × 10⁹ electrons per second. The model above starts with these values.

### Example D: from current to height

The tip moves level over graphite and the current becomes 3 times larger above an atom than between atoms. How high is the hill?

$$
\Delta d=\frac{\ln 3}{2k_3}=\frac{1.10}{21.7\ \text{nm}^{-1}}=0.051\ \text{nm}
$$

The STM measures a height of **0.05 nm**, a small part of the size of an atom.

### Example E: a step on graphite

One layer of graphite is 0.335 nm high. If the tip stays level and meets such a step, the current grows by e^(21.7 × 0.335) = e^(7.28), about **1500 times**. That is why steps are scanned at constant current.

## 6. Summary

> **Summary:** A particle with E < V₀ can pass through a barrier of finite width. For a thick barrier T ≈ [16E(V₀ − E)/V₀²]e^(−2k₃d), with k₃ = √(2m(V₀ − E))/ħ. The strong dependence on d lets the STM see single atoms: a sharp tip scans the surface line by line, at constant current or at constant height, and I ∝ Ve^(−2k₃d) gives the height of every point.
