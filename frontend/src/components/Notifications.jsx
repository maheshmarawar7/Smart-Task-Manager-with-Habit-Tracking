import { useEffect, useState } from 'react'
import { api } from '../lib/api'

export default function Notifications() {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  const load = async () => {
    try {
      const { data } = await api.get('/notifications/upcoming')
      setItems(data)
    } catch {}
  }

  useEffect(() => {
    load()
  }, [])

  const sendEmail = async (taskId) => {
    try {
      await api.post('/notifications/send', { taskId })
      alert('Reminder sent (or skipped if SMTP not configured).')
    } catch (e) {
      alert('Failed to send reminder')
    }
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200">
        🔔
        {items.length > 0 && <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full px-1">{items.length}</span>}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white border rounded shadow p-2 z-10">
          <div className="text-sm font-semibold mb-2">Upcoming (24h)</div>
          <div className="flex flex-col gap-2 max-h-80 overflow-auto">
            {items.length === 0 && <div className="text-sm text-gray-500">No upcoming tasks</div>}
            {items.map(t => (
              <div key={t._id} className="border rounded p-2">
                <div className="text-sm font-medium">{t.title}</div>
                <div className="text-xs text-gray-600">{t.category} • due {t.dueDate ? new Date(t.dueDate).toLocaleString() : 'soon'}</div>
                <div className="mt-1 flex justify-end">
                  <button className="text-xs px-2 py-1 bg-primary text-white rounded" onClick={() => sendEmail(t._id)}>Email reminder</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
