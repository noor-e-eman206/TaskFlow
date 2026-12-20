import { useNavigate, useParams, Link } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../context/TaskContext'

export default function EditTask() {
  const { id } = useParams()
  const { tasks, updateTask } = useTasks()
  const navigate = useNavigate()

  const task = tasks.find((t) => t.id === id)

  if (!task) {
    return (
      <div>
        <h1>Task not found</h1>
        <Link to="/tasks">Back to My Tasks</Link>
      </div>
    )
  }

  const handleSubmit = (data) => {
    updateTask(id, data)
    navigate('/tasks')
  }

  return (
    <div>
      <h1>Edit Task</h1>
      <TaskForm initialData={task} onSubmit={handleSubmit} buttonText="Save Changes" />
    </div>
  )
}