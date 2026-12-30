---
title: "Resonance in Electrical Circuits"
date: 2026-12-30
order: 18
unit: 14
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 11.4.5, on electrical circuits. This note explains the ideas in my own words.

## 1. Derivation: the same equation again

Join a resistance R, a coil L and a capacitor C in series. Let q be the charge on the capacitor and I = dq/dt the current.

The voltages are:

- across the coil: L dI/dt = L d²q/dt²,
- across the resistor: IR = R dq/dt,
- across the capacitor: q/C.

Without a generator their sum round the circuit is zero:

$$
L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac qC=0
$$

This is Eq. 11.6, the damped oscillator, letter by letter. A generator V(t) in the circuit adds the driving force:

$$
L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac qC=V(t)
$$

This is Eq. 11.17.

| mechanics | circuit |
|---|---|
| position x | charge q |
| velocity v | current I |
| mass m | inductance L |
| damping constant b | resistance R |
| spring constant k | 1/C |
| force F₀ | voltage V₀ |
| kinetic energy ½mv² | ½LI² |
| potential energy ½kx² | q²/2C |

**With the Lagrangian** (written 𝓛 here, because L is the coil): 𝓛 = ½L(dq/dt)² − q²/2C. Lagrange's equation, with −R dq/dt + V(t) on the right side, gives the same result.

So nothing new has to be solved. We change the letters in ω₀ = √(k/m), γ = b/2m, Q = mω₀/b and Δω = b/m:

$$
\omega_0=\frac1{\sqrt{LC}},\qquad\gamma=\frac R{2L}
$$

$$
Q=\frac{\omega_0L}R=\frac1R\sqrt{\frac LC},\qquad\Delta\omega=\frac RL
$$

[[sim:hmlcr]]

## 2. Free oscillations

Charge the capacitor and let it discharge through the coil. The energy goes from the capacitor to the coil and back, as it goes from the spring to the mass. The circuit is underdamped for R < 2√(L/C), critical for R = 2√(L/C), and overdamped above it.

## 3. Derivation: the driven circuit

Let V(t) = V₀ sin ωt. Change the letters in Eq. 11.27. The amplitude of the charge is

$$
q_0=\frac{V_0}{\sqrt{L^2(\omega_0^2-\omega^2)^2+\omega^2R^2}}
$$

The current is I = dq/dt, so its amplitude is I₀ = ωq₀. Take ω under the root and use Lω₀² = 1/C:

$$
\frac{L(\omega_0^2-\omega^2)}\omega=\frac1{\omega C}-\omega L
$$

$$
I_0=\frac{V_0}{\sqrt{R^2+\left(\omega L-\dfrac1{\omega C}\right)^2}}
$$

It is largest when the bracket is zero, ωL = 1/ωC, exactly at **ω = ω₀ = 1/√(LC)**. Then the voltages of the coil and the capacitor are equal and opposite at every moment. They cancel. Only R is left, I₀ = V₀/R, and the current is in step with the voltage. If there were no resistance, the current would become infinite at ω₀.

**Physical significance.** At resonance the voltage of the capacitor alone is Q times that of the generator. With Q = 50, a station that gives 1 mV in the antenna gives 50 mV on the capacitor, with no amplifier.

> **SRK's tip:** The **charge** behaves like x, so it peaks at ω′, a little below ω₀. The **current** behaves like v, so it peaks exactly at ω₀. The book says “nearly equal to ω′”, which is the same for a small R. If the exam asks for the resonance frequency of a series circuit, the answer is 1/√(LC).

## 4. Tuning a radio

All stations reach the antenna at the same time. The circuit answers strongly only near its own ω₀. By turning a capacitor we move ω₀ to the station we want. Q must be high enough to keep the neighbours out. But it must not be too high, because speech and music need a band of some kilohertz.

## 5. Worked examples

### Example A (after Exercise 11.26)

R = 10 Ω, C = 6 μF, L = 0.2 H. LC = 1.2 × 10⁻⁶ s², so ω₀ = **913 rad/s**, f₀ = 145 Hz. Q = 913 × 0.2/10 = **18**.

### Example B

R = 20 Ω, L = 100 mH, C = 10 μF, V₀ = 5 V. ω₀ = 1000 rad/s, f₀ = 159 Hz. At resonance I₀ = 5/20 = **0.25 A**. The coil has the voltage I₀ω₀L = 0.25 × 100 = **25 V**, five times that of the generator, since Q = 5. At 100 Hz, ωL = 62.8 Ω and 1/ωC = 159 Ω, so Z = 98 Ω and I₀ is only 51 mA.

### Example C: a station

With L = 0.20 mH, which C receives 810 kHz? ω = 5.09 × 10⁶ rad/s, and C = 1/(ω²L) = **193 pF**.

## 6. Summary

> **Summary:** A series RLC circuit obeys the equation of the forced, damped oscillator with L for m, R for b and 1/C for k. ω₀ = 1/√(LC), Q = ω₀L/R, Δω = R/L. The current is largest exactly at ω₀, where it is V₀/R. Tuning a radio is moving ω₀ to the wanted station.
