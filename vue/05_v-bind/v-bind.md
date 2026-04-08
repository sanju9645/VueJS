# 05 — `v-bind` (`:`) in simple language

## What problem does `v-bind` solve?

Normal HTML attributes are fixed text:

```html
<a href="https://example.com">Link</a>
```

But apps need attributes that change from data:

- link URL from API
- button disabled until form is valid
- class/style based on state

`v-bind` is how you say: **“this attribute should come from Vue data.”**

---

## What `v-bind` actually establishes

It creates a **live connection**:

- **data changes** → HTML attribute updates automatically
- you do not manually call `setAttribute()` every time

So `v-bind` is to **attributes** what `{{ }}` is to **text content**.

---

## Syntax

- Full: `v-bind:href="url"`
- Short: `:href="url"`

The value on the right is a JavaScript expression.

---

## Real use cases

### 1) Dynamic link

```html
<a :href="linkUrl" :title="linkTitle">Open</a>
```

If `linkUrl` changes, the link target changes.

### 2) Disable button until valid

```html
<button :disabled="!canSubmit">Submit</button>
```

If `canSubmit` is false, button is disabled.

### 3) Toggle classes

```html
<p :class="{ active: isActive, warn: isWarn }">Status</p>
```

Class is added/removed based on true/false values.

### 4) Dynamic style

```html
<p :style="{ color: textColor, fontSize: size + 'px' }">Preview</p>
```

Good for values like color pickers and ranges.

---

## Boolean attributes (important)

For attributes like `disabled`, `readonly`, `checked`:

- truthy value → attribute is present
- falsy value → attribute is removed

So `:disabled="x"` is the clean way to control enabled/disabled state.

---

## `v-bind="object"` (spread many attrs at once)

```html
<input v-bind="inputAttrs">
```

If `inputAttrs = { type: 'text', placeholder: 'Name', autocomplete: 'off' }`,
Vue applies all of them to that element.

Useful when you pass many attributes together.

---

## With lists (`v-for`)

You often use `v-bind` with:

- `:key` in loops
- `:class` and `:style` for row state

---

## Try it

Open **`index.html`** in this folder to see:

- dynamic `:href`
- class toggles
- style changes
- `:disabled`
- `v-bind="object"`

## Source

Runnable code: **`index.html`**
