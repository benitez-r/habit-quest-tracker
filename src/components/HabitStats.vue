<template>
  <div>
    <h2>Stats</h2>

    <p>Total Habits: {{ store.habits.length }}</p>
    <p>Completed: {{ store.completedHabits.length }}</p>
    <p>Total XP: {{ store.totalXP }}</p>
    <p>Level: {{ store.level }}</p>
  </div>
</template>

<script setup>
import { useHabitStore } from '../stores/habitStore'

const store = useHabitStore()
</script>