import { createContext, useContext, useEffect, useState } from 'react'

const TaskContext = createContext()

const TASKS_KEY = 'taskflow-tasks'
const DELETED_KEY = 'taskflow-deleted'

const sampleTasks = [
  { id: '1', title: 'Complete React Project', description: 'Finish TaskFlow frontend', priority: 'High', status: 'Pending' },
  { id: '2', title: 'Study for HAT', description: 'Revise all chapters', priority: 'Medium', status: 'Completed' },
  { id: '3', title: 'Design Portfolio', description: 'Add 3 projects', priority: 'Low', status: 'Pending' },
]

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => load(TASKS_KEY, sampleTasks))
  const [deletedCount, setDeletedCount] = useState(() => load(DELETED_KEY, 0))

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem(DELETED_KEY, JSON.stringify(deletedCount))
  }, [deletedCount])

  const addTask = (task) => {
    setTasks((prev) => [{ ...task, id: Date.now().toString() }, ...prev])
  }

  const updateTask = (id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)))
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    setDeletedCount((prev) => prev + 1)
  }

  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t
      )
    )
  }

  return (
    <TaskContext.Provider value={{ tasks, deletedCount, addTask, updateTask, deleteTask, toggleStatus }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}