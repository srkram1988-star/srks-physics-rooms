---
title: "Product Rules"
date: 2026-12-13
order: 13
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.2.6 (Eqs. 1.42 to 1.44 and the inside front cover). This note explains the ideas in my own words.

## 1. Rules for ordinary derivatives

Computing a derivative from scratch every time is slow. In ordinary calculus we use a few rules:

- **Sum rule:** d(f + g)/dx = df/dx + dg/dx
- **Multiplying by a constant:** d(k f)/dx = k df/dx
- **Product rule:** d(f g)/dx = f dg/dx + g df/dx
- **Quotient rule:** d(f/g)/dx = (g df/dx − f dg/dx) / g²

The vector derivatives also obey sum rules and constant rules, for example ∇ · (A + B) = ∇ · A + ∇ · B and ∇ × (k A) = k ∇ × A. The product rules need more care, because there are several ways to multiply.

## 2. Geometrical interpretation of the product rule

Think of a rectangle with sides f and g, so its area is A = f g. Let both sides grow a little: f becomes f + df and g becomes g + dg. The new area is

$$
(f + df)(g + dg) = f g + f dg + g df + df dg
$$

So the area grows by two thin strips, **f dg** (along the side f) and **g df** (along the side g), plus a tiny corner **df dg**. When df and dg are small, the corner is "small times small" and can be dropped. That is the product rule:

$$
d(f g) = f dg + g df
$$

> **SRK's tip:** The product rule simply says: change one factor at a time, keep the other fixed, and add up the two effects. Every vector product rule below is built the same way, one term for each factor being differentiated.

Try it below. Make dt large: the corner is clearly visible and the "strips only" estimate is off. Make dt small: the corner shrinks much faster than the strips (it goes like dt²), and the product rule becomes exact.

[[sim:prodrule]]

## 3. Physical examples

- **A rocket:** momentum p = m v, where the mass m decreases (fuel is burnt) and the speed v increases. Then dp/dt = m dv/dt + v dm/dt. The first term is the effect of speeding up, the second (negative) term is the effect of losing mass. Choose **Rocket** in the window: the strip for the mass change is drawn negative.
- **Electrical power:** P = V I. If the voltage and the current both change, dP/dt = V dI/dt + I dV/dt.
- **Kinetic energy:** K = ½ m v · v. Using the product rule for a dot product, dK/dt = ½ m (v · dv/dt + dv/dt · v) = m v · a = F · v. The rate of change of kinetic energy is the power delivered by the force.

## 4. The six vector product rules

From two functions we can build two kinds of products of the scalar type (f g and A · B) and two kinds of vector type (f A and A × B). Each has a gradient, divergence or curl rule.

**Two rules for gradients:**

$$
(i)  ∇(f g) = f ∇g + g ∇f
$$

$$
(ii)  ∇(A · B) = A × (∇ × B) + B × (∇ × A) + (A · ∇)B + (B · ∇)A
$$

**Two rules for divergences:**

$$
(iii)  ∇ · (f A) = f (∇ · A) + A · (∇f)
$$

$$
(iv)  ∇ · (A × B) = B · (∇ × A) − A · (∇ × B)
$$

**Two rules for curls:**

$$
(v)  ∇ × (f A) = f (∇ × A) − A × (∇f)
$$

$$
(vi)  ∇ × (A × B) = (B · ∇)A − (A · ∇)B + A (∇ · B) − B (∇ · A)
$$

Here (A · ∇) is the operator A_x ∂/∂x + A_y ∂/∂y + A_z ∂/∂z, which acts on whatever follows it.

Notice that each rule has one group of terms for "differentiate the first factor" and one for "differentiate the second factor", exactly as in the rectangle picture. The minus signs in (iv) and (v) come from the cross product changing sign when its order is reversed.

> **SRK's tip:** You do not need to memorise all six now. They are printed inside the front cover of Griffiths. What you should be able to do is **prove** any of them by writing out components, and **check** that every term has the right type (scalar or vector) on both sides.

### Proof of rule (iii)

Write out the x part of ∇ · (f A) using the ordinary product rule:

$$
∂(f A_x)/∂x = f ∂A_x/∂x + A_x ∂f/∂x
$$

Add the similar y and z parts. The first terms give f (∂A_x/∂x + ∂A_y/∂y + ∂A_z/∂z) = f (∇ · A). The second terms give A_x ∂f/∂x + A_y ∂f/∂y + A_z ∂f/∂z = A · ∇f. That is rule (iii).

## 5. Quotient rules

Three quotient rules follow from the product rules:

$$
∇(f/g) = (g ∇f − f ∇g) / g²
$$

$$
∇ · (A/g) = (g (∇ · A) − A · ∇g) / g²
$$

$$
∇ × (A/g) = (g (∇ × A) + A × ∇g) / g²
$$

## 6. Worked examples

### Example A: checking rule (iii)

Let f = x² and A = x x̂ + y ŷ.

**Directly:** f A = x³ x̂ + x² y ŷ, so ∇ · (f A) = 3x² + x² = 4x².

**By the rule:** ∇ · A = 1 + 1 = 2, so f (∇ · A) = 2x². ∇f = 2x x̂, so A · ∇f = x · 2x = 2x². The sum is 4x². ✓

### Example B: a physical use of rule (i)

The pressure of an ideal gas is p = n k_B T, where n (molecules per unit volume) and T (temperature) can both vary from place to place. By rule (i),

$$
∇p = k_B (n ∇T + T ∇n)
$$

The pressure can rise in a direction because the gas gets hotter (first term) or because it gets denser (second term). The net force per unit volume on the gas is −∇p, which pushes air from high to low pressure: this is what drives winds.

### Example C: checking rule (iv) for a simple pair

Let A = −y x̂ + x ŷ (the turntable, ∇ × A = 2ẑ) and B = ẑ (constant, ∇ × B = 0). Directly, A × B = x x̂ + y ŷ, whose divergence is 2. By rule (iv): B · (∇ × A) − A · (∇ × B) = ẑ · 2ẑ − 0 = 2. ✓

> **Summary:** Product rules let you differentiate products without starting from scratch. Each rule has one term for each factor being differentiated (the two strips of the growing rectangle); the corner df dg is negligible. Six vector rules cover ∇(fg), ∇(A · B), ∇ · (fA), ∇ · (A × B), ∇ × (fA) and ∇ × (A × B).
