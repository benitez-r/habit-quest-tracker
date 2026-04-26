import { defineStore } from 'pinia'

export const useHabitStore = defineStore('habitStore', {
  state: () => ({
    habits: [
      { id: 1, name: 'Drink Water', xp: 10, completed: false },
      { id: 2, name: 'Study Vue', xp: 20, completed: false }
    ]
  }),

  getters: {
    completedHabits: (state) => {
      return state.habits.filter(habit => habit.completed)
    },

    totalXP: (state) => {
      return state.habits
        .filter(habit => habit.completed)
        .reduce((total, habit) => total + habit.xp, 0)
    },

    level: (state) => {
      const xp = state.habits
        .filter(h => h.completed)
        .reduce((total, h) => total + h.xp, 0)

      if (xp >= 100) return '🏆 Master'
      if (xp >= 50) return '🔥 Pro'
      if (xp >= 20) return '⚡ Beginner'
      return '🌱 Starter'
    }
  },

  actions: {
    addHabit(name, xp) {
      this.habits.push({
        id: Date.now(),
        name,
        xp,
        completed: false
      })
    },

    toggleHabit(id) {
      const habit = this.habits.find(h => h.id === id)
      if (habit) habit.completed = !habit.completed
    },

    deleteHabit(id) {
      this.habits = this.habits.filter(h => h.id !== id)
    }
  }
})