import { useNavigate } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../context/TaskContext'

export default function AddTask() {
  const { addTask } = useTasks()
  const navigate = useNavigate()

  const handleSubmit = (data) => {
    addTask(data)
    navigate('/tasks')
  }

  return (
    <div>
      <h1>Add Task</h1>
      <TaskForm onSubmit={handleSubmit} buttonText="Add Task" />
    </div>
  )
}