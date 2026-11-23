<!-- <script setup lang="ts">
import EmployeeForm from './views/EmployeeForm.vue'
</script>

<template>
  <main>
    <EmployeeForm />
  </main>
</template> -->

<template>
  <div>
    <h1>Welcome to My First Vue Project</h1>

    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/employee-form">Employee Form</router-link> |
      <router-link to="/employees">Employees</router-link> |
      <router-link to="/about">About</router-link>
    </nav>

    <hr />

    <router-view />
  </div>
</template>

<style>
nav {
  padding: 10px;
}

nav a {
  margin-right: 15px;
  text-decoration: none;
  color: blue;
}

.router-link-active {
  font-weight: bold;
  color: red;
}
</style>