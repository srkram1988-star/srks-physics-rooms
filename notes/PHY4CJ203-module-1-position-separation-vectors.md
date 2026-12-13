---
title: "Position, Displacement, and Separation Vectors"
date: 2026-12-12
order: 7
unit: 1
---

Reference: Griffiths, *Introduction to Electrodynamics*, section 1.1.4 (Eqs. 1.19 to 1.28) and Problem 1.7. This note explains the ideas in my own words.

Electrodynamics is always asking questions like "what is the field **here**, due to a charge **there**?" To answer them we need a clean way to describe where points are, and how one point sits relative to another. Three vectors do this job: the **position vector**, the **displacement vector** and the **separation vector**.

## 1. The position vector r

Any point P in space can be located by its Cartesian coordinates (x, y, z). The arrow drawn from the origin O to P is called the **position vector** of P:

$$
\mathbf{r}=x\,\xh+y\,\yh+z\,\zh
$$

Griffiths keeps the letter **r** for this one purpose throughout the book, so it is worth getting used to it now.

- **Its length** is the distance of P from the origin (Pythagoras in 3D):

$$
r=|\mathbf{r}|=\sqrt{x^2+y^2+z^2}
$$

- **Its direction** is given by the unit vector r̂, which points straight outward from the origin towards P. It is called the **radial unit vector**:

$$
\hat{\mathbf r}=\frac{\mathbf r}{r}=\frac{x\,\xh+y\,\yh+z\,\zh}{\sqrt{x^2+y^2+z^2}}
$$

Notice that r̂ is different at different points. At a point on the x-axis it equals x̂; at a point on the z-axis it equals ẑ. It always points "away from the origin", whatever that direction happens to be.

Try it below. Move P with the sliders. The dashed path shows how the components build up r: go x along x̂, then y along ŷ, then z along ẑ. Choose **r and the unit vector r̂** to see r̂ stay at length 1 however far away P is.

[[sim:posvec]]

## 2. The infinitesimal displacement vector dl

Now move from the point (x, y, z) to a very close point (x + dx, y + dy, z + dz). The small arrow joining them is the **infinitesimal displacement vector**:

$$
d\mathbf{l}=dx\,\xh+dy\,\yh+dz\,\zh
$$

It is really just the small change dr in the position vector, since the new position is r + dl. Griffiths gives it its own name, dl, because it appears constantly in line integrals, such as the work done W = ∫ F · dl and the potential difference between two points. Choose **A small step dl** in the window above to see it as the short gold arrow joining the tips of r and r + dl.

## 3. Source point, field point and the separation vector

In electrodynamics, most problems involve **two** points:

- the **source point** r′ (read "r prime"), where a charge or current sits, and
- the **field point** r, where we want to know the electric or magnetic field.

What matters physically is not where each point is on its own, but where the field point is **relative to** the source. The vector that runs **from the source point to the field point** is called the **separation vector**. Griffiths writes it with a script letter, 𝓇:

$$
\vscr=\mathbf{r}-\mathbf{r}^{\prime}
$$

Its length is the distance between the two points, and its unit vector points from the source towards the field point:

$$
\sscr=|\mathbf{r}-\mathbf{r}^{\prime}|\qquad \hat{\vscr}=\frac{\vscr}{\sscr}=\frac{\mathbf{r}-\mathbf{r}^{\prime}}{|\mathbf{r}-\mathbf{r}^{\prime}|}
$$

In Cartesian coordinates, just subtract the coordinates of the source from those of the field point:

$$
\begin{gathered}\vscr=(x-x^{\prime})\,\xh+(y-y^{\prime})\,\yh+(z-z^{\prime})\,\zh\\ \sscr=\sqrt{(x-x^{\prime})^2+(y-y^{\prime})^2+(z-z^{\prime})^2}\end{gathered}
$$

Writing out 𝓇̂ in full means dividing the first line by the second. That is a long expression, which is exactly why the short script-r notation is so useful.

> **Watch the order:** the separation vector always points **from the source to the field point**, so it is r − r′ (field minus source). Reversing the order gives −𝓇, which points the wrong way and would flip the direction of every field you calculate.

Try it below. Pick which point to move. Notice that moving the source changes 𝓇 even though r stays put. Choose **head to tail** to see why 𝓇 = r − r′: walking along r′ and then along 𝓇 brings you to r.

[[sim:sepvec]]

## 4. Why these vectors matter

- **Coulomb's law** is written with them directly. The field at r due to a point charge q at r′ is E = (1/4πε₀) (q / 𝓇²) 𝓇̂. The 𝓇² gives the inverse-square fall-off, and 𝓇̂ makes the field point away from the charge, along the line joining them.
- **The Biot–Savart law** for magnetic fields uses the same separation vector, with a cross product: it contains dl′ × 𝓇̂ / 𝓇².
- **Only relative position counts.** If you move the origin, both r and r′ change, but their difference 𝓇 does not. The physics does not depend on where you put the origin.
- **dl drives line integrals**: work, potential difference and circulation are all built from F · dl.

## 5. Worked examples

### Example A: position vector and r̂

For the point P(1, 2, 2):

1. r = x̂ + 2ŷ + 2ẑ.
2. r = √(1 + 4 + 4) = √9 = 3.
3. r̂ = r / r = (1/3)x̂ + (2/3)ŷ + (2/3)ẑ. Check: (1/9) + (4/9) + (4/9) = 1. ✓

### Example B: a separation vector

A charge sits at the source point (1, 0, 2). Find the separation vector to the field point (4, 4, 2).

1. 𝓇 = (4 − 1)x̂ + (4 − 0)ŷ + (2 − 2)ẑ = 3x̂ + 4ŷ.
2. 𝓇 = √(9 + 16 + 0) = 5.
3. 𝓇̂ = (3/5)x̂ + (4/5)ŷ.

A field due to this charge at that point would therefore fall off as 1/25 and point along (3/5)x̂ + (4/5)ŷ.

### Example C: dl along a path

Along the straight line y = 2x in the xy-plane, a small step changes x by dx and y by dy = 2 dx, with dz = 0. So dl = dx x̂ + 2 dx ŷ = (x̂ + 2ŷ) dx. This is how a line integral along a path is turned into an ordinary integral over x.

## 6. Problem 1.7, interactive

**Problem 1.7 (Griffiths):** find the separation vector 𝓇 from the source point (2, 8, 7) to the field point (4, 6, 8). Find its magnitude 𝓇 and construct the unit vector 𝓇̂.

The solver below starts with exactly these two points and shows every step. Change any coordinate of either point to solve the same problem for different points. **Back to Problem 1.7** restores the textbook values.

[[sim:prob17]]

For the textbook points, the answer is 𝓇 = 2x̂ − 2ŷ + ẑ, 𝓇 = 3, and 𝓇̂ = (2/3)x̂ − (2/3)ŷ + (1/3)ẑ.

> **Summary:** r points from the origin to a point, and r̂ points radially outward. dl is a tiny step, the small change in r. The separation vector 𝓇 = r − r′ points from the source to the field point. Its length 𝓇 and direction 𝓇̂ are what appear in Coulomb's law and the Biot–Savart law.
