# Four Ways to Add Vue

## 1. CDN Package
```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
```

## 2. npm
```bash
npm create vue@latest
```

## 3. Vue CLI
Vue provides an official CLI for quickly scaffolding single page applications

```bash
npm install -g @vue/cli
vue create <project_name>
```

## 4. Vite 
An opinionated web dev build that serves your code via native ES module imports. Your code is served at lightning fast speed and you get nearly instant hot module replacement.

## When to Use Each Method

- **CDN** - Incorporate Vue into a really old legacy code base or quickly prototype
- **npm** - Recommended approach for building large scale applications with Vue
- **Vue CLI** - Takes only few minutes to get up and running with hot-reload, lint-on-save, and production-ready builds *(This is no longer recommended)*
- **Vite** - Includes features like hot reloading, out of the box TypeScript and an ecosystem of plugins

## Reference
https://vuejs.org/guide/quick-start

Sample Vue app using CDN

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
</head>
<body>
  <div id="app">
    <h1>{{ message }}</h1>
    <button @click="message = 'Hello Vue'">Change Message</button>
    <button @click="clickMe">Change Message Using Method</button>
  </div>
  <script>
    const app = Vue.createApp({
      data() {
        return {
          message: 'Hello World'
        }
      },
      methods: {
        clickMe() {
          this.message = 'Hello Vue Using Method'
        }
      }
    })

    app.mount('#app')
  </script>
</body>
</html>
```

## Creating a Vue App using npm

```bash
npm create vue@latest vue-crash
```

When prompted, select all options as 'no' for a minimal setup.

## Vue Directives

- **v-if** → Conditionally render an element (adds/removes it from DOM).
- **v-for** → Loop through an array/object to render a list of elements.
- **v-model** → Two-way binding between form inputs and component data.
- **v-bind** → Dynamically bind attributes or props to values in data.
- **ref** → Reference a DOM element or component instance for direct access.


## Composition API.
Reffer App2.vue and App3.vue

```vue
<script>
import { ref } from 'vue'

export default {
  setup() {
    const new_name = 'John Smith'
    const new_status = ref(true)
    const new_role = 'user'
    const new_tasks = ref(['Task 1', 'Task 2', 'Task 3'])
    const new_newTask = ref('')

    const newToggleStatus = () => {
      new_status.value = !new_status.value
    }

    const newAddTask = () => {
      new_tasks.value.push(new_newTask.value)
      new_newTask.value = ''
    }

    return {
      new_name, new_status, new_role, new_tasks, new_newTask, newToggleStatus, newAddTask 
    }
  }
}
</script>

<template>
  <h1>{{ new_name }}</h1>
  <p v-if="new_status">User {{ new_name }} is active</p>
  <p v-else>User {{ new_name }} is inactive</p>
  <p v-if="new_role === 'admin'">User {{ new_name }} is an admin</p>
  <p v-else-if="new_role === 'user'">User {{ new_name }} is a user</p>
  <p v-else>User {{ new_name }} is a guest</p>
  <h3>Tasks:</h3>
  <ul>
    <li v-for="task in new_tasks" :key="task">{{ task }}</li>
  </ul>
  <input type="text" v-model="new_newTask" placeholder="Add a task">
  <button @click="newAddTask">Add Task</button>

  <br/>
  <br/>

  <button v-on:click="newToggleStatus">Toggle Status</button>

</template>

<style scoped></style>
```



## Lifecycle Methods

- **onBeforeMount** - Called before mounting begins
- **onMounted** - Called when component is mounted
- **onBeforeUpdate** - Called when reactive data changes and before re-render
- **onUpdated** - Called after re-render
- **onBeforeUnmounted** - Called before the Vue instance is destroyed
- **onUnmounted** - Called after the instance is destroyed
- **onActivated** - Called when a kept-alive component is activated
- **onDeactivated** - Called when a kept-alive component is deactivated
- **onErrorCaptured** - Called when an error is captured from a child component

Reffer App4.vue

===================================