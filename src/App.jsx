import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import AddTask from './pages/AddTask'
import MyTasks from './pages/MyTasks'
import About from './pages/About'
import Contact from './pages/Contact'
import EditTask from './pages/EditTask'

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddTask />} />
          <Route path="/tasks" element={<MyTasks />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/edit/:id" element={<EditTask />} />
        </Routes>
      </main>
    </div>
  )
}