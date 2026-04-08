# 08 — `watch` and `watchEffect`

## When to use watchers

Use **watch** when you need to **react to data changes** with **side effects**:

- API calls when an id changes  
- syncing to `localStorage`  
- logging / analytics  
- non-declarative bridges to non-Vue code  

If you can express output purely from other state, prefer **`computed`** instead.

## `watch` (Options API)

```js
watch: {
  question(newVal, oldVal) { /* ... */ },
  // deep object watching
  options: { handler() { }, deep: true },
  // run once on mount
  start: { handler() { }, immediate: true }
}
```

## `watchEffect` (Vue 3)

Runs **immediately** and re-runs when any reactive dependency used inside changes. Good for quick prototypes; **`watch`** is clearer when you care about specific sources.

## CDN + Composition API

`watch` / `watchEffect` from `Vue` work inside `setup()` — see lesson **10**.

## Try it

**`index.html`** — watch a search string (simulated fetch), watch `count` with `immediate`.

## Source

**`index.html`**
