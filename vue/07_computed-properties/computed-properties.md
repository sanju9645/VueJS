# 07 — `computed` in simple language

## What problem does `computed` solve?

You often need values that are **calculated from other values**, like:

- full name from first + last name
- cart total from list of items
- filtered list from search text

You can calculate these in many places, but that becomes repetitive and error-prone.

`computed` gives one central place for these derived values.

---

## What `computed` actually establishes

A computed property is a **read-only formula** (usually) that Vue keeps up to date.

- If its source data changes, computed value updates.
- If source data does not change, Vue reuses previous result (cached).

So you get **clean code** + **automatic updates**.

---

## Real-world mental model

Think of it like Excel:

- cells `A` and `B` are your data
- cell `C` is formula `=A+B`

You edit `A` or `B`, and `C` updates automatically.

`computed` is that formula cell.

---

## `computed` vs `methods`

Both can return calculated values, but use them differently:

- **`computed`**: for values you *display/use as data* in many places.
- **`methods`**: for actions or one-time calculations.

Important difference:

- methods run whenever the template re-renders
- computed values are cached until dependencies change

---

## Basic syntax

```js
computed: {
  fullName() {
    return `${this.first} ${this.last}`.trim();
  }
}
```

Use it in template like normal data:

```html
<p>{{ fullName }}</p>
```

No parentheses in template (`fullName`, not `fullName()`).

---

## Typical use cases

- **Display formatting:** full name, formatted price
- **Totals:** subtotal, tax, grand total
- **Filtering/sorting for UI:** `filteredItems`, `sortedUsers`
- **Flags from state:** `isFormValid`, `hasErrors`

---

## Writable computed (advanced, optional)

You can also define `get` + `set`, mostly for special `v-model` scenarios:

```js
computed: {
  code: {
    get() { return this.prefix + '-' + this.id; },
    set(v) { /* split and update underlying fields */ }
  }
}
```

Beginners can skip this until needed.

---

## How this lesson’s demo uses computed

Open **`index.html`** and check:

- `fullName` from first + last
- `subtotal`, `taxAmount`, `totalWithTax`
- `filteredFruits` from `query` + fruits list

Change inputs and watch computed values update instantly.

## Source

Runnable code: **`index.html`**
