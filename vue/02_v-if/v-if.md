# 02 — `v-if`, `v-else-if`, `v-else`, and `v-show`

## What `v-if` does

`v-if="expression"` **conditionally renders** a block: if the expression is **falsy**, the element is **not in the DOM** at all. If it becomes truthy later, Vue **creates** the element and runs any lifecycle hooks (e.g. child components mount).

Use when:

- The block is expensive (heavy subtree, charts, big lists).
- You want teardown when hidden (listeners, timers cleaned up with unmount).

## `v-else-if` and `v-else`

These must **immediately follow** a `v-if` (or another `v-else-if`) **sibling** — no other elements in between. Vue treats them as one chain.

## `v-show`

`v-show="expression"` toggles CSS **`display: none`**. The element **stays in the DOM**.

Use when:

- You toggle visibility **often** (tabs, hover panels).
- Showing/hiding is cheap and you do not need to destroy children.

**Rule of thumb:** frequent toggle → `v-show`; rare toggle or need full teardown → `v-if`.

## `<template>` wrapper

To conditionally render **multiple nodes** without an extra DOM wrapper, use:

```html
<template v-if="ok">
  <p>A</p>
  <p>B</p>
</template>
```

`<template>` does not render as an element in the final DOM.

## Keys when switching `v-if` branches

If two branches use the **same element type** (e.g. two `<input>`), add **`key`** so Vue knows they are different instances and does not reuse the wrong DOM state.

## Try it

Open **`index.html`** and use the buttons to see `v-if` chains, `v-show`, and a keyed toggle.

## Full `index.html` source

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>02 — v-if, v-else, v-show</title>
  <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 42rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.5; }
    section { margin: 1.5rem 0; padding: 1rem; border: 1px solid #ccc; border-radius: 8px; }
    button { margin: 0.25rem 0.5rem 0.25rem 0; }
    .box { padding: 0.75rem; background: #f0f7ff; margin-top: 0.5rem; }
    .muted { color: #666; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div id="app">
    <h1>v-if / v-else-if / v-else / v-show</h1>

    <section>
      <h2>1. v-if / v-else-if / v-else chain</h2>
      <p class="muted">Only one branch exists in the DOM at a time.</p>
      <button type="button" @click="score = 0">0</button>
      <button type="button" @click="score = 55">55</button>
      <button type="button" @click="score = 80">80</button>
      <p>Score: <strong>{{ score }}</strong></p>
      <p v-if="score < 50">Grade: <em>Needs work</em></p>
      <p v-else-if="score < 75">Grade: <em>Pass</em></p>
      <p v-else>Grade: <em>Excellent</em></p>
    </section>

    <section>
      <h2>2. v-if on &lt;template&gt;</h2>
      <label><input type="checkbox" v-model="showBoth"> Show both lines</label>
      <template v-if="showBoth">
        <p class="box">Line A (only in DOM when checked)</p>
        <p class="box">Line B</p>
      </template>
    </section>

    <section>
      <h2>3. v-show (element stays in DOM)</h2>
      <button type="button" @click="visible = !visible">Toggle v-show</button>
      <p v-show="visible" class="box">I am hidden with display:none, not removed.</p>
      <p class="muted">Inspect DevTools → this &lt;p&gt; is always present when you’ve toggled at least once after load.</p>
    </section>

    <section>
      <h2>4. key — reset input when switching type</h2>
      <button type="button" @click="loginType = 'email'">Email login</button>
      <button type="button" @click="loginType = 'phone'">Phone login</button>
      <p>Active: <code>{{ loginType }}</code></p>
      <template v-if="loginType === 'email'">
        <label>Email <input key="email" type="email" placeholder="you@example.com"></label>
      </template>
      <template v-else>
        <label>Phone <input key="phone" type="tel" placeholder="+1…"></label>
      </template>
      <p class="muted">Without <code>key</code>, Vue might reuse the same input element and keep old text.</p>
    </section>
  </div>
  <script>
    const { createApp } = Vue;

    createApp({
      data() {
        return {
          score: 55,
          showBoth: true,
          visible: true,
          loginType: 'email'
        };
      }
    }).mount('#app');
  </script>
</body>
</html>
```

Save as **`index.html`** next to this file to run locally.
