---
title: "Odd and Even Functions; the Series of a Plucked String"
order: 5
unit: 17
---

Reference: Patrick Hamill, *Intermediate Dynamics*, 2nd edition, section 13.2.1 and Problem 13.1. This note explains the ideas in my own words.

## 1. Odd and even functions save work

- **Odd:** f(−x) = −f(x). Examples: x, sin x. Only **sine** terms appear: all a_n = 0.
- **Even:** f(−x) = f(x). Examples: x², cos x. Only **cosine** terms (and a₀) appear: all b_n = 0.

**Proof.** The integral of an odd function from −π to π is zero, because the two halves cancel. If f is odd, f(x) cos nx is odd, so a_n = 0. If f is even, f(x) sin nx is odd, so b_n = 0. ∎

## 2. A function given only on 0 < x < l (Exercise 13.4)

A string exists only from 0 to L. We are free to continue the function to the left as we like:

- continue it as an **odd** function, and only sines appear;
- continue it as an **even** function, and only cosines appear.

Either way the product in the integral is even, so the integral from −l to l is twice the integral from 0 to l:

$$
b_m=\frac2l\int_0^lf(x)\sin\frac{m\pi x}l\,dx,\qquad a_m=\frac2l\int_0^lf(x)\cos\frac{m\pi x}l\,dx
$$

For a string with fixed ends we choose the **sine series**, since each sin(mπx/L) is zero at both ends.

[[sim:fourier]]

## 3. The plucked string: derivation of Eq. 13.6

The midpoint is pulled up by b. The shape is two straight lines:

$$
y=\frac{2b}Lx\ \ (0<x<\tfrac L2),\qquad y=2b-\frac{2b}Lx\ \ (\tfrac L2<x<L)
$$

**Step 1. Symmetry.** The shape is symmetric about the middle. sin(nπx/L) is symmetric about the middle for odd n and antisymmetric for even n. So A_n = 0 for even n. For odd n both halves give the same:

$$
A_n=\frac2L\cdot2\int_0^{L/2}\frac{2b}Lx\sin\frac{n\pi x}L\,dx=\frac{8b}{L^2}\int_0^{L/2}x\sin\frac{n\pi x}L\,dx
$$

**Step 2. Integrate by parts** with q = nπ/L: ∫x sin qx dx = −(x cos qx)/q + (sin qx)/q².

**Step 3. Limits.** At x = L/2: cos(nπ/2) = 0 for odd n, and sin(nπ/2) = ±1. At x = 0 both terms are zero. The integral is (L²/n²π²) sin(nπ/2).

**Step 4.**

$$
A_n=\frac{8b}{n^2\pi^2}\sin\frac{n\pi}2
$$

$$
y(x,0)=\frac{8b}{\pi^2}\left(\sin\frac{\pi x}L-\frac1{3^2}\sin\frac{3\pi x}L+\frac1{5^2}\sin\frac{5\pi x}L-\dots\right)\tag{13.6}
$$

The coefficients fall as 1/n², faster than the 1/n of the square wave. The reason: this shape has a corner, but no jump.

> **SRK's tip:** Test at the middle, x = L/2. The sines are +1, −1, +1, so all terms add: (8b/π²)(1 + 1/9 + 1/25 + …) = (8b/π²)(π²/8) = b. ✓

## Worked examples

### Example A: IIT-JAM 2021

f₁ = −x for x < 0 and +x for x > 0 is |x|, an even function: a_n ≠ 0, **b_n = 0**. f₂ = −1 for x < 0 and +1 for x > 0 is odd: **a_n = 0**, b_n ≠ 0.

### Example B: x² on −π < x < π

Even. a₀ = (2/π)(π³/3) = 2π²/3. a_n = (2/π)∫₀^π x² cos nx dx = **4(−1)ⁿ/n²**. So x² = π²/3 − 4(cos x − ¼ cos 2x + …). At x = π: **Σ1/n² = π²/6**.

### Example C: Problem 13.3, a parabola

y = a(L²/4 − x²) with x from −L/2 to L/2. It is even in x. With X = x + L/2 it is y = aX(L − X), and the sine series has A_n = **8aL²/n³π³** for odd n. It has no corner, so the terms fall as 1/n³.

> **Summary:** Odd functions have only sines, even functions only cosines. On 0 < x < L use b_m = (2/L)∫f sin(mπx/L)dx. The plucked string: A_n = (8b/n²π²) sin(nπ/2), odd n only.
