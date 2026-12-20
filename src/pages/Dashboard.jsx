import { Link } from 'react-router-dom'
import { FaListUl, FaCheckCircle, FaClock, FaTrashAlt } from 'react-icons/fa'
import { useTasks } from '../context/TaskContext'
import Flower, { Leaf } from '../components/Flower'
import ProgressRing from '../components/ProgressRing'
import MiniCalendar from '../components/MiniCalendar'

const USER_NAME = 'Noor-e-Eman'

export default function Dashboard() {
  const { tasks, deletedCount } = useTasks()

  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'Completed').length
  const pending = tasks.filter((t) => t.status === 'Pending').length
  const high = tasks.filter((t) => t.priority === 'High').length
  const percent = (n) => (total === 0 ? 0 : Math.round((n / total) * 100))
  const recent = tasks.slice(0, 4)

  return (
    <div>
      <h1 className="greeting">Hello, {USER_NAME}!</h1>

      <div className="dash-grid">
        <div className="dash-main">
          <section className="hero">
            <div className="hero-flowers" aria-hidden="true">
              <Leaf size={90} color="#ABA66F" className="fl leaf-1" />
              <Leaf size={70} color="#6B6D43" className="fl leaf-2" />
              <Flower size={150} petal="#CF7D65" center="#F2DEC7" petals={9} className="fl fl-1" />
              <Flower size={100} petal="#99B4AA" center="#F2DEC7" petals={7} className="fl fl-2" />
              <Flower size={64} petal="#FBF4EA" center="#CF7D65" petals={6} className="fl fl-3" />
            </div>
            <div className="hero-text">
              <h2>Stay Productive!</h2>
              <p>Organize your tasks and get more done.</p>
              <Link to="/add" className="btn btn-primary">Add New Task</Link>
            </div>
          </section>

          <section className="stats">
            <div className="stat-card">
              <span className="stat-icon si-total"><FaListUl /></span>
              <h2>{total}</h2>
              <p>Total Tasks</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon si-done"><FaCheckCircle /></span>
              <h2>{completed}</h2>
              <p>Completed</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon si-pending"><FaClock /></span>
              <h2>{pending}</h2>
              <p>Pending</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon si-deleted"><FaTrashAlt /></span>
              <h2>{deletedCount}</h2>
              <p>Deleted</p>
            </div>
          </section>

          <section className="card">
            <div className="page-header">
              <h2>Recent Tasks</h2>
              <Link to="/tasks" className="see-more">See more »</Link>
            </div>
            {recent.length === 0 ? (
              <p>No tasks yet. Add your first one!</p>
            ) : (
              <ul className="recent-list">
                {recent.map((t) => (
                  <li key={t.id}>
                    <span className={t.status === 'Completed' ? 'done' : ''}>{t.title}</span>
                    <span className="recent-badges">
                      <span className={`badge ${t.status.toLowerCase()}`}>{t.status}</span>
                      <span className={`badge ${t.priority.toLowerCase()}`}>{t.priority}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="dash-side">
          <div className="ring-card">
            <p>Completed</p>
            <ProgressRing percent={percent(completed)} color="#99B4AA" />
          </div>
          <div className="ring-card">
            <p>Pending</p>
            <ProgressRing percent={percent(pending)} color="#E1B8A2" />
          </div>
          <div className="ring-card">
            <p>High Priority</p>
            <ProgressRing percent={percent(high)} color="#CF7D65" />
          </div>
          <MiniCalendar />
        </aside>
      </div>
    </div>
  )
}