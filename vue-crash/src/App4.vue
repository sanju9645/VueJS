// Lifecycle Methods

<script setup>
  import { ref, onMounted } from 'vue'

  const new_name = 'John Smith'
  const new_status = ref(true)
  const new_role = 'user'
  const new_tasks = ref(['Task 1', 'Task 2', 'Task 3'])
  const new_newTask = ref('')
  const new_newTaskUsingForm = ref('')
  const new_todos = ref([])
  
  const newToggleStatus = () => {
    new_status.value = !new_status.value
  }

  const newAddTask = () => {
    new_tasks.value.push(new_newTask.value)
    new_newTask.value = ''
  }

  const newAddTaskUsingForm = () => {
    if (new_newTaskUsingForm.value.trim() !== '') {
      new_tasks.value.push(new_newTaskUsingForm.value)
      new_newTaskUsingForm.value = ''
    }
  }

  const newDeleteTask = (task) => {
    new_tasks.value = new_tasks.value.filter(t => t !== task)
  }

  const newDeleteTaskUsingIndex = (index) => {
    new_tasks.value.splice(index, 1)
  }

  onMounted(async() => {
    console.log('Component mounted')
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos')
      const data = await res.json()
      new_tasks.value = data.map(todo => todo.title).slice(0, 10)
    } catch (error) {
      console.log(error)
    }
  })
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
    <li v-for="(task, index) in new_tasks" :key="task">
      <span>{{ task }}</span>
      <button @click="newDeleteTask(task)">Delete</button>
      <button @click="newDeleteTaskUsingIndex(index)">Delete using index</button>
    </li>
  </ul>
  <input type="text" v-model="new_newTask" placeholder="Add a task">
  <button @click="newAddTask">Add Task</button>

  <br/>
  <br/>

  <form @submit.prevent="newAddTaskUsingForm">
    <label for="new_newTask">Add a task</label>
    <input type="text" v-model="new_newTaskUsingForm" placeholder="Add a task">
    <button type="submit">Add Task</button>
  </form>

  <br/>
  <br/>

  <button v-on:click="newToggleStatus">Toggle Status</button>

</template>

<style scoped></style>
