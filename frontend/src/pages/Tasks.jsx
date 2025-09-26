import { useEffect, useState } from 'react'
import { api } from '../lib/api'

const CATEGORIES = ['Work', 'Study', 'Health', 'Personal']
const PRIORITIES = ['Low', 'Medium', 'High']
const STATUSES = ['Pending', 'In Progress', 'Completed']

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', category: 'Work', priority: 'Medium', dueDate: '', status: 'Pending' })
  const [loading, setLoading] = useState(false)

  const load = async () => {
    const { data } = await api.get('/tasks')
    setTasks(data)
  }

  useEffect(() => {
    load()
  }, [])

  const create = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = { ...form }
      if (payload.dueDate) payload.dueDate = new Date(payload.dueDate)
      await api.post('/tasks', payload)
      setForm({ title: '', category: 'Work', priority: 'Medium', dueDate: '', status: 'Pending' })
      await load()
    } finally {
      setLoading(false)
    }
  }

  const toggleComplete = async (t) => {
    if (t.status === 'Completed') return
    await api.post(`/tasks/${t._id}/complete`)
    await load()
  }

  const update = async (t, patch) => {
    await api.patch(`/tasks/${t._id}`, patch)
    await load()
  }

  const removeTask = async (t) => {
    await api.delete(`/tasks/${t._id}`)
    await load()
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>
      <SuggestionBar />
      <form onSubmit={create} className="bg-white rounded border p-4 mb-4 grid md:grid-cols-5 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form, title: e.target.value})} required />
        <select className="border rounded px-3 py-2" value={form.category} onChange={(e)=>setForm({...form, category: e.target.value})}>
          {CATEGORIES.map(c=> <option key={c}>{c}</option>)}
        </select>
        <select className="border rounded px-3 py-2" value={form.priority} onChange={(e)=>setForm({...form, priority: e.target.value})}>
          {PRIORITIES.map(p=> <option key={p}>{p}</option>)}
        </select>
        <input className="border rounded px-3 py-2" type="date" value={form.dueDate} onChange={(e)=>setForm({...form, dueDate: e.target.value})} />
        <button className="bg-primary text-white rounded px-3 py-2 disabled:opacity-60" disabled={loading}>{loading? 'Adding...' : 'Add Task'}</button>
      </form>

      <div className="grid gap-2">
        {tasks.map(t => (
          <div key={t._id} className="bg-white rounded border p-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{t.title}</div>
              <div className="text-sm text-gray-600">{t.category} • {t.priority} • {t.status}</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded bg-gray-100" onClick={()=>update(t, { status: 'In Progress' })}>In Progress</button>
              <button className="px-3 py-1.5 rounded bg-accent text-white" onClick={()=>toggleComplete(t)}>Complete</button>
              <button className="px-3 py-1.5 rounded bg-red-100 text-red-700" onClick={()=>removeTask(t)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


