
<script setup>
import { PROFILES } from '../constants/Constants'
defineProps({
  totalEmployees: Number,
  countByProfile: Function,
})

</script>

<template>
  <h3>Summary</h3>
  <p>Total Employees: {{ totalEmployees }}</p>
  <p>Total QA: {{ countByProfile(PROFILES.QA) }}</p>
  <p>Total UI Development: {{ countByProfile(PROFILES.UI) }}</p>
  <p>Total HR: {{ countByProfile(PROFILES.HR) }}</p>
</template>
