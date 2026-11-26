
<script setup>
import { onMounted } from 'vue'
import { useEmployeeStore } from '../stores/employeeStore.js'

import EmployeeInput from '../components/EmployeeInput.vue'
import Summary from '../components/Summary.vue'
import './EmployeeForm.css'

const employeeStore = useEmployeeStore()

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

    <Summary
      :total-employees="employeeStore.totalEmployees"
      :count-by-profile="employeeStore.countByProfile"
    />
  </div>
</template>
