import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Notifications from './Notifications'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header className="border-b bg-white">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="font-bold text-primary">Smart Task Manager</Link>
        <nav className="flex items-center gap-4">
          {user && (
            <>
              <NavLink to="/" className={({isActive})=> isActive? 'text-primary' : 'text-gray-700'}>Dashboard</NavLink>
              <NavLink to="/tasks" className={({isActive})=> isActive? 'text-primary' : 'text-gray-700'}>Tasks</NavLink>
              <NavLink to="/habits" className={({isActive})=> isActive? 'text-primary' : 'text-gray-700'}>Habits</NavLink>
              <NavLink to="/analytics" className={({isActive})=> isActive? 'text-primary' : 'text-gray-700'}>Analytics</NavLink>
              <Notifications />
              <button onClick={logout} className="ml-2 px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200">Logout</button>
            </>
          )}
          {!user && (
            <>
              <NavLink to="/login" className={({isActive})=> isActive? 'text-primary' : 'text-gray-700'}>Login</NavLink>
              <NavLink to="/signup" className={({isActive})=> isActive? 'text-primary' : 'text-gray-700'}>Sign up</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}


