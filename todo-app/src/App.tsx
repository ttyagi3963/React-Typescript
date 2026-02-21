import { useState } from 'react'
import './App.css'

interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }])
    setInput('')
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <div className="container">
      <h1>📝 Todo App</h1>
      <div className="input-row">
        <input
          type="text"
          value={input}
          placeholder="Add a new task..."
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="todo-input"
        />
        <button onClick={addTodo} className="add-btn">Add</button>
      </div>
      <ul className="todo-list">
        {todos.length === 0 && (
          <li className="empty">No tasks yet. Add one above!</li>
        )}
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item${todo.completed ? ' completed' : ''}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span className="todo-text">{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">✕</button>
          </li>
        ))}
      </ul>
      {todos.length > 0 && (
        <p className="summary">
          {todos.filter(t => t.completed).length} / {todos.length} completed
        </p>
      )}
    </div>
  )
}

export default App
