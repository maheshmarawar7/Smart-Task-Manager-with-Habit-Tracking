import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/tasks" className="p-4 rounded border bg-white">Manage Tasks</Link>
        <Link to="/habits" className="p-4 rounded border bg-white">Track Habits</Link>
        <Link to="/analytics" className="p-4 rounded border bg-white">View Analytics</Link>
      </div>
    </div>
  )
}


