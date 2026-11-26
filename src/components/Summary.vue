
<script setup>
import { PROFILES } from '../constants/Constants'
defineProps({
  totalEmployees: Number,
  countByProfile: Function,
})


</script>

<template>
  <h3 class="summary-h3">Summary</h3>
  <p class="summary-form-label">Total Employees: <b>{{ totalEmployees }}</b></p>
  <p class="summary-form-label">Total QA: <b>{{ countByProfile(PROFILES.QA) }}</b></p>
  <p class="summary-form-label">Total UI Development: <b>{{ countByProfile(PROFILES.UI) }}</b></p>
  <p class="summary-form-label">Total HR: <b>{{ countByProfile(PROFILES.HR) }}</b></p>
</template>
