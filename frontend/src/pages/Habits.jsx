import { useEffect, useState } from 'react'
import { api } from '../lib/api'

export default function Habits() {
  const [habits, setHabits] = useState([])
  const [form, setForm] = useState({ name: '', frequency: 'Daily' })
  const [loading, setLoading] = useState(false)

  const load = async () => {
    const { data } = await api.get('/habits')
    setHabits(data)
  }

  useEffect(() => { load() }, [])

  const create = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/habits', form)
      setForm({ name: '', frequency: 'Daily' })
      await load()
    } finally { setLoading(false) }
  }

  const complete = async (h) => {
    await api.post(`/habits/${h._id}/complete`)
    await load()
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Habits</h1>
      <form onSubmit={create} className="bg-white rounded border p-4 mb-4 grid md:grid-cols-3 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} required />
        <select className="border rounded px-3 py-2" value={form.frequency} onChange={(e)=>setForm({...form, frequency: e.target.value})}>
          <option>Daily</option>
          <option>Weekly</option>
        </select>
        <button className="bg-primary text-white rounded px-3 py-2 disabled:opacity-60" disabled={loading}>{loading? 'Adding...' : 'Add Habit'}</button>
      </form>

      <div className="grid gap-2">
        {habits.map(h => (
          <div key={h._id} className="bg-white rounded border p-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{h.name}</div>
              <div className="text-sm text-gray-600">{h.frequency} • Streak: {h.streak || 0}</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded bg-accent text-white" onClick={()=>complete(h)}>Complete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


