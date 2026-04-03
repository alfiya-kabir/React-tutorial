import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, updateTodo, toggleTodo, deleteTodo } from './redux/todoSlice'
import { loginSuccess, logout } from './redux/authSlice'

export default function App() {
  const [task, setTask] = useState('')
  const [filter, setFilter] = useState('all')
  const [editId, setEditId] = useState(null)

  const todos = useSelector(state => state.todos)
  const auth = useSelector(state => state.auth)
  const dispatch = useDispatch()

  const addOrUpdate = () => {
    if (!task.trim()) return

    if (editId) {
      dispatch(updateTodo({ id: editId, text: task }))
      setEditId(null)
    } else {
      dispatch(addTodo({ id: Date.now(), text: task, completed: false }))
    }

    setTask('')
  }

  const handleEdit = (item) => {
    setTask(item.text)
    setEditId(item.id)
  }

  const filteredTasks = todos.filter(t => {
    if (filter === 'completed') return t.completed
    if (filter === 'pending') return !t.completed
    return true
  })

  // tiny auth demo handlers
  const handleLogin = () => {
    const fakeUser = { id: 1, name: 'Demo User' }
    const fakeToken = 'token-abc-123'
    dispatch(loginSuccess({ user: fakeUser, token: fakeToken }))
  }

  const handleLogout = () => dispatch(logout())

  return (
    <div className="p-4 mt-4">
      <h2>Todo App (Redux)</h2>

      <div style={{ marginBottom: 12 }}>
        {auth.user ? (
          <div>
            <span style={{ marginRight: 8 }}>Hello, {auth.user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <button onClick={handleLogin}>Login (demo)</button>
        )}
      </div>

      {/* Input */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addOrUpdate}>
        {editId ? 'Update' : 'Add Task'}
      </button>

      {/* Filters */}
      <div style={{ marginTop: '10px' }}>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>

      {/* Task List */}
      {filteredTasks.map((item) => (
        <div key={item.id} style={{ marginTop: '10px' }}>
          <span
            style={{
              textDecoration: item.completed ? 'line-through' : 'none',
              marginRight: '10px'
            }}
          >
            {item.text}
          </span>

          <button onClick={() => dispatch(toggleTodo(item.id))}>
            {item.completed ? 'Undo' : 'Complete'}
          </button>

          <button onClick={() => handleEdit(item)}>Edit</button>

          <button onClick={() => dispatch(deleteTodo(item.id))}>Delete</button>
        </div>
      ))}
    </div>
  )
}