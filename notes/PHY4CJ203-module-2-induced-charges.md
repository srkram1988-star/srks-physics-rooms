---
title: "Induced Charges"
date: 2026-12-27
order: 18
unit: 9
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 2.5.2 (Example 2.10, Problems 2.38 – 2.40). This note explains the ideas in my own words.

## 1. A charge near a neutral conductor

Bring a charge +q near an uncharged piece of metal. It pulls electrons to the near side and leaves positive charge on the far side. The negative induced charge is **closer** to q, so the attraction wins: **a charge and a neutral conductor attract each other.** (This is why a charged comb picks up bits of aluminium foil.) Another way to say it: the charge in the metal rearranges itself so as to cancel q's field everywhere inside the metal.

## 2. A cavity with a charge inside

Now carve a hollow **cavity** in the metal and put a charge q inside it. "Inside a conductor" means in the metal itself; in the cavity the field need not be zero.

Draw a Gaussian surface that lies entirely in the metal, surrounding the cavity. On it **E** = 0, so

$$
\oint\mathbf{E}\cdot d\mathbf{a}=0\quad\Rightarrow\quad Q_{\text{enc}}=q+q_{\text{induced}}=0\quad\Rightarrow\quad q_{\text{induced}}=-q
$$

The cavity wall carries exactly **−q**. If the conductor is neutral overall, a charge **+q** must appear on its **outer** surface.

[[sim:cavity]]

## 3. Example 2.10: what does the outside world see?

An uncharged metal sphere has an oddly shaped cavity with a charge q somewhere inside. What is the field outside the sphere?

$$
\mathbf{E}=\frac{1}{4\pi\epsilon_0}\frac{q}{r^2}\,\hat{\mathbf{r}}
$$

**whatever** the shape of the cavity and wherever q sits in it. The induced −q on the cavity wall arranges itself to cancel q's field everywhere outside the cavity. That leaves the +q on the outer surface, and since nothing asymmetric is left to influence it, it spreads **uniformly** over the sphere. In the panel, move q around the cavity: the blue charges on the wall crowd towards q, but the red charges outside never move.

> **SRK's tip:** A conductor "hides" everything inside a cavity except the **total** charge. It tells the outside world how much charge is there, not where it is or what shape the cavity has.

Why should the field of q and the wall charge cancel on their own, and not in some three-way balance with the outer charge? Griffiths' argument: the same cavity could be cut from a huge sphere, light years across; then the outer charge is too far away to matter, so q and the wall charge **can** cancel by themselves. The uniqueness theorems of Chapter 3 show there is only one way to do it, so they **do**.

## 4. An empty cavity: the Faraday cage

If the cavity contains **no** charge, the field inside it is **zero**. A field line in the cavity would have to start on + charge on the wall and end on − charge on the wall. Close that line into a loop through the metal (where **E** = 0): ∮**E** · d**l** would be positive, which electrostatics forbids. So there is no field and no charge on the cavity wall.

This is a **Faraday cage**. You are fairly safe inside a metal car in a thunderstorm, and sensitive instruments are shielded inside grounded metal boxes (even chicken wire works).

**Mechanics comparison.** Think of a closed room inside a building on a windy day. However the wind blows outside, the air inside a fully closed room stays still: the walls take all the push. A metal shell does the same for electric fields.

## 5. Worked examples

### Example A: Problem 2.38

A metal sphere of radius R with charge q is surrounded by a thick neutral metal shell, inner radius a, outer radius b.

(a) Surface charges: q on the sphere, −q on the inner face, +q on the outer face:

$$
\sigma_R=\frac{q}{4\pi R^2},\qquad\sigma_a=\frac{-q}{4\pi a^2},\qquad\sigma_b=\frac{q}{4\pi b^2}
$$

(b) Potential at the centre (V(∞) = 0): go in from infinity through the field kq/r², with E = 0 in the shell and in the inner sphere:

$$
V(0)=\frac{q}{4\pi\epsilon_0}\left(\frac{1}{b}+\frac{1}{R}-\frac{1}{a}\right)
$$

(c) Ground the outer surface: its charge drains away, σ_b = 0, and V(0) = (q/4πε₀)(1/R − 1/a).

### Example B: Problem 2.39 (two cavities)

A neutral metal sphere of radius R has two spherical cavities with charges q_a and q_b at their centres. Each cavity wall carries the opposite charge spread uniformly; the outer surface carries q_a + q_b uniformly. Outside, E = (q_a + q_b)/(4πε₀r²) r̂. Inside each cavity the field is just that of its own charge, and the force on q_a and on q_b is **zero**: each sits at the centre of its own uniformly charged wall, shielded from everything else.

## 6. Summary

> **Summary:** A charge near a conductor induces opposite charge on the near side and attracts it. A charge q in a cavity induces −q on the cavity wall and (for a neutral conductor) +q on the outer surface, spread so that the outside sees only the total charge. An empty cavity in a conductor is field free: a Faraday cage.
