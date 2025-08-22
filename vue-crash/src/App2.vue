// composition api using setup function
// ref can be considerd as useState in react
// ref is a function that returns an object with a value property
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
