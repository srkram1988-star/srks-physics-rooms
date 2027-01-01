---
title: "Sonochemical Synthesis"
order: 11
unit: 14
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 4.10 (Fig. 4.33). This note explains the ideas in my own words.

## 1. Chemistry with sound

Send strong **ultrasound** (20 kHz to 2 MHz) through a liquid. Chemical reactions start which normally need a furnace, while the vessel stays nearly at room temperature. This is **sonochemistry**.

The sound wave itself cannot do it. Its wavelength is some centimetres, much larger than a molecule. The work is done by **bubbles**.

## 2. Acoustic cavitation

Sound in a liquid is a row of compressions and rarefactions (Fig. 4.33).

1. **Rarefaction:** the pressure falls below zero for strong sound. The liquid is pulled apart at a weak place and a bubble forms.
2. **Growth:** the bubble grows to some tens of micrometres. Vapour of the liquid enters it.
3. **Collapse:** the next compression comes. The surrounding liquid rushes in and crushes the bubble in less than a microsecond.
4. The trapped gas has no time to give its heat away. It becomes extremely hot.

Formation, growth and collapse together are called **cavitation**.

[[sim:nsono]]

**What to see.** The bubble grows slowly and collapses suddenly. Look at the temperature: it is high only for some nanoseconds. Weak sound only makes the bubble breathe.

## 3. The hot spot

The book gives these numbers for the collapsing bubble:

| Place | Temperature |
|---|---|
| Inside the bubble | about 5000 °C |
| A shell of liquid about 200 nm thick | about 1600 °C |
| The rest of the liquid | nearly room temperature |

The pressure inside is some hundred atmospheres. The cooling is about **10¹¹ °C in one second**. At this speed atoms have no time to arrange themselves, so the product is often **amorphous**.

> **SRK's tip:** Where does the reaction happen? **Volatile** starting materials enter the bubble and give **amorphous** particles. **Non-volatile** ones react in the liquid shell round the bubble, where it is cooler, and can give **nanocrystals**.

## 4. How can sound make 5000 °C?

If the gas is compressed from radius $R_{\max}$ to $R_{\min}$ so fast that no heat escapes (adiabatic),

$$
TV^{\gamma-1}=\text{constant}\quad\Rightarrow\quad T_{\max}=T_0\left(\frac{R_{\max}}{R_{\min}}\right)^{3(\gamma-1)}
$$

The moving wall of water has collected kinetic energy from a large volume, and gives all of it to a tiny amount of gas.

A bubble also has its own frequency, like a mass on a spring. The gas is the spring and the water round it is the mass:

$$
f_0=\frac{1}{2\pi R}\sqrt{\frac{3\gamma p_0}{\rho}}
$$

**Mechanics comparison.** Push a bicycle pump quickly with the hole closed and it gets hot. In a bubble the whole sea round it pushes the piston.

## 5. What is made?

ZnS, CeO₂, WO₃, metals such as Fe, Co and Ni from their carbonyls, and coatings of nanoparticles on larger balls.

Size depends on frequency, power, temperature of the liquid, gas and time. **Higher frequency** gives the bubble less time to grow, so the collapse is weaker.

| Good | Bad |
|---|---|
| quick, room-temperature vessel | little energy reaches the reaction |
| small, even particles | product often amorphous |
| amorphous metals are possible | horn wears and dirties the liquid |

## 6. Worked examples

### Example A: wavelength

In water $v=1500$ m/s. At 20 kHz, $\lambda=1500/20000=$ **7.5 cm**, 10⁸ times larger than a molecule. So sound cannot act on a bond directly.

### Example B: temperature of the collapse

Air, $\gamma=1.4$, $T_0=300$ K, and the radius falls ten times:

$$
T_{\max}=300\times10^{3(0.4)}=300\times15.8=4750\ \text{K}
$$

### Example C: cooling rate

The gas cools by 5000 K in 50 ns: $5000/(50\times10^{-9})=10^{11}$ K/s, as in the book.

### Example D: own frequency

A bubble of radius 5 μm in water at 1 atm:

$$
f_0=\frac{1}{2\pi(5\times10^{-6})}\sqrt{\frac{3(1.4)(1.013\times10^5)}{1000}}=6.6\times10^{5}\ \text{Hz}
$$

It is 660 kHz. The sound of 20 kHz is slow for such a bubble, so the bubble has plenty of time to grow.

## 7. Summary

> **Summary:** Ultrasound of 20 kHz to 2 MHz makes bubbles which grow and collapse (cavitation). The collapse is adiabatic: about 5000 °C and some hundred atmospheres inside, 1600 °C in a 200 nm shell, for some nanoseconds. Molecules break and nanoparticles form. Cooling at 10¹¹ °C/s makes many products amorphous. ZnS, CeO₂ and WO₃ are examples.
