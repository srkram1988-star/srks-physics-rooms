---
title: "Accuracy Considerations: Errors in Numerical Calculations"
order: 2
unit: 10
---

Syllabus: Module III, Unit 10. For further reading: S.S. Sastry, chapter 1.

## 1. Accuracy and precision

- **Accuracy** tells how close a result is to the true value.
- **Precision** tells how close repeated results are to each other, or how many digits are given.

The value π = 3.1399672 is precise (many digits) but not accurate (wrong from the third decimal).

If X is the true value and x the calculated one:

$$
E_A=|X-x|,\qquad E_R=\frac{|X-x|}{|X|},\qquad E_P=100\,E_R\ \%
$$

These are the **absolute**, the **relative** and the **percentage** error. For π ≈ 22/7 the absolute error is 0.00126 and the percentage error 0.040 %.

## 2. Significant figures

The digits that carry information are **significant figures**. Zeros in front only fix the decimal point: 0.00340 has three significant figures (3, 4, 0). A number that is correct to n significant figures has a relative error of at most

$$
E_R\le\tfrac12\times10^{\,1-n}
$$

## 3. The types of errors

| Error | Where it comes from | How to make it small |
|---|---|---|
| **Inherent error** | the data themselves: readings have errors, constants are known to a few digits | better measurement |
| **Rounding error** | the computer keeps a fixed number of digits | more digits, a better order of the calculation |
| **Truncation error** | an endless process is stopped: a series after some terms, a derivative with a finite h | more terms, a smaller step, a better formula |

Mistakes (a wrong formula, a wrong line of code) are not errors in this sense. They must be removed, not estimated.

> **SRK's tip:** Truncation error belongs to the **method**. Rounding error belongs to the **machine**.

### Rounding in Python

A `float` has 53 binary digits, about 16 decimal digits. Most decimal fractions cannot be stored exactly.

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 1e-9)   # the right way to compare

import sys
print(sys.float_info.epsilon)        # relative step between two floats near 1
```
```output
0.30000000000000004
False
True
2.220446049250313e-16
```

### Loss of significant figures

If two almost equal numbers are subtracted, the leading digits cancel and only a few good digits remain.

```python
from math import sqrt
x = 1e12
print(sqrt(x + 1) - sqrt(x))               # bad: two nearly equal numbers
print(1 / (sqrt(x + 1) + sqrt(x)))         # good: the same quantity, no subtraction
```
```output
5.00003807246685e-07
4.999999999998749e-07
```

Only the second result is right. In the first one most digits are wrong.

## 4. Truncation error: cos 50° from a Taylor series

The Taylor series of the cosine is (x in **radians**)

$$
\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\frac{x^6}{6!}+\cdots
$$

**Example** (from the model question paper in the syllabus): estimate cos 50° with 4 terms.

x = 50 × π/180 = 0.872665 rad. Then

$$
\cos x\approx1-0.380772+0.024165-0.000613=0.642779
$$

The exact value is 0.642788. For such an alternating series with decreasing terms, the error is smaller than the **first term that is left out**: $x^8/8!=8.34\times10^{-6}$. The real error is $8.27\times10^{-6}$.

[[sim:n3taylor]]

**What to notice**

- With 4 terms and 15 digits the truncation error rules. Take 8 terms and it disappears.
- Now keep only 4 digits. From some point on, more terms do not help. The rest is rounding error.
- At 360° you need many more terms, and the large terms cancel. For a good program use cos(x − 360°) = cos x first.

```python
from math import radians, cos
x = radians(50)
term, total = 1.0, 1.0
for k in range(1, 7):
    term = -term * x * x / ((2*k - 1) * (2*k))
    total = total + term
    print(f"{k + 1} terms: {total:.9f}   error {total - cos(x):+.1e}")
```
```output
2 terms: 0.619228225   error -2.4e-02
3 terms: 0.643392749   error +6.1e-04
4 terms: 0.642779338   error -8.3e-06
5 terms: 0.642787680   error +7.0e-08
6 terms: 0.642787609   error -4.1e-10
7 terms: 0.642787610   error +1.7e-12
```

## 5. Errors grow in a calculation

If $u=f(x,y)$ and x and y have the errors Δx and Δy, then to first order

$$
\Delta u\approx\left|\frac{\partial f}{\partial x}\right|\Delta x+\left|\frac{\partial f}{\partial y}\right|\Delta y
$$

In a **sum or difference** the absolute errors add. In a **product or quotient** the relative errors add. This is the same rule that you use in the laboratory.

**Example.** g = 4π²L/T² with L = 1.000 ± 0.001 m and T = 2.01 ± 0.01 s. The relative error is 0.001 + 2 × 0.005 = 0.011. So g = 9.77 ± 0.11 m/s². There is no sense in printing g = 9.771638.

## 6. Summary

> **Summary:** Accuracy means closeness to the true value. Inherent errors come from the data, rounding errors from the finite number of digits, truncation errors from stopping an endless process. Avoid the subtraction of nearly equal numbers, and never give more digits than the data deserve.
