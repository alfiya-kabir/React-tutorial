import { createSlice } from '@reduxjs/toolkit'

const initialState = JSON.parse(localStorage.getItem('tasks')) || []

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo(state, action) {
      state.push(action.payload)
      localStorage.setItem('tasks', JSON.stringify(state))
    },
    updateTodo(state, action) {
      const { id, text } = action.payload
      const idx = state.findIndex(t => t.id === id)
      if (idx !== -1) state[idx].text = text
      localStorage.setItem('tasks', JSON.stringify(state))
    },
    toggleTodo(state, action) {
      const id = action.payload
      const idx = state.findIndex(t => t.id === id)
      if (idx !== -1) state[idx].completed = !state[idx].completed
      localStorage.setItem('tasks', JSON.stringify(state))
    },
    deleteTodo(state, action) {
      const id = action.payload
      const newState = state.filter(t => t.id !== id)
      localStorage.setItem('tasks', JSON.stringify(newState))
      return newState
    },
    setTodos(state, action) {
      const newTodos = action.payload
      localStorage.setItem('tasks', JSON.stringify(newTodos))
      return newTodos
    }
  },
})

export const { addTodo, updateTodo, toggleTodo, deleteTodo, setTodos } = todoSlice.actions
export default todoSlice.reducer
