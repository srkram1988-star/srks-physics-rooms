---
title: "Pickling"
date: 2026-12-31
order: 16
unit: 7
---

## 1. The problem

If you write a dictionary to a text file, only its text is stored. When you read it back, it is a string and no longer a dictionary.

```python
marks = {"Alan": 85, "Meera": 92}
with open("marks.txt", "w") as f:
    f.write(str(marks))
with open("marks.txt") as f:
    x = f.read()
print(type(x))
print(x["Alan"])
```

## 2. The solution: the pickle module

**Pickling** changes a Python object into a chain of **bytes** that can be stored. The object can be a list, a dictionary, a tuple, a set or a nested structure. **Unpickling** makes the object again from the bytes. Other words for the same thing are **serialization** and **deserialization**.

![Pickling turns an object into bytes in a file with dump, unpickling turns the bytes back into the same object with load](img/py-pickle.svg)

| Function | What it does |
|---|---|
| `pickle.dump(obj, f)` | object → **file** |
| `pickle.load(f)` | file → object |
| `pickle.dumps(obj)` | object → bytes in the memory |
| `pickle.loads(b)` | bytes → object |

The `s` in `dumps` and `loads` stands for “string”, here a string of bytes.

## 3. Pickling: writing

```python
import pickle

mylist = ["a", "b", 12, 45.089, [1, 2, 3]]
with open("datafile.pkl", "wb") as f:
    pickle.dump(mylist, f)
print("saved")
```
```output
saved
```

The mode is **`'wb'`**: write **binary**. Pickle writes bytes, not text. Open the list of files under the output: you cannot read this file with your eyes.

## 4. Unpickling: reading

```python
import pickle

marks = {"Alan": 85, "Meera": 92}
with open("marks.pkl", "wb") as f:
    pickle.dump(marks, f)

with open("marks.pkl", "rb") as f:
    x = pickle.load(f)
print(x)
print(type(x))
print(x["Alan"])
print("Same content:", x == marks, " Same object:", x is marks)
```
```output
{'Alan': 85, 'Meera': 92}
<class 'dict'>
85
Same content: True  Same object: False
```

The mode for reading is **`'rb'`**. The dictionary is a dictionary again, with its keys and values.

## 5. Several objects in one file

Each `dump` adds one object. `load` gives them back in the same order.

```python
import pickle

with open("run1.pkl", "wb") as f:
    pickle.dump("Simple pendulum", f)
    pickle.dump([0.5, 1.0, 1.5], f)
    pickle.dump({"g": 9.8}, f)

with open("run1.pkl", "rb") as f:
    title = pickle.load(f)
    lengths = pickle.load(f)
    const = pickle.load(f)
print(title, lengths, const["g"])
```
```output
Simple pendulum [0.5, 1.0, 1.5] 9.8
```

## 6. dumps and loads

```python
import pickle
b = pickle.dumps([1, 2, 3])
print(type(b), len(b), "bytes")
print(pickle.loads(b))
```
```output
<class 'bytes'> 22 bytes
[1, 2, 3]
```

## 7. A typical mistake

```python
import pickle
with open("data.pkl", "w") as f:
    pickle.dump([1, 2, 3], f)
```

The mode is `'w'` instead of `'wb'`. Read the message and correct the program.

## 8. Text file or pickle?

| | Text file | Pickle file |
|---|---|---|
| Can be read by people | yes | no |
| Can be read by other programs | yes | only by Python |
| Keeps the type of the data | no | yes |
| Mode | `'w'`, `'r'` | `'wb'`, `'rb'` |

> Never unpickle a file from a person or website that you do not trust. `pickle.load()` can run hidden commands. To exchange data with other people use a text format such as CSV or JSON.

```python
import json
text = json.dumps({"g": 9.8, "runs": [1, 2, 3]})
print(text)
print(json.loads(text)["runs"])
```
```output
{"g": 9.8, "runs": [1, 2, 3]}
[1, 2, 3]
```

## 9. Write your own code

[[sim:pylab t=16]]

## 10. Summary

> **Summary:** Pickling changes an object into bytes, unpickling brings it back with its type and structure. `pickle.dump(obj, f)` needs the mode `'wb'`, `pickle.load(f)` needs `'rb'`. `dumps` and `loads` do the same without a file. Load only files that you trust.
