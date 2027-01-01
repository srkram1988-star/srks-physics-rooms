---
title: "Forward Differences and the Difference Table"
order: 3
unit: 11
---

Syllabus: Module III, Unit 11. Prescribed reading: S.S. Sastry, sections 3.1 and 3.3.1.

## 1. Interpolation

Suppose y is known at the points $x_0,x_1,\dots,x_n$. To find y at a point **between** them is called **interpolation**. To find it outside is **extrapolation**.

The idea is to replace the unknown function by a **polynomial** that passes through all the given points. Through n + 1 points with different x there passes exactly **one** polynomial of degree n or less. When the x values are equally spaced, differences are the quickest way to find it.

## 2. Forward differences

Let the values be equally spaced, $x_i=x_0+ih$. The **first forward differences** are

$$
\Delta y_0=y_1-y_0,\quad \Delta y_1=y_2-y_1,\quad\dots\quad \Delta y_i=y_{i+1}-y_i
$$

Δ is the **forward difference operator**. The differences of the first differences are the **second** forward differences, and so on:

$$
\Delta^2y_i=\Delta y_{i+1}-\Delta y_i,\qquad \Delta^{k}y_i=\Delta^{k-1}y_{i+1}-\Delta^{k-1}y_i
$$

Written with the values themselves:

$$
\begin{aligned}
\Delta^2y_0&=(y_2-y_1)-(y_1-y_0)=y_2-2y_1+y_0\\
\Delta^3y_0&=\Delta^2y_1-\Delta^2y_0=(y_3-2y_2+y_1)-(y_2-2y_1+y_0)=y_3-3y_2+3y_1-y_0
\end{aligned}
$$

The numbers 1, 2, 1 and 1, 3, 3, 1 are the binomial coefficients, with alternating signs.

## 3. The table

| x | y | Δ | Δ² | Δ³ | Δ⁴ |
|---|---|---|---|---|---|
| x₀ | **y₀** | | | | |
| | | **Δy₀** | | | |
| x₁ | y₁ | | **Δ²y₀** | | |
| | | Δy₁ | | **Δ³y₀** | |
| x₂ | y₂ | | Δ²y₁ | | **Δ⁴y₀** |
| | | Δy₂ | | Δ³y₁ | |
| x₃ | y₃ | | Δ²y₂ | | |
| | | Δy₃ | | | |
| x₄ | y₄ | | | | |

The bold values y₀, Δy₀, Δ²y₀, … stand on the upper edge. They are called the **leading differences**. Newton's forward formula needs only these.

With n + 1 readings you get n first differences, n − 1 second differences, and one difference of order n.

[[sim:n3table]]

> **SRK's tip:** Always **lower minus upper**. Most mistakes in the examination are wrong signs in this table.

## 4. Differences of a polynomial

For $y=x^2$ with step h:

$$
\Delta y=(x+h)^2-x^2=2hx+h^2,\qquad \Delta^2y=2h(x+h)+h^2-(2hx+h^2)=2h^2
$$

Each difference lowers the degree by one. In general, for $y=a x^n+\cdots$,

$$
\Delta^ny=a\,n!\,h^n=\text{constant},\qquad \Delta^{n+1}y=0
$$

**This is a test for data.** If the second differences of a distance-time table are constant, the distance is a quadratic function of the time, so the **acceleration is constant**. Since $s=\tfrac12gt^2$, we get $\Delta^2s=gh^2$.

**Example: strobe photograph of a falling ball**, one flash every 0.1 s:

| t (s) | s (cm) | Δs | Δ²s |
|---|---|---|---|
| 0 | 0 | 4.9 | 9.8 |
| 0.1 | 4.9 | 14.7 | 9.8 |
| 0.2 | 19.6 | 24.5 | 9.8 |
| 0.3 | 44.1 | 34.3 | |
| 0.4 | 78.4 | | |

So g = 9.8 cm/(0.1 s)² = 980 cm/s².

## 5. Finding a wrong reading

An error e in one reading spreads in the table like the binomial coefficients: e, −3e, 3e, −e in the third differences. Choose “y = x³ with one wrong reading” in the panel. The third differences 6, 6, 6 become 9, −3, 15, and the place of the largest jumps shows the wrong reading.

## 6. A program for the table

```python
def difference_table(y):
    table = [list(y)]
    while len(table[-1]) > 1:
        last = table[-1]
        table.append([round(last[i+1] - last[i], 6) for i in range(len(last) - 1)])
    return table

s = [0, 4.9, 19.6, 44.1, 78.4, 122.5]
for k, column in enumerate(difference_table(s)):
    print("order", k, ":", column)
```
```output
order 0 : [0, 4.9, 19.6, 44.1, 78.4, 122.5]
order 1 : [4.9, 14.7, 24.5, 34.3, 44.1]
order 2 : [9.8, 9.8, 9.8, 9.8]
order 3 : [0.0, 0.0, 0.0]
order 4 : [0.0, 0.0]
order 5 : [0.0]
```

## 7. Summary

> **Summary:** $\Delta y_i=y_{i+1}-y_i$, and each column of the table is the difference of the column before it. The leading differences y₀, Δy₀, Δ²y₀, … stand on the upper edge. For a polynomial of degree n the differences of order n are constant and the next ones are zero.
