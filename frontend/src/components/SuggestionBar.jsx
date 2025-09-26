import { useEffect, useState } from 'react'
import { api } from '../lib/api'

export default function SuggestionBar() {
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [category, setCategory] = useState('')

  const fetchSuggestion = async () => {
    setLoading(true)
    try {
      const { data } = await api.get(`/suggestions${category ? `?category=${encodeURIComponent(category)}` : ''}`)
      setMsg(data.message)
    } catch { setMsg('No suggestion yet.') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchSuggestion() }, [])

  return (
    <div className="bg-white border rounded p-3 mb-4 flex items-center justify-between">
      <div className="text-sm text-gray-700">{msg || 'Getting suggestion...'}</div>
      <div className="flex items-center gap-2">
        <select className="border rounded px-2 py-1 text-sm" value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value="">All</option>
          <option>Work</option>
          <option>Study</option>
          <option>Health</option>
          <option>Personal</option>
        </select>
        <button className="px-3 py-1.5 rounded bg-gray-100" onClick={fetchSuggestion} disabled={loading}>{loading? 'Loading...' : 'Refresh'}</button>
      </div>
    </div>
  )
}


