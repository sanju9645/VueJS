# 03 — `v-for` — lists and iteration

## Syntax

- **Array:** `v-for="item in items"` — also `v-for="(item, index) in items"`
- **Object:** `v-for="(value, key) in object"` — order: value, key (Vue 3)
- **Number:** `v-for="n in 10"` → 1 … 10

## Always use `:key`

```html
<li v-for="item in items" :key="item.id">{{ item.label }}</li>
```

**`:key`** (shorthand for `v-bind:key`) helps Vue track **which row is which** when the list is sorted, filtered, or reordered. Use a **stable unique id** from your data, not the array index, unless the list is static and never reordered.

**Why not always `index`?** If you insert/remove at the start, indexes shift and Vue may reuse wrong DOM nodes → bugs with inputs, animations, state.

## `v-for` with `v-if`

**Avoid `v-if` on the same element as `v-for`** — `v-if` has higher priority and the loop variable may not exist where you expect.

**Do this instead:**

```html
<template v-for="item in items" :key="item.id">
  <li v-if="item.active">{{ item.name }}</li>
</template>
```

Or filter in `computed` and only `v-for` the filtered list.

## Mutating arrays

Vue 3’s reactivity wraps arrays so **mutating methods** (`push`, `pop`, `splice`, …) trigger updates. Replacing the whole array (`this.items = [...]`) also works.

## Try it

Open **`index.html`**: array list with keys, object iteration, numbered `v-for`, and the recommended `v-for` + `v-if` pattern.

## Source

The runnable code lives in **`index.html`** in this folder.
