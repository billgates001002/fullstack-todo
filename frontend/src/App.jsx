import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/todos'

function App() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // 获取所有待办
  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      setLoading(true)
      const response = await axios.get(API_URL)
      setTodos(response.data)
      setError('')
    } catch (err) {
      setError('获取待办失败: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // 添加待办
  const addTodo = async (e) => {
    e.preventDefault()
    if (!newTodo.trim()) return

    try {
      const response = await axios.post(API_URL, { title: newTodo })
      setTodos([response.data, ...todos])
      setNewTodo('')
      setError('')
    } catch (err) {
      setError('添加失败: ' + err.message)
    }
  }

  // 切换完成状态
  const toggleTodo = async (id, completed) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, { 
        completed: !completed 
      })
      setTodos(todos.map(todo => 
        todo.id === id ? response.data : todo
      ))
    } catch (err) {
      setError('更新失败: ' + err.message)
    }
  }

  // 删除待办
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`)
      setTodos(todos.filter(todo => todo.id !== id))
    } catch (err) {
      setError('删除失败: ' + err.message)
    }
  }

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length
  }

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>📝 待办事项</h1>
          <div className="stats">
            <span>总计: {stats.total}</span>
            <span>已完成: {stats.completed}</span>
            <span>待办: {stats.pending}</span>
          </div>
        </header>

        {error && <div className="error">{error}</div>}

        <form onSubmit={addTodo} className="add-form">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="添加新的待办事项..."
            disabled={loading}
          />
          <button type="submit" disabled={loading || !newTodo.trim()}>
            添加
          </button>
        </form>

        {loading && <div className="loading">加载中...</div>}

        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id, todo.completed)}
              />
              <span className="todo-title">{todo.title}</span>
              <button 
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                删除
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && !loading && (
          <div className="empty">暂无待办事项，添加一个吧！</div>
        )}
      </div>
    </div>
  )
}

export default App
