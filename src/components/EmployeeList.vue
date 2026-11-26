
<script setup>
import { useEmployeeStore } from '../stores/employeeStore.js'
import Summary from './Summary.vue'
import { ref, computed, onMounted } from 'vue'

defineProps({
  employees: {
    type: Array,
    default: () => []
  },
  loading: Boolean,
  error: String,
})

const employeeStore = useEmployeeStore()
const searchText = ref('')
const emit = defineEmits(['delete-employee'])

onMounted(() => {
  employeeStore.fetchEmployees()
})

const filteredEmployees = computed(() => {
  return employeeStore.employees.filter(emp =>
    emp.name.toLowerCase().includes(searchText.value.toLowerCase())
  )
})

const deleteEmployee = async (id) => {
  try {
    await employeeStore.deleteEmployee(id)
  } catch (error) {
    alert(error.message)
  }
}


{/* <EmployeeList
    :employees="filteredEmployees"
    :loading="employeeStore.loading"
    :error="employeeStore.error"
    @delete-employee="deleteEmployee"
  /> */}


</script>

<template>

<h3 class="search-form-label">Search Employee</h3>

    <div class="search-section">
      <input
        v-model="searchText"
        placeholder="Search employee..."
      />
    </div>

  <h3>Employee List</h3>

  <p v-if="employeeStore.loading">Loading employees...</p>
  <p v-if="employeeStore.error">{{ employeeStore.error }}</p>

  <table v-if="!employeeStore.loading">
    <thead>
      <tr>
        <th>Employee Name</th>
        <th>Department</th>
        <th>Salary</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      <tr v-for="emp in filteredEmployees" :key="emp.id">
        <td>{{ emp.name }}</td>
        <td>{{ emp.department }}</td>
        <td>{{ emp.salary }}</td>
        <td>
          <button
            class="button-small"
            @click="deleteEmployee(emp.id)"
          >
            Delete
          </button>
        </td>
      </tr>

      <tr v-if="employeeStore.employees.length === 0">
        <td colspan="4">No employees found.</td>
      </tr>
    </tbody>
  </table>

  <Summary
    :total-employees="employeeStore.totalEmployees"
    :count-by-profile="employeeStore.countByProfile"
  />
</template>
