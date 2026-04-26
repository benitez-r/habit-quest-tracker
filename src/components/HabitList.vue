<template>
  <div>
    <h2>Habit List</h2>

    <div v-for="habit in store.habits" :key="habit.id">
      <span :style="{ textDecoration: habit.completed ? 'line-through' : 'none' }">
        {{ habit.name }} ({{ habit.xp }} XP)
      </span>

      <button @click="store.toggleHabit(habit.id)">
        {{ habit.completed ? 'Undo' : 'Complete' }}
      </button>

      <button @click="store.deleteHabit(habit.id)">
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { useHabitStore } from '../stores/habitStore'

const store = useHabitStore()
</script>