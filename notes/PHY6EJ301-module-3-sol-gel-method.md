---
title: "Sol–Gel Method"
order: 9
unit: 13
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, section 4.8 (Figs. 4.30 and 4.31). This note explains the ideas in my own words.

## 1. Sol and gel

- A **sol** is a liquid with very small solid particles (1 to 100 nm) spread in it. It flows.
- A **gel** is a solid network, full of liquid in its pores. It does not flow.

In the **sol–gel method** we start with a solution, let particles form (sol), let them join into one network (gel), and then remove the liquid. Ebelman made the first silica gel in this way in 1845. The great gain is the **low temperature**: glass can be made without melting sand at 1700 °C.

[[sim:nsolgel]]

**What to see.** The golden cluster is the largest one. At the gel point it stretches across the vessel. With too few particles the clusters join into a loose lump and no gel forms.

## 2. The chemistry

The usual starting material is a metal **alkoxide** M(OR)ₙ, where R is an alkyl group such as C₂H₅. For silica it is TEOS, Si(OC₂H₅)₄.

> **A small slip in the book:** The general formula of the alkoxide is printed as M(ROH)ₙ. ROH is the alcohol. The alkoxide is **M(OR)ₙ**.

**Hydrolysis:** water puts OH in the place of OR.

$$
\equiv\!\text{Si–OR}+\text{H}_2\text{O}\;\to\;\equiv\!\text{Si–OH}+\text{ROH}
$$

**Condensation:** two such molecules join through oxygen and give back water.

$$
\equiv\!\text{Si–OH}+\text{HO–Si}\!\equiv\;\to\;\equiv\!\text{Si–O–Si}\!\equiv+\,\text{H}_2\text{O}
$$

**Polycondensation** repeats this step thousands of times. Chains, rings and particles grow.

| Catalyst | Faster step | Result |
|---|---|---|
| **Acid** | hydrolysis | long chains, fine pores |
| **Base** | condensation | round compact particles |

## 3. The five steps

1. **Hydrolysis** → 2. **Condensation and polycondensation** (sol) → 3. **Gelation** → 4. **Drying** → 5. **Heating** to close the pores.

### The gel point

Every new bond makes the clusters fewer and larger. At one moment a single cluster reaches from wall to wall. The viscosity rises without limit, and if you tilt the vessel nothing flows.

## 4. Drying decides the product

| Way of drying | Product | Density |
|---|---|---|
| In air | **xerogel**: shrinks strongly, dense, often cracks | high |
| Above the critical point of the liquid | **aerogel**: keeps its size, up to 99 % air | very low |

Why does the gel shrink in air? In each pore the surface of the liquid is curved. Surface tension $\gamma$ pulls on the walls with the pressure

$$
\Delta p=\frac{2\gamma}{r}
$$

In a pore of a few nanometres this is tens of atmospheres. Above the critical point there is no surface, so $\gamma=0$ and there is no pull.

> **SRK's tip:** *Xero* means dry, *aero* means air. **Xerogel: dried in air, shrunk. Aerogel: filled with air, not shrunk.**

## 5. What can be made? (Fig. 4.31)

- **Powders:** dry the sol quickly.
- **Thin films:** dip or spin a plate in the sol.
- **Fibres:** pull them from a thick sol.
- **Monoliths:** let it gel in a mould, then dry slowly.
- **Nanoparticles in glass,** and oxides such as TiO₂, ZnO and ZrO₂.

| Good | Bad |
|---|---|
| low temperature | costly alkoxides |
| very pure and evenly mixed | shrinks and cracks on drying |
| films, powders, fibres, blocks | slow |

**Mechanics comparison.** People walk freely in a hall: a sol. They begin to hold hands. At one moment there is a chain of hands from wall to wall, and nobody can leave without pulling everyone: a gel.

## 6. Worked examples

### Example A: silica from TEOS

Si(OC₂H₅)₄ + 2 H₂O → SiO₂ + 4 C₂H₅OH. The molar masses are 208.3 g and 60.1 g. From 10 g of TEOS:

$$
m=10\times\frac{60.1}{208.3}=2.9\ \text{g of silica}
$$

and 10 × 36.0/208.3 = 1.7 g of water is used.

### Example B: pull in a pore

Ethanol, $\gamma=0.0223$ N/m, in a pore of radius 5 nm: $\Delta p=2(0.0223)/(5\times10^{-9})=8.9\times10^{6}$ Pa, about **88 atmospheres**.

### Example C: how empty is an aerogel?

An aerogel has a density of 0.10 g/cm³ and silica 2.2 g/cm³. The solid fills 0.10/2.2 = 4.5 %. So **95.5 %** is air.

### Example D: shrinking

If a xerogel has half the length of the wet gel, its volume is $(1/2)^3=1/8$.

## 7. Summary

> **Summary:** Sol–gel starts from alkoxides M(OR)ₙ. Hydrolysis and condensation give a sol, polycondensation joins it into a gel, and drying gives a xerogel (in air, shrunk) or an aerogel (supercritical, light and porous). It works at low temperature and gives powders, films, fibres and blocks. The pull of the liquid in a pore, $2\gamma/r$, causes shrinking and cracks.
