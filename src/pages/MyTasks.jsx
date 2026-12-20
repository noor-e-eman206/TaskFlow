import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { useTasks } from '../context/TaskContext'

const PER_PAGE = 5

export default function MyTasks() {
  const { tasks, deleteTask, toggleStatus } = useTasks()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [page, setPage] = useState(1)

  const filtered = tasks.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All' || t.status === statusFilter
    const matchPriority = priorityFilter === 'All' || t.priority === priorityFilter
    return matchSearch && matchStatus && matchPriority
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PER_PAGE
  const visible = filtered.slice(start, start + PER_PAGE)

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id)
    }
  }

  return (
    <div>
      <div className="page-header">
        <h1>My Tasks</h1>
        <Link to="/add" className="btn btn-primary">+ Add Task</Link>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
        />
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1) }}>
          <option value="All">All Status</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
        <select value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setPage(1) }}>
          <option value="All">All Priority</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <div className="table-wrap">
        <table className="task-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Task Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((t, i) => (
              <tr key={t.id}>
                <td>{start + i + 1}</td>
                <td className={t.status === 'Completed' ? 'done' : ''}>{t.title}</td>
                <td>
                  <button
                    className={`badge ${t.status.toLowerCase()}`}
                    onClick={() => toggleStatus(t.id)}
                    title="Click to toggle status"
                  >
                    {t.status}
                  </button>
                </td>
                <td><span className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</span></td>
                <td className="actions">
                  <Link to={`/edit/${t.id}`} className="icon-btn edit" title="Edit"><FaEdit /></Link>
                  <button className="icon-btn delete" onClick={() => handleDelete(t.id)} title="Delete">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}

      <div className="pagination">
        <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>«</button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? 'active' : ''}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>»</button>
      </div>
    </div>
  )
}