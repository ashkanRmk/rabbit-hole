# Text and numbers

[Back to the start page](../Overview.md)

In Mina's own words:

> The mark `"` tells Python: this is text, don't work it out, just show it as it is.

## Example

```python
print("120 + 80")
print(120 + 80)
```

In the output:

```
120 + 80
200
```

## Where it went wrong

This line did not add up. It showed the text itself, because all of it stood between `"`:

```python
print("250 + 400 + 125 + 300")
```

Without `"` the answer was 1075.

It goes the other way too: if you take the `"` away from around a text such as Hello Mina, you get a SyntaxError.

## Test yourself

Without running it, say what each line shows:

```python
print("7 + 3")
print(7 + 3)
print("Total: 10")
```

<details>
<summary>Answer</summary>

The first line shows `7 + 3` itself, the second `10` and the third `Total: 10`.

</details>
