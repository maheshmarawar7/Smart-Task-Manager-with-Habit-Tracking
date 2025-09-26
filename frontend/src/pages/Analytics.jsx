import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, HeatMap } from 'recharts'

export default function Analytics() {
  const [rate, setRate] = useState({ completedCount: 0, totalCount: 0, rate: 0 })
  const [heatmap, setHeatmap] = useState({})
  const [report, setReport] = useState({ range: 'weekly', count: 0 })

  useEffect(() => {
    ;(async () => {
      const r = await api.get('/analytics/completion-rate')
      setRate(r.data)
      const h = await api.get('/analytics/heatmap')
      setHeatmap(h.data)
      const w = await api.get('/analytics/reports?range=weekly')
      setReport(w.data)
    })()
  }, [])

  const rateData = [
    { name: 'Completed', value: rate.completedCount },
    { name: 'Total', value: rate.totalCount },
  ]

  const heatEntries = Object.entries(heatmap).map(([k, v]) => {
    const [day, hour] = k.split('-').map(Number)
    return { day, hour, value: v }
  })

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded p-4">
          <h2 className="font-semibold mb-2">Task Completion</h2>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={rateData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
          <div className="text-sm text-gray-600 mt-2">Completion rate: {rate.rate}%</div>
        </div>

        <div className="bg-white border rounded p-4">
          <h2 className="font-semibold mb-2">Weekly Report</h2>
          <div className="text-gray-700">Tasks completed this week: <span className="font-semibold">{report.count}</span></div>
        </div>
      </div>

      <div className="bg-white border rounded p-4 mt-6">
        <h2 className="font-semibold mb-2">Productivity Heatmap (day vs hour)</h2>
        <div className="grid grid-cols-24 gap-0.5">
          {Array.from({ length: 7 }).map((_, day) => (
            <div key={day} className="col-span-24 flex">
              {Array.from({ length: 24 }).map((_, hour) => {
                const val = heatEntries.find(e => e.day === day && e.hour === hour)?.value || 0
                const intensity = Math.min(5, val)
                const colors = ['#e5e7eb','#c7d2fe','#a5b4fc','#818cf8','#6366f1','#4f46e5']
                return <div key={hour} title={`${day}-${hour}: ${val}`} style={{ background: colors[intensity] }} className="w-4 h-4" />
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


