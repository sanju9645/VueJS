# 01 — Your first Vue page (CDN)

## What you need in the HTML file

1. A line that **loads Vue** (like loading jQuery, but it’s Vue).
2. A **box in the page** (usually a `<div>`) that Vue will **own**.
3. A short **script** that says: *what data to show* and *what buttons do*.

That’s it.

---

## Step 1 — Load Vue from the internet (CDN)

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
```

After this runs, the browser creates a global object called **`Vue`**. Think of it as **the Vue toolbox** sitting on `window`, ready to use.

You are **not** installing Node or npm for this lesson.

---

## Step 2 — Pick one “box” on the page

Example:

```html
<div id="app">
  <!-- Vue will control everything inside here -->
</div>
```

**Why an id?** So you can point to it clearly. The name `app` is just a habit; it could be `shop-cart` or `weather-widget`.

**Important:** Only put inside this div what **this** Vue app should manage. You can leave the rest of the page as normal HTML.

---

## Step 3 — `createApp` = “start one Vue app”

```js
const { createApp } = Vue;

createApp({
  // configuration goes here — see below
}).mount('#app');
```

**In plain words:**

- **`createApp({ ... })`** — “I’m starting **one** Vue-powered mini-app with these rules.”
- **`mount('#app')`** — “**Connect** that mini-app to the element that matches this CSS selector.”

### What does `mount('#app')` actually do?

`#app` means: **the element whose `id` is `app`** (your `<div id="app">`).

**Mount** means: Vue **takes over** that div. It reads the HTML inside it as a **template**, wires up `{{ }}` and `@click`, and from then on **keeps the screen in sync** with your data.

**Analogy:** the div is an **empty picture frame**. `mount` is **hanging the frame on the wall and putting the picture in** — Vue is the artist that redraws the picture whenever your data changes.

If the selector is wrong (no matching element), Vue has nowhere to attach — always check the `id` matches.

---

## Step 4 — `data()` — “what should the page remember?”

```js
createApp({
  data() {
    return {
      title: 'Vue 3 + CDN',
      message: 'Hello from createApp + mount'
    };
  }
}).mount('#app');
```

**In plain words:**

- Whatever you put in the **`return { ... }`** object is your app’s **memory**: labels, text, counters, on/off flags, lists, etc.
- In the HTML you show those values with **`{{ message }}`**, **`{{ title }}`**, and so on.

### Why is it a **function** `data()` and not a plain object?

Vue **calls** `data()` when it starts your app. That way **each** app gets its **own fresh copy** of the data — like giving each customer a **new blank form**, not the same stained one everyone shared.

If you only ever mount **one** app on the page, it still has to be a function; that’s the rule Vue expects.

### What does Vue do with that object?

Vue **wraps** those fields so when you change `this.message` in code (or `message` from a button), anything in the template that showed `message` **updates**. You don’t do `document.querySelector(...).textContent = ...` yourself.

---

## Step 5 — `methods` — “what happens when the user does something?”

```js
methods: {
  reverseMessage() {
    this.message = this.message.split('').reverse().join('');
  },
  reset() {
    this.message = 'Hello from createApp + mount';
  }
}
```

**In plain words:**

- These are **functions** your buttons (or other events) can call.
- **`this.message`** means: the `message` field from **`data`** for **this** app.
- In the HTML you write **`@click="reverseMessage"`** instead of `onclick="..."` with manual DOM updates.

---

## Step 6 — `{{ }}` in the HTML

```html
<h1>{{ title }}</h1>
<p>{{ message }}</p>
```

**In plain words:** “Print the current value here.” When `title` or `message` changes, this text **updates automatically**.

---

## Putting it together (mental picture)

1. **Script loads** → `Vue` exists.  
2. **`createApp`** → you define **data** + **methods**.  
3. **`mount('#app')`** → Vue **hooks into** your div and **runs** the template.  
4. User clicks → **method** runs → **data** changes → **screen** updates.

---

## Try it

Open **`index.html`** in this folder in your browser. Change `message` in `data()`, save, refresh — see what happens.

---

## Full `index.html` (copy-paste friendly)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>01 — CDN setup & mounting</title>
  <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; }
    button { margin-right: 0.5rem; margin-top: 0.5rem; }
  </style>
</head>
<body>
  <div id="app">
    <h1>{{ title }}</h1>
    <p>{{ message }}</p>
    <button type="button" @click="reverseMessage">Reverse text</button>
    <button type="button" @click="reset">Reset</button>
  </div>
  <script>
    const { createApp } = Vue;

    createApp({
      data() {
        return {
          title: 'Vue 3 + CDN',
          message: 'Hello from createApp + mount'
        };
      },
      methods: {
        reverseMessage() {
          this.message = this.message.split('').reverse().join('');
        },
        reset() {
          this.message = 'Hello from createApp + mount';
        }
      }
    }).mount('#app');
  </script>
</body>
</html>
```

---

## Next lesson

[`02_v-if`](../02_v-if/v-if.md) — show or hide parts of the page.
