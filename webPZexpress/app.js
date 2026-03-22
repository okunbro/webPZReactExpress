import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

let nextId = 4

let tasks = [
  { id: 1, title: 'npm create vite@latest todo-app' },
  { id: 2, title: 'Framework: React' },
  { id: 3, title: 'Variant: JavaScript + React compiler' },
]

app.get('/tasks', (req, res) => {
  res.json(tasks)
})

app.post('/tasks', (req, res) => {
  const { title } = req.body

  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Title is required' })
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
  }

  tasks.push(newTask)
  res.status(201).json(newTask)
})

app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id)
  const { title } = req.body

  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return res.status(404).json({ message: 'Task not found' })
  }

  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Title is required' })
  }

  task.title = title.trim()
  res.json(task)
})

app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = tasks.findIndex((item) => item.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' })
  }

  tasks.splice(index, 1)
  res.json({ message: 'Task deleted' })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})