<script>
import { ref } from 'vue'

export default {
  data() {
    return {
      name: 'John Doe',
      status: true,
      role: 'admin',
      tasks: ['Task 1', 'Task 2', 'Task 3'],
      newTask: '',
      link: 'https://www.google.com'

    }
  },
  methods: {
    addTask() {
      this.tasks.push(this.newTask)
      this.newTask = ''
    },
    toggleStatus() {
      this.status = !this.status
    }
  }
}
</script>

<template>
  <h1>{{ name }}</h1>
  <p v-if="status">User {{ name }} is active</p>
  <p v-else>User {{ name }} is inactive</p>
  <p v-if="role === 'admin'">User {{ name }} is an admin</p>
  <p v-else-if="role === 'user'">User {{ name }} is a user</p>
  <p v-else>User {{ name }} is a guest</p>
  <button @click="name = 'Jane Doe'">Change Name</button>

  <h3>Tasks:</h3>
  <ul>
    <li v-for="task in tasks" :key="task">{{ task }}</li>
  </ul>
  <input type="text" v-model="newTask" placeholder="Add a task">
  <button @click="addTask">Add Task</button>

  <br/>
  <br/>

  <a v-bind:href="link">Click for Google</a>

  <br/>
  <br/>

  <button v-on:click="toggleStatus">Toggle Status</button>
</template>

<style scoped></style>
