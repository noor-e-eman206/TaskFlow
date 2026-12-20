import { useState } from 'react'

export default function TaskForm({ initialData, onSubmit, buttonText }) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [priority, setPriority] = useState(initialData?.priority || 'Medium')
  const [status, setStatus] = useState(initialData?.status || 'Pending')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Task title is required')
      return
    }
    onSubmit({ title: title.trim(), description: description.trim(), priority, status })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Task Title
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            setError('')
          }}
          placeholder="Enter task title"
        />
      </label>
      {error && <p className="error">{error}</p>}

      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details"
          rows="4"
        />
      </label>

      <label>
        Priority
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </label>

      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </label>

      <button type="submit" className="btn btn-primary">{buttonText}</button>
    </form>
  )
}