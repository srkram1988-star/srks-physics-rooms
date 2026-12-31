---
title: "Dictionary"
date: 2026-12-31
order: 11
unit: 5
---

In a list you find a value by its place. In a **dictionary** you find it by its **key**, as you find a meaning by a word. The elements are pairs, `key: value`.

## 1. Making a dictionary

```
dict_name = {key1: value1, key2: value2, ...}
```

```python
density = {"water": 1000, "ice": 917, "mercury": 13534}
print(density)
print(density["mercury"])
print(len(density))
```
```output
{'water': 1000, 'ice': 917, 'mercury': 13534}
13534
3
```

- **Values** can be of any type and may occur more than once.
- **Keys** occur only once, and they must be immutable: numbers, strings or tuples.

There are other ways to make one:

```python
print(dict([(1, "English"), (2, "Malayalam")]))    # from pairs
print(dict(name="Alan", age=20))                   # from names
print(dict(zip(["m", "v"], [2.0, 3.5])))           # from two lists
squares = {n: n**2 for n in range(1, 5)}           # comprehension
print(squares)
print({})                                          # empty dictionary
```
```output
{1: 'English', 2: 'Malayalam'}
{'name': 'Alan', 'age': 20}
{'m': 2.0, 'v': 3.5}
{1: 1, 2: 4, 3: 9, 4: 16}
{}
```

## 2. Adding and changing

`d[key] = value` adds a new pair. If the key exists already, its value is replaced.

```python
marks = {}
marks["Physics"] = 88
marks["Chemistry"] = 79
marks["Mathematics"] = 92
print(marks)
marks["Chemistry"] = 84          # the old value is replaced
marks.update({"English": 75, "Physics": 90})
print(marks)
```
```output
{'Physics': 88, 'Chemistry': 79, 'Mathematics': 92}
{'Physics': 90, 'Chemistry': 84, 'Mathematics': 92, 'English': 75}
```

> Older notes call a dictionary “unordered”. Since Python 3.7 it keeps the pairs in the order in which you entered them. It still has no index: `marks[0]` looks for the **key** 0.

## 3. Reading a value: [ ] or get()

```python
marks = {"Physics": 90, "Chemistry": 84}
print(marks.get("Physics"))
print(marks.get("Biology"))          # None, no error
print(marks.get("Biology", 0))       # a value of your choice
print(marks["Biology"])              # KeyError
```

## 4. Removing

```python
d = {1: "Python", 2: "Java", 3: "C", 4: "C++"}
x = d.pop(4)            # removes the key 4 and gives its value
print(x, d)
last = d.popitem()      # removes the pair entered last
print(last, d)
del d[1]
print(d)
d.clear()
print(d)
```
```output
C++ {1: 'Python', 2: 'Java', 3: 'C'}
(3, 'C') {1: 'Python', 2: 'Java'}
{2: 'Java'}
{}
```

## 5. The methods in one table

| Method | What it does |
|---|---|
| `d.keys()` | all keys |
| `d.values()` | all values |
| `d.items()` | all pairs, as tuples |
| `d.get(k)` | value of the key k, or `None` |
| `d.update(d2)` | adds the pairs of d2 |
| `d.pop(k)` | removes the key k and gives its value |
| `d.popitem()` | removes the last pair |
| `d.copy()` | a copy |
| `d.clear()` | removes everything |

```python
d = {1: "Python", 2: "Java", 3: "C"}
print(d.keys())
print(d.values())
print(d.items())
print(2 in d, "Java" in d)      # in looks at the keys
e = d | {4: "Julia"}            # join two dictionaries (Python 3.9)
print(e)
```
```output
dict_keys([1, 2, 3])
dict_values(['Python', 'Java', 'C'])
dict_items([(1, 'Python'), (2, 'Java'), (3, 'C')])
True False
{1: 'Python', 2: 'Java', 3: 'C', 4: 'Julia'}
```

## 6. Going through a dictionary

```python
g = {"Moon": 1.62, "Mars": 3.71, "Earth": 9.81, "Jupiter": 24.79}
m = 60
for planet, value in g.items():
    print(f"{planet:8s} g = {value:5.2f} m/s²   weight = {m*value:7.1f} N")
```
```output
Moon     g =  1.62 m/s²   weight =    97.2 N
Mars     g =  3.71 m/s²   weight =   222.6 N
Earth    g =  9.81 m/s²   weight =   588.6 N
Jupiter  g = 24.79 m/s²   weight =  1487.4 N
```

## 7. A dictionary in a dictionary

```python
students = {
    101: {"name": "Alan", "marks": [85, 78, 90]},
    102: {"name": "Meera", "marks": [92, 88, 95]},
}
print(students[102]["name"])
print(students[102]["marks"][0])
for roll, s in students.items():
    print(roll, s["name"], sum(s["marks"]) / 3)
```
```output
Meera
92
101 Alan 84.33333333333333
102 Meera 91.66666666666667
```

### Counting with a dictionary

```python
count = {}
for ch in "mississippi":
    count[ch] = count.get(ch, 0) + 1
print(count)
```
```output
{'m': 1, 'i': 4, 's': 4, 'p': 2}
```

Go through it **step by step** and watch the dictionary grow.

## 8. Write your own code

[[sim:pylab t=11]]

## 9. Summary

> **Summary:** A dictionary keeps pairs `key: value`. Keys are unique and immutable. `d[key]` reads or writes a value, and `d.get(key)` reads it without an error. `keys()`, `values()` and `items()` give the parts. The pairs stay in the order of entry.
