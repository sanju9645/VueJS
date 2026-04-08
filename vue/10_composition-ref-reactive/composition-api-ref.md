# 10 — Composition API (CDN) in simple language

## What is Composition API, in one line?

It is a way to write Vue logic by **grouping related code together** (state + function + watcher), instead of splitting everything into big sections like `data`, `methods`, `computed`, `watch`.

You write that logic inside **`setup()`**.

---

## Why should a beginner care?

As features grow, Options API files can become: “my state is at the top, methods in the middle, watchers at bottom.”

Composition API lets you keep one feature in one small block, for example:

- counter state + increment function + computed total
- search text + watch + API call handling
- modal open flag + open/close handlers + escape-key listener

This is easier to read and maintain in bigger apps.

---

## Can we use this without Vite/npm?

Yes. With the CDN build, Vue gives you helpers on `Vue`, like:

- `Vue.ref`
- `Vue.reactive`
- `Vue.computed`
- `Vue.watch`
- `Vue.onMounted`

So you can still practice Composition API in a plain HTML file.

---

## The heart of it: `setup()`

`setup()` runs when Vue creates your app instance.

Inside `setup()` you usually:

1. create reactive state (`ref`, `reactive`)
2. create derived values (`computed`)
3. react to changes (`watch`)
4. create functions (`increment`, `save`, etc.)
5. `return` what the template should use

If you do not return a value, the template cannot see it.

---

## `ref` vs `reactive` (simple rule)

### Use `ref(...)` for one value

Examples:

- number counter
- text input value
- loading true/false

```js
const count = ref(0);
count.value += 1; // in JS
```

In templates, Vue unwraps `.value`, so you can write:

```html
{{ count }}
```

### Use `reactive({...})` for objects

Examples:

- user form (`name`, `age`, `email`)
- filter object (`from`, `to`, `status`)

```js
const user = reactive({ name: 'Lin', age: 30 });
user.age += 1;
```

No `.value` for `reactive` objects.

---

## What does `ref` actually establish?

`ref` creates a **reactive container** for a single value.

Think of it as a box:

- box content is in `.value`
- when content changes, Vue updates any template parts that use it

So this:

```js
const note = ref('');
note.value = 'hello';
```

means “store text in a reactive box.” Any UI using `note` refreshes automatically.

---

## Real-world use cases

- **`ref(false)`** for modal open/closed state
- **`ref('')`** for search input text
- **`ref(null)`** for current selected id
- **`reactive({ ... })`** for a full form object
- **`watch(refValue, ...)`** to trigger API calls when search text changes
- **`onMounted(...)`** to run code after DOM is ready (focus input, start fetch, etc.)

---

## How this lesson’s `index.html` maps to concepts

The example in this folder shows:

- `count` as a `ref` + `increment()`
- `doubled` as a `computed` value
- `user` as a `reactive` object used with `v-model`
- `watch(note, ...)` to react when text changes
- `onMounted(...)` to run after the page is mounted

Open **`index.html`** and change values to see reactivity in action.

---

## Relation to `.vue` files / Vite

Same concepts. Only packaging changes:

- Here: one HTML file + CDN script
- In real projects: `.vue` files with Vite/npm

If you understand this lesson, moving to `<script setup>` is much easier.

## Source

Runnable code: **`index.html`**
