# 09 — Template refs (`ref` attribute and `$refs`) — in simple words

## First: what problem does `ref` solve?

Most of the time in Vue, you **don’t touch the DOM directly**. You change data, and Vue updates the HTML.

But sometimes you *must* touch a real DOM element, like:

- **Focus** an input when a modal opens
- **Scroll** to a message after it appears
- **Measure** an element’s size (width/height)
- **Give a DOM node** to a non-Vue library (datepicker, chart, etc.)

Template `ref` exists for exactly these “I need the actual element” situations.

## Two different “refs” in Vue (don’t mix them)

- **Template `ref="name"`** (this lesson): a label you put on an element in HTML so Vue can hand you the DOM element later.
- **Composition `ref()`** (lesson 10): a reactive value wrapper (used in JS logic).

Same word, different meaning.

## What does `ref="emailEl"` actually do?

When Vue renders the page, it builds a small lookup table called **`$refs`**.

So this:

```html
<input ref="emailEl" type="email">
```

means: “Vue, please remember this element under the name `emailEl`.”

Later (in your Vue code), you can do:

```js
this.$refs.emailEl // → the real <input> DOM element
```

## When can you use `this.$refs`?

Only **after** Vue has rendered the element.

Beginner rule:

- If you need `$refs` right after changing something, use **`this.$nextTick(...)`**.
- If you need `$refs` when the app first loads, use **`mounted()`** (or a click handler).

Why? Because Vue updates the DOM **a moment later**. `$nextTick` means: “wait until the DOM is updated, then run this.”

## Real-world examples (what you’d do with refs)

### 1) Focus an input (common)

You click “Add user” and want the cursor already in the email field:

```html
<input ref="emailEl" type="email" v-model="email">
<button @click="focusEmail">Focus</button>
```

```js
focusEmail() {
  this.$nextTick(() => {
    this.$refs.emailEl.focus();
  });
}
```

### 2) Scroll to an element

Useful for “Jump to error” or “Scroll to newest message”:

```js
this.$refs.bottomEl.scrollIntoView({ behavior: 'smooth' });
```

### 3) Measure an element

For example, you want to know how wide a card is:

```js
const width = this.$refs.cardEl.getBoundingClientRect().width;
```

## Refs inside `v-for` (lists)

If you put the same `ref` name on many rows, you now have **many elements**.

The easiest beginner-friendly pattern in Vue 3 is a **function ref**:

```html
<li v-for="n in 3" :key="n" :ref="el => setItemRef(el, n)">Row {{ n }}</li>
```

```js
setItemRef(el, n) {
  if (el) this.rowEls[n] = el;
}
```

Now `this.rowEls[2]` is the DOM element for row 2.

## When NOT to use refs

If your goal is something Vue already does well declaratively, don’t reach for refs:

- Don’t use refs to “show/hide” (use `v-if` / `v-show`)
- Don’t use refs to read input values (use `v-model`)
- Don’t use refs to change text (use `{{ }}` / computed)

Use refs only when you truly need the **real DOM element**.

## Try it

Open **`index.html`** in this folder. It shows:

- focusing an input via `$refs`
- reading `.value` from a DOM element
- collecting refs from a `v-for` list with a function ref

## Source

Runnable code: **`index.html`**
