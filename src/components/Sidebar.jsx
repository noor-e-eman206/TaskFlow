import { NavLink } from 'react-router-dom'
import { FaHome, FaPlus, FaTasks, FaInfoCircle, FaEnvelope } from 'react-icons/fa'
import Flower from './Flower'

const links = [
  { to: '/', label: 'Dashboard', icon: <FaHome /> },
  { to: '/add', label: 'Add Task', icon: <FaPlus /> },
  { to: '/tasks', label: 'My Tasks', icon: <FaTasks /> },
  { to: '/about', label: 'About', icon: <FaInfoCircle /> },
  { to: '/contact', label: 'Contact', icon: <FaEnvelope /> },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <Flower size={36} petals={8} />
        <span>TaskFlow</span>
      </div>

      <nav>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            title={link.label}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-flowers" aria-hidden="true">
        <Flower size={130} petal="#E1B8A2" center="#CF7D65" petals={9} className="sf sf-1" />
        <Flower size={80} petal="#99B4AA" center="#F2DEC7" petals={7} className="sf sf-2" />
      </div>
    </aside>
  )
}