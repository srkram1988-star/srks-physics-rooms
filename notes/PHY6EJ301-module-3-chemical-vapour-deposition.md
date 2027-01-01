---
title: "Chemical Vapour Deposition (CVD)"
order: 6
unit: 12
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 3.5 (Figs. 3.16 to 3.19). This note explains the ideas in my own words.

## 1. The idea

In PVD the atoms of the film come from a solid source. In **chemical vapour deposition** they come from a **gas** which breaks up, or reacts, at a hot surface. The gas is called the **precursor**. The unwanted part leaves as another gas.

$$
\text{SiH}_4\ (\text{gas})\ \longrightarrow\ \text{Si}\ (\text{film})+2\,\text{H}_2\ (\text{gas})
$$

Steps, as in Fig. 3.16:

1. The precursor flows in and **diffuses** through the slow layer of gas near the surface.
2. It is **adsorbed** on the substrate.
3. It **breaks up**, and the atoms wander on the surface until they find a place.
4. The product gas is **desorbed** and carried away.

[[sim:ncvd]]

## 2. Conditions

| Quantity | Value |
|---|---|
| Temperature of the substrate | 300 to 1200 °C |
| Pressure | 100 to 10⁵ Pa |
| Rate of growth | about 0.1 to 1 μm per minute |
| Size of grains | set by temperature, gas and substrate |

### Hot wall and cold wall

- **Hot wall:** the whole tube is in a furnace. The temperature is even and many wafers are coated together. But the film also grows on the walls, and the gas is wasted.
- **Cold wall:** only the substrate is heated. The walls stay clean.

## 3. What limits the rate?

Raise the temperature slowly and the growth goes through three regions:

| Region | What is slow | How the rate changes |
|---|---|---|
| **Kinetics limited** (low $T$) | the reaction on the surface | quickly, as $e^{-E_a/kT}$ |
| **Mass-transport limited** (middle) | supply of gas to the surface | hardly at all |
| **Desorption** (high $T$) | molecules leave before they react | the rate falls |

The first two steps act one after the other, like two resistances in series:

$$
\frac1r=\frac1{r_{\text{reaction}}}+\frac1{r_{\text{transport}}}
$$

> **SRK's tip:** For an **even** film on many wafers work in the kinetics-limited region and keep the temperature exact. The gas then has time to reach every place. In the transport region the film is thicker where the gas flows better.

## 4. Two ways to react on a surface

Let molecules A and B react to give the film.

**Langmuir–Hinshelwood:** both A and B are adsorbed first, move on the surface, meet and react. If $\theta_A$ and $\theta_B$ are the fractions of the places that are occupied,

$$
r=k\,\theta_A\theta_B=\frac{k\,K_Ap_A\,K_Bp_B}{(1+K_Ap_A+K_Bp_B)^2}
$$

Too much A leaves no place for B, so the rate has a **maximum** and then falls.

**Eley–Rideal:** only A is adsorbed. B comes from the gas and reacts directly with it:

$$
r=k\,\theta_A\,p_B=\frac{k\,K_Ap_A\,p_B}{1+K_Ap_A}
$$

Now more A never hurts. The rate only becomes constant.

**Mechanics comparison.** Langmuir–Hinshelwood is a dance hall where both partners must find a place on the floor. If one group fills the floor, no pairs can form. In Eley–Rideal one partner jumps in from the balcony.

## 5. The family of CVD methods

| Name | Special point |
|---|---|
| **MOCVD** | metal–organic precursors, lower temperature |
| **VPE** (vapour phase epitaxy) | single-crystal film on a crystal |
| **ALE** (atomic layer epitaxy) | one atomic layer in each step |
| **PECVD** | a plasma breaks the gas, so the substrate can be cooler |

CVD gives pure, dense, strongly held films and covers corners and holes well. It also makes nanotubes and nanowires. The precursors are often poisonous or burn in air.

## 6. Worked examples

### Example A: effect of temperature

The reaction has $E_a=1.7$ eV. Heat from 900 K to 950 K:

$$
\frac{r_2}{r_1}=\exp\!\left[\frac{1.7}{8.617\times10^{-5}}\left(\frac1{900}-\frac1{950}\right)\right]=e^{1.154}=3.2
$$

An error of only 5 K changes the rate by about 12 %.

### Example B: how much silane?

A silicon film 1 μm thick on 100 cm² has a volume of 0.01 cm³, a mass of 23.3 mg and $8.3\times10^{-4}$ mol. One mole of silane gives one mole of silicon, so at least $8.3\times10^{-4}\times22.4$ litre = **19 mL** of silane at STP is needed.

### Example C: best pressure

In the Langmuir–Hinshelwood case with $K_Bp_B=1$ the rate is largest when $K_Ap_A=1+K_Bp_B=2$. More A than this slows the growth.

## 7. Summary

> **Summary:** In CVD a precursor gas reacts on a hot substrate (300 to 1200 °C, 100 to 10⁵ Pa) and leaves a solid film or nanoparticles. The rate is limited by the surface reaction at low temperature, by the supply of gas at middle temperature, and falls at high temperature through desorption. Molecules react after both are adsorbed (Langmuir–Hinshelwood) or one comes directly from the gas (Eley–Rideal). MOCVD, VPE, ALE and PECVD are members of the family.
