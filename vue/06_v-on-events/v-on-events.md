# 06 — `v-on` (`@`) in simple language

## What problem does `v-on` solve?

Web pages react to user actions:

- click a button
- submit a form
- press Enter
- type in an input

`v-on` is how you tell Vue: **“when this event happens, run this code.”**

Without it, you would write manual `addEventListener(...)` all over the place.

---

## What it establishes

`v-on` connects:

- a **DOM event** (click, submit, keyup, etc.)
- to a **Vue method or expression**

So this:

```html
<button @click="increment">+1</button>
```

means: when the button is clicked, call `increment()`.

---

## Syntax

- Full: `v-on:click="increment"`
- Short: `@click="increment"` (most common)

---

## Two ways to write handlers

### 1) Method name (recommended)

```html
<button @click="increment">+1</button>
```

Clear and easy to debug.

### 2) Inline expression

```html
<button @click="count += 2">+2</button>
```

Good for tiny one-liners only.

If you need the raw browser event in inline form, use `$event`.

---

## Common modifiers (very practical)

Modifiers are shortcuts to common event behavior:

| Modifier | Plain meaning |
|----------|---------------|
| `.prevent` | “Do not do browser default action.” |
| `.stop` | “Do not bubble this event to parent.” |
| `.once` | “Run only the first time.” |
| `.self` | “Run only if the element itself was clicked, not children.” |

### Real examples

- `@submit.prevent` on forms → no full page reload
- `@click.stop` in nested elements → inner click won’t trigger outer click handler

---

## Keyboard and mouse shortcuts

- `@keyup.enter="save"`
- `@keyup.esc="close"`
- `@click.right="openMenu"`

These make intent very readable.

---

## When to use method vs inline

- Use **method** if logic is more than one small operation.
- Use **inline** only for very small actions (`count++`, `open = true`).

---

## Try it

Open **`index.html`** in this folder to see:

- method vs inline
- `$event`
- `.prevent` and `.stop`
- keyboard modifiers (`enter`, `esc`)

## Source

Runnable code: **`index.html`**
