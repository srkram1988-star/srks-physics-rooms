---
title: "Matplotlib: Pie Chart and Histogram"
date: 2026-12-31
order: 25
unit: 9
---

## 1. Pie chart

A **pie chart** shows the parts of a whole. The angle of each part is proportional to its share: 360° × x / sum(x).

```
plt.pie(x, labels=None, colors=None, explode=None, autopct=None, startangle=0, shadow=False)
```

```python
import matplotlib.pyplot as plt
marks = [70, 45, 59, 80]
papers = ["Mechanics", "Mathematics", "Electrodynamics", "Electronics"]
plt.pie(marks, labels=papers)
plt.show()
```
```output
[[fig:py-out-25-1.png]]
```

| Parameter | Meaning |
|---|---|
| **x** | the values |
| **labels** | names of the parts |
| **colors** | list of colours |
| **explode** | how far each part is pulled out, as a fraction of the radius |
| **autopct** | writes the per cent, for example `"%.1f%%"` |
| **startangle** | angle of the first part, in degrees from the x-axis |
| **counterclock** | `False` for clockwise |

```python
import matplotlib.pyplot as plt
gas = ["Nitrogen", "Oxygen", "Argon and others"]
share = [78.1, 20.9, 1.0]
plt.pie(share, labels=gas, autopct="%.1f%%", startangle=90,
        explode=[0, 0.1, 0], colors=["skyblue", "salmon", "gold"])
plt.title("Composition of dry air")
plt.show()
```
```output
[[fig:py-out-25-2.png]]
```

`"%.1f%%"` is the old format with `%`: one decimal, and `%%` for the per cent sign.

## 2. What a histogram shows

A **histogram** shows how often the values of a measurement occur.

1. The range is divided into intervals of equal width, the **bins**.
2. The values in each bin are counted.
3. The **height** of each bar is this number, the **frequency**.

The bars touch, because the bins follow one another without a gap. A bin contains its left end but not its right end: 20 to 30 means 20 ≤ x < 30. Only the last bin contains both.

### An example by hand

100 students, bins of 10 marks:

| Marks | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 | 60–70 | 70–80 | 80–90 | 90–100 |
|---|---|---|---|---|---|---|---|---|---|---|
| Frequency | 2 | 6 | 11 | 17 | 23 | 18 | 12 | 6 | 3 | 2 |
| Cumulative | 2 | 8 | 19 | 36 | 59 | 77 | 89 | 95 | 98 | 100 |

The **relative frequency** is the frequency divided by the total: for 40–50 it is 23/100 = 0.23. The **cumulative frequency** is the sum up to this bin: 59 students have less than 50 marks.

## 3. The hist() function

```
plt.hist(x, bins=10, range=None, density=False, color=None, edgecolor=None)
```

| Parameter | Meaning |
|---|---|
| **x** | the data |
| **bins** | number of bins, or a list with their edges |
| **range** | lowest and highest value |
| **density** | `True`: the total area becomes 1 |
| **cumulative** | `True`: cumulative frequency |
| **edgecolor** | colour of the borders; makes the bars visible |

```python
import numpy as np
import matplotlib.pyplot as plt
marks = [55, 67, 45, 89, 90, 76, 33, 48, 59, 62, 71, 85, 95, 40, 52,
         61, 74, 88, 30, 20, 66, 78, 57, 63, 44, 58, 49, 69, 53, 64]
bins = np.arange(0, 101, 10)
plt.hist(marks, bins=bins, color="skyblue", edgecolor="black")
plt.xlabel("Marks")
plt.ylabel("Number of students")
plt.title("Histogram of marks")
plt.xticks(bins)
plt.show()
```
```output
[[fig:py-out-25-3.png]]
```

`np.histogram()` gives the numbers without a drawing:

```python
import numpy as np
marks = [55, 67, 45, 89, 90, 76, 33, 48, 59, 62]
counts, edges = np.histogram(marks, bins=np.arange(0, 101, 20))
for i in range(len(counts)):
    print(f"{edges[i]:3d} to {edges[i+1]:3d}: {counts[i]} students")
```
```output
  0 to  20: 0 students
 20 to  40: 1 students
 40 to  60: 4 students
 60 to  80: 3 students
 80 to 100: 2 students
```

## 4. Errors of measurement

If you measure the same thing very often, the histogram has the shape of a bell, the **normal distribution**. Here 1000 readings of g are simulated.

```python
import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng()
g = rng.normal(9.8, 0.05, 1000)
plt.hist(g, bins=30, color="orange", edgecolor="black")
plt.axvline(g.mean(), color="blue", linestyle="--", label=f"mean = {g.mean():.3f}")
plt.xlabel("g (m/s²)")
plt.ylabel("Frequency")
plt.legend()
plt.show()
```
```output
[[fig:py-out-25-5.png]]
```

Change the number of bins to 5 and then to 200. Too few bins hide the shape, too many make it ragged.

> A histogram is not a bar chart. The x-axis of a histogram is a scale of numbers. In a bar chart, `plt.bar()`, it carries names, and there are gaps between the bars.

## 5. Write your own code

[[sim:pylab t=25]]

## 6. Summary

> **Summary:** `plt.pie(x, labels=..., autopct="%.1f%%")` shows the parts of a whole. `plt.hist(x, bins=...)` counts how many values lie in each bin. A bin contains its left end but not its right end, except the last one. `density=True` makes the total area equal to 1.
