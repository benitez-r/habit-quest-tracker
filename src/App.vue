<template>
  <div class="container">
    <h1>🌟 Habit Quest Tracker</h1>

    <div class="card">
      <AddHabit />
    </div>

    <div class="card">
      <HabitStats />
    </div>

    <div class="card">
      <HabitList />
    </div>
  </div>
</template>

<script setup>
import AddHabit from './components/AddHabit.vue'
import HabitList from './components/HabitList.vue'
import HabitStats from './components/HabitStats.vue'
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #4f46e5, #9333ea);
  color: #333;
}

.container {
  max-width: 700px;
  margin: auto;
  padding: 30px;
}

h1 {
  text-align: center;
  color: white;
}

.card {
  background: white;
  padding: 20px;
  margin: 20px 0;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

input {
  padding: 8px;
  margin: 5px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  margin: 5px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

button:hover {
  background: #3730a3;
}

h2 {
  margin-top: 0;
}
</style>