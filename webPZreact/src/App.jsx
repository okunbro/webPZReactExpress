import { useEffect, useState } from 'react'
import TodoList from './components/TodoList'

const API_URL = 'http://localhost:3000/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.log('Помилка завантаження задач:', error)
    }
  }

  const addTask = async () => {
    const trimmedTitle = newTaskTitle.trim()

    if (!trimmedTitle) return

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: trimmedTitle }),
      })

      const createdTask = await response.json()

      if (!response.ok) {
        throw new Error(createdTask.message || 'Помилка додавання задачі')
      }

      setTasks([...tasks, createdTask])
      setNewTaskTitle('')
    } catch (error) {
      console.log('Помилка додавання задачі:', error)
    }
  }

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Помилка видалення задачі')
      }

      setTasks(tasks.filter((task) => task.id !== id))
    } catch (error) {
      console.log('Помилка видалення задачі:', error)
    }
  }

  const startEdit = (task) => {
    setEditingId(task.id)
    setEditingTitle(task.title)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingTitle('')
  }

  const saveEdit = async (id) => {
    const trimmedTitle = editingTitle.trim()

    if (!trimmedTitle) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title: trimmedTitle }),
      })

      const updatedTask = await response.json()

      if (!response.ok) {
        throw new Error(updatedTask.message || 'Помилка редагування задачі')
      }

      setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)))
      setEditingId(null)
      setEditingTitle('')
    } catch (error) {
      console.log('Помилка редагування задачі:', error)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Список задач</h1>

        <div className="form">
          <input
            type="text"
            className="input"
            placeholder="Введіть нову задачу"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <button className="add-button" onClick={addTask}>
            Додати
          </button>
        </div>

        <TodoList
          tasks={tasks}
          onDelete={deleteTask}
          onStartEdit={startEdit}
          onSaveEdit={saveEdit}
          onCancelEdit={cancelEdit}
          editingId={editingId}
          editingTitle={editingTitle}
          setEditingTitle={setEditingTitle}
        />
      </div>
    </div>
  )
}

export default App