---
title: "Self-Assembly: Basic Mechanism"
order: 13
unit: 15
---

Reference: S. K. Kulkarni, *Nanotechnology: Principles and Practices*, 3rd edition, sections 6.1 and 6.2 (Figs. 6.1 and 6.2). This note explains the ideas in my own words.

## 1. Order without a builder

Shake a box of bricks and you never get a wall. Yet molecules build cell walls, soap films and crystals by themselves. **Self-assembly** is the spontaneous joining of parts into an ordered structure, without anyone placing them one by one.

The book's conditions:

- it is **spontaneous**;
- it is **reversible**: wrong joints can open again;
- it is driven by **weak forces**;
- it ends in a state of **lowest (free) energy**.

Lehn's work on such "chemistry beyond the molecule" and the first ordered layers of molecules on a surface by Nuzzo and Allara (1983) started the modern field.

[[sim:nself]]

**What to see.** Weak bonds: nothing holds together. Very strong bonds: blocks freeze in a wrong, branched shape. Between the two there is order.

## 2. The forces

| Force | Energy (rough) |
|---|---|
| Covalent or ionic bond | 0.5 to a few eV: **too strong** to correct |
| Hydrogen bond | 0.1 to 0.3 eV |
| Van der Waals | 0.01 to 0.1 eV |
| Electrostatic, in water | adjustable |
| Hydrophobic effect, capillary force, π–π | weak, but many together |
| Heat, $kT$ at 300 K | 0.026 eV |

The chance that a bond of energy $E$ opens in one attempt is about

$$
e^{-E/kT}
$$

A joint of a few $kT$ opens now and then and can be corrected. A joint of 100 $kT$ stays for ever, right or wrong.

> **SRK's tip:** One Velcro hook is weak, a thousand hold a shoe. Self-assembly uses **many weak bonds**: each can open, all together are strong.

## 3. Energy and disorder

Ordering lowers the disorder (entropy $S$), so it can be spontaneous only if enough energy is set free:

$$
\Delta G=\Delta H-T\,\Delta S<0
$$

For ordering both $\Delta H$ and $\Delta S$ are usually negative. So there is a highest temperature

$$
T^*=\frac{\Delta H}{\Delta S}
$$

above which the structure falls apart. Cool slowly through $T^*$ and you get good order.

## 4. Kinds of self-assembly

| Kind | Meaning | Example |
|---|---|---|
| **Static** (Fig. 6.1) | at equilibrium, stays without energy | crystal, soap film, DNA |
| **Dynamic** (Fig. 6.1) | lives only while energy flows in | living cell, pattern in a heated liquid |
| **Hierarchical** (Fig. 6.2) | small parts make larger parts, and these make still larger ones | bone, protein |
| **Co-assembly** (Fig. 6.2) | two or more kinds of parts order together | layers of large and small particles |
| **Directed** (templated) | a pattern on the surface guides the parts | particles in grooves |

**Mechanics comparison.** Put marbles in a shallow bowl and shake gently. They roll to the lowest place and pack in a hexagon: minimum potential energy. Without shaking they stick anywhere. Shake too hard and they jump out. The shaking is $kT$.

## 5. Why is it useful?

- It works for **billions of particles at once**, much faster than moving atoms with a microscope tip.
- It corrects its own mistakes.
- It needs simple equipment.
- But large areas always have some defects, and the forces must be chosen carefully.

## 6. Worked examples

### Example A: can the joint open?

At 300 K, $kT=0.0259$ eV. A hydrogen bond of 0.2 eV: $e^{-0.2/0.0259}=e^{-7.7}=4\times10^{-4}$, one attempt in 2000 succeeds. With about 10¹² attempts a second the bond opens very often. A covalent bond of 3 eV: $e^{-116}$, never.

### Example B: temperature limit

A layer forms with $\Delta H=-60$ kJ/mol and $\Delta S=-150$ J/mol K.

$$
T^*=\frac{60000}{150}=400\ \text{K},\qquad \Delta G(300\ \text{K})=-60+0.150\times300=-15\ \text{kJ/mol}
$$

At 300 K it forms by itself. Above 400 K it breaks up.

### Example C: many weak bonds

Two flat molecules touch at 50 places with 0.02 eV each. Together this is **1.0 eV**, nearly 40 $kT$, although a single contact is weaker than $kT$.

## 7. Summary

> **Summary:** In self-assembly parts join into an ordered structure by themselves. The bonds must be weak (some $kT$) so that mistakes can open and be corrected, until the free energy is lowest. Many weak bonds together give strength. Assembly may be static, dynamic, hierarchical, directed, or co-assembly of different parts. The condition is $\Delta G=\Delta H-T\Delta S<0$.
