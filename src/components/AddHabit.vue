<template>
  <div>
    <h2>Add Habit</h2>

    <input v-model="name" placeholder="Habit name" />
    <input v-model="xp" type="number" placeholder="XP" />

    <button @click="add">Add</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHabitStore } from '../stores/habitStore'

const store = useHabitStore()

const name = ref('')
const xp = ref(10)

function add() {
  if (!name.value) return
  store.addHabit(name.value, Number(xp.value))
  name.value = ''
}
</script>