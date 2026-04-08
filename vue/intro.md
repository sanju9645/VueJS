# Vue for beginners — start here

## Why use Vue at all?

**Plain HTML** is static: what you write is what shows, until you reload the page.

**Plain JavaScript** can change the page, but you usually write a lot of: “find this element, change its text, hide that div…” by hand. Every new feature means more of that glue code.

**Vue** helps you say: *here is my data (names, counts, on/off flags)* and *here is how the page should look*. When the data changes, **Vue updates the screen for you**. You don’t manually hunt for every DOM node each time.

**Real-life picture:** imagine a scoreboard. In plain JS you’d rewrite digits on the board yourself. In Vue you change the **score number in one place**; the board (your HTML) **stays in sync** automatically.

---

## What is Vue’s core idea? (one sentence)

**You keep state (data) in JavaScript; the template describes the UI; Vue keeps them matched when data changes.**

That matching is called **reactivity** — the UI **reacts** to your data.

---

## How Vue improves on “just HTML + JS”

| Without Vue (typical) | With Vue |
|------------------------|----------|
| You read and write DOM nodes everywhere | You mostly edit **data**; the template updates |
| Same information copied in many places | **One source of truth** for what the user sees |
| Hard to see what depends on what | **Clear link**: `{{ message }}` ↔ `data.message` |
| Big apps become spaghetti | You grow **small, clear pieces** (components — later) |

You can still use Vue **only on part of a page** (one `<div>`), which is perfect for an existing site.

---

## Important words (short)

- **State / data** — the values your app remembers (text, numbers, lists, yes/no).
- **Template** — the HTML (with Vue extras like `{{ }}` and `@click`) that *describes* the UI.
- **Reactive** — when data changes, the parts of the page that use it refresh.
- **Directive** — special HTML attributes Vue understands (`v-if`, `v-for`, `v-model`, …).
- **Component** — a reusable UI + logic bundle (you’ll see this in bigger apps; the CDN lessons start simpler).

---

## How this repo is organized

1. Read this page for **why** and **big picture**.
2. Follow **[`README.md`](README.md)** → lesson **`01_cdn-setup-and-mounting`** for your **first running page** (CDN, no npm).
3. Continue `02`, `03`, … in order; each folder has a **guide (`.md`)** and **`index.html`** you can open in the browser.

---

## Four ways to add Vue (short)

1. **CDN** — one `<script>` tag. Best for **learning**, **small widgets**, or **dropping Vue into an old page**.  
   `https://unpkg.com/vue@3/dist/vue.global.js`
2. **npm + `create vue`** — normal for **new, larger apps**.
3. **Vue CLI** — older tool; **not** the first choice today.
4. **Vite** — fast dev server and build; common for **production** SPAs.

**Official quick start:** https://vuejs.org/guide/quick-start

---

## Tiny CDN example (same idea as lesson 01)

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<div id="app">
  <h1>{{ message }}</h1>
  <button type="button" @click="message = 'Hello Vue'">Change message</button>
</div>
<script>
  const { createApp } = Vue;
  createApp({
    data() {
      return { message: 'Hello World' };
    }
  }).mount('#app');
</script>
```

- **`#app`** — Vue “plugs into” that div.
- **`message`** — lives in `data`; `{{ message }}` shows it; the button changes it and the heading updates **without** you touching the DOM by hand.

---

## Creating a project with npm (not CDN)

```bash
npm create vue@latest vue-crash
```

When prompted, choose **no** for optional extras if you want a **minimal** project.

---

## Vue directives (cheat sheet)

| Directive | In plain English |
|-----------|------------------|
| `v-if` | Show this block **only if** a condition is true (otherwise it’s not in the page). |
| `v-for` | **Repeat** this for each item in a list. |
| `v-model` | **Tie** an input and a data field together (two-way). |
| `v-bind` (`:`) | Set an attribute from data (e.g. dynamic `href`, `class`). |
| `ref` (on an element) | Give a name so script can **reach that element** when needed. |

**Composition API** (`ref`, `setup`, …) is another way to write the same ideas; lesson **10** shows it with the CDN script.

---

## Lifecycle (when stuff runs)

Rough order for beginners:

- **`onMounted`** — the piece is on the page; safe to read DOM or focus an input.
- **`onUnmounted`** — it’s being removed; good place to clean up timers, etc.

(Full list: `onBeforeMount`, `onUpdated`, … — use when you need finer control.)

---

## If you have old notes about `App2.vue` / `App3.vue`

Those are usually **single-file components** (`.vue` files) in an **npm/Vite** project — a different file layout than the CDN lessons. For the same **ideas** with **only a script tag**, use lesson **`10_composition-ref-reactive`**. For `.vue` syntax, use the [official Vue guide](https://vuejs.org/guide/introduction.html).
