# 04 — `v-model` — tying inputs to your data

## What is `v-model` *for*?

Most pages need **forms**: text fields, checkboxes, dropdowns. You want that user input to **live in your JavaScript** (so you can validate it, send it to a server, show it elsewhere on the page, etc.).

**Without Vue**, you usually:

1. Give the input an `id`,  
2. Listen for `input` or `change`,  
3. Read `element.value` into a variable,  
4. When your variable changes elsewhere, **manually** set `element.value` again so the box matches.

That’s a lot of glue, and it’s easy for the **screen** and your **variable** to get out of sync.

**`v-model`’s purpose:** create **one clear rule**: *this input and this data field are the same information*. You change either side; Vue keeps **both** aligned.

---

## What does “two-way binding” mean?

Think of **two directions** of updates:

| Direction | What happens |
|-----------|----------------|
| **Data → control** | Your `data` changes (e.g. after a button or API). The input **shows** the new value without you touching the DOM. |
| **Control → data** | The user types or checks something. Your `data` **updates** automatically — no `addEventListener` + `value` reading for that field. |

So `v-model` **establishes a live link** between:

- a **property** in your app’s state (e.g. `email`, `agree`, `plan`), and  
- a **native form control** (`<input>`, `<textarea>`, `<select>`, etc.).

**One-way display** (lesson 01) is `{{ email }}` — the user only *sees* the value. **`v-model`** is for when the user is supposed to **edit** that value through the control.

**Analogy:** your data field is the **master copy** on a clipboard, and the input is the **form on the desk**. `v-model` is the assistant that **always copies** clipboard ↔ form so they never disagree.

---

## What Vue is actually doing (big picture)

On a plain text input, `v-model` is roughly like combining:

- setting the input’s **value** from your data (so the box shows the right text), and  
- listening for **input** events and writing back into your data (so typing updates your variable).

You don’t write that wiring yourself; Vue picks the right events and attributes for **checkboxes, radios, selects**, etc., so each control type stays in sync the right way.

*(If you build **custom components** later, Vue 3 uses `modelValue` / `update:modelValue` for the same idea. This lesson uses **built-in HTML** only.)*

---

## Control types (quick reference)

- **Input / textarea:** the text in the box ↔ your string (or number with `.number`).  
- **Single checkbox:** checked or not ↔ a **boolean** (`true` / `false`).  
- **Several checkboxes, one array:** each option’s `value` is added or removed from an **array**.  
- **Radio group:** the chosen option’s `value` ↔ **one** field (string/number).  
- **`<select>`:** the chosen option(s) ↔ one value or an **array** if `multiple`.

---

## Modifiers

| Modifier | Effect |
|----------|--------|
| `.lazy` | Update data on **blur/change**, not on every keystroke (good for heavy work or “done typing” moments). |
| `.number` | Store a **number** when the user types in a numeric field. |
| `.trim` | Remove leading/trailing spaces when syncing from the input. |

You can chain: `v-model.trim.lazy="text"`.

---

## Checkbox group

Each checkbox needs a **`value="..."`** so Vue knows **which string** to push into or remove from the array.

## Multi-select

Put **`multiple`** on `<select>` and bind `v-model` to an **array**.

---

## Try it

Open **`index.html`** — text, number, lazy, checkbox, radio, checkbox group, and `<select>`.

## Source

Runnable code: **`index.html`**.
