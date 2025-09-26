import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signup(name, email, password)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow w-full max-w-md">
        <h1 className="text-xl font-semibold mb-4">Create account</h1>
        {error && <div className="text-red-600 text-sm mb-2">{error}</div>}
        <label className="block mb-2 text-sm">Name</label>
        <input className="w-full border rounded px-3 py-2 mb-3" value={name} onChange={(e)=>setName(e.target.value)} required />
        <label className="block mb-2 text-sm">Email</label>
        <input className="w-full border rounded px-3 py-2 mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} required type="email" />
        <label className="block mb-2 text-sm">Password</label>
        <input className="w-full border rounded px-3 py-2 mb-4" value={password} onChange={(e)=>setPassword(e.target.value)} required type="password" />
        <button className="w-full bg-primary text-white rounded px-3 py-2 disabled:opacity-60" disabled={loading}>{loading? 'Creating...' : 'Sign up'}</button>
        <p className="text-sm mt-3 text-gray-600">Already have an account? <Link to="/login" className="text-primary">Login</Link></p>
      </form>
    </div>
  )
}


