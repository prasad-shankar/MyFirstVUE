
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmployeeStore } from '../stores/employeeStore.js'

import EmployeeInput from '../components/EmployeeInput.vue'
import EmployeeList from '../components/EmployeeList.vue'
import Summary from '../components/Summary.vue'
import './EmployeeForm.css'

const employeeStore = useEmployeeStore()

const searchText = ref('')

const filteredEmployees = computed(() => {
  return employeeStore.employees.filter(emp =>
    emp.name.toLowerCase().includes(searchText.value.toLowerCase())
  )
})

const addEmployee = async (employee) => {
  try {
    await employeeStore.addEmployee(employee)
  } catch (error) {
    alert(error.message)
  }
}

const deleteEmployee = async (id) => {
  try {
    await employeeStore.deleteEmployee(id)
  } catch (error) {
    alert(error.message)
  }
}

onMounted(() => {
  employeeStore.fetchEmployees()
})
</script>

<template>
  <div class="container">
    <h2>Employee Management</h2>

    <EmployeeInput @add-employee="addEmployee" />

    <h3>Search Employee</h3>

    <div class="search-section">
      <input
        v-model="searchText"
        placeholder="Search employee..."
      />
    </div>

    <EmployeeList
      :employees="filteredEmployees"
      :loading="employeeStore.loading"
      :error="employeeStore.error"
      @delete-employee="deleteEmployee"
    />

    <Summary
      :total-employees="employeeStore.totalEmployees"
      :count-by-profile="employeeStore.countByProfile"
    />
  </div>
</template>
