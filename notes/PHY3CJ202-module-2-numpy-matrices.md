---
title: "NumPy: Matrices, Dot Product, Determinant, Inverse and Eigenvalues"
date: 2026-12-31
order: 21
unit: 8
---

A matrix is a 2-D array. The tools for linear algebra are in the part `np.linalg`.

> Older programs use `np.matrix()`. NumPy no longer recommends it, even for linear algebra. Use `np.array()`.

## 1. Matrix multiplication

![Row times column: the first row of A and the first column of B give the first element of the product](img/py-matmul.svg)

The element in row i and column j of the product is **row i of A times column j of B**. There are three ways to write it:

| Code | Remark |
|---|---|
| `A @ B` | shortest, recommended |
| `np.matmul(A, B)` | the same |
| `np.dot(A, B)` | the same for 2-D arrays |

```python
import numpy as np
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)
print(np.matmul(A, B))
print(np.dot(A, B))
print("A * B, element by element:\n", A * B)
```
```output
[[19 22]
 [43 50]]
[[19 22]
 [43 50]]
[[19 22]
 [43 50]]
A * B, element by element:
 [[ 5 12]
 [21 32]]
```

> `A * B` is **not** the matrix product. It multiplies the elements that stand in the same place.

The number of columns of A must be equal to the number of rows of B. A (2×3) times (3×2) gives (2×2). A (2×3) times (2×3) is not possible:

```python
import numpy as np
A = np.ones((2, 3))
print((A @ A.T).shape)
print((A @ A).shape)
```

## 2. The dot product

For two 1-D arrays `np.dot(a, b)` is the scalar product a · b. Work done by a force:

```python
import numpy as np
F = np.array([3, 4, 0])         # N
d = np.array([2, 1, 5])         # m
W = np.dot(F, d)
print("W =", W, "J")
print("|F| =", np.linalg.norm(F), "N")
cos = W / (np.linalg.norm(F) * np.linalg.norm(d))
print(f"angle = {np.degrees(np.arccos(cos)):.1f}°")
print("cross product d × F:", np.cross(d, F))
```
```output
W = 10 J
|F| = 5.0 N
angle = 68.6°
cross product d × F: [-20  15   5]
```

For complex vectors `np.dot` does **not** take the complex conjugate. In quantum mechanics use `np.vdot(a, b)`, which conjugates a.

```python
import numpy as np
psi = np.array([1, 1j]) / np.sqrt(2)
print(np.dot(psi, psi).round(3))
print(np.vdot(psi, psi).real.round(3))      # normalised: 1
```
```output
0j
1.0
```

## 3. Transpose

Rows become columns. Write `A.T` or `np.transpose(A)`.

```python
import numpy as np
A = np.array([[1, 2, 3], [4, 5, 6]])
print(A.T)
print(A.shape, "->", A.T.shape)
```
```output
[[1 4]
 [2 5]
 [3 6]]
(2, 3) -> (3, 2)
```

## 4. Determinant

```python
import numpy as np
A = np.array([[1, 2], [3, 4]])
d = np.linalg.det(A)
print(d)
print(round(d, 6))
```
```output
-2.0000000000000004
-2.0
```

By hand: 1 × 4 − 2 × 3 = −2. The computer works with floats, so the result may differ in the last digits.

## 5. Inverse

The inverse satisfies A A⁻¹ = I. It exists only for a **square** matrix whose determinant is **not zero**.

```python
import numpy as np
A = np.array([[1., 2.], [3., 4.]])
Ainv = np.linalg.inv(A)
print(Ainv)
print((A @ Ainv).round(10))
```
```output
[[-2.   1. ]
 [ 1.5 -0.5]]
[[1. 0.]
 [0. 1.]]
```

A matrix with determinant zero is **singular**. Run this:

```python
import numpy as np
S = np.array([[1, 2], [2, 4]])
print(np.linalg.inv(S))
```

### Solving simultaneous equations

A x = b has the solution x = A⁻¹b. `np.linalg.solve` finds it directly, faster and more accurately. The loop equations of a circuit, 5I₁ − 2I₂ = 10 and −2I₁ + 6I₂ = 0:

```python
import numpy as np
A = np.array([[5, -2], [-2, 6]])
b = np.array([10, 0])
I = np.linalg.solve(A, b)
print("I1 =", I[0].round(3), "A,  I2 =", I[1].round(3), "A")
print("check:", A @ I)
```
```output
I1 = 2.308 A,  I2 = 0.769 A
check: [10.  0.]
```

## 6. Eigenvalues and eigenvectors

If A v = λv, then λ is an **eigenvalue** and v the **eigenvector**. The matrix only stretches this vector, without turning it. Normal frequencies and energy levels are found in this way.

```
w, V = np.linalg.eig(A)
```

- `w` is the array of the eigenvalues.
- The **columns** of `V` are the eigenvectors with length 1: `V[:, i]` belongs to `w[i]`.

```python
import numpy as np
A = np.array([[2, 1], [1, 2]])
w, V = np.linalg.eig(A)
print("Eigenvalues:", w)
print("Eigenvectors in the columns:\n", V)
v = V[:, 0]
print("A v     =", A @ v)
print("λ v     =", w[0] * v)
```
```output
Eigenvalues: [3. 1.]
Eigenvectors in the columns:
 [[ 0.70710678 -0.70710678]
 [ 0.70710678  0.70710678]]
A v     = [2.12132034 2.12132034]
λ v     = [2.12132034 2.12132034]
```

### Check by hand

(2 − λ)² − 1 = 0 gives λ = 3 and λ = 1. The sum of the eigenvalues, 4, is the trace, and their product, 3, is the determinant.

For symmetric and Hermitian matrices, the usual case in physics, use `np.linalg.eigh`. It gives real eigenvalues in rising order. From NumPy 2.5 on, `eig()` always gives complex numbers, such as `3.+0.j`, so `eigh` is also the cleaner choice there.

```python
import numpy as np
sy = np.array([[0, -1j], [1j, 0]])     # Pauli matrix
w, V = np.linalg.eigh(sy)
print(w)
```
```output
[-1.  1.]
```

## 7. Write your own code

[[sim:pylab t=21]]

## 8. Summary

> **Summary:** `A @ B` is the matrix product, `np.dot(a, b)` the scalar product, `A.T` the transpose. `np.linalg.det`, `inv` and `eig` give determinant, inverse and eigenvalues. The inverse needs a square matrix with a determinant that is not zero. Eigenvectors stand in the columns.
