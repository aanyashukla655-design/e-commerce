import React, { useContext, useState } from 'react'
import { AdminContext, DEMO_ADMIN_PASSWORD } from '../../context/AdminContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const { login } = useContext(AdminContext)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handle = (e) => {
    e.preventDefault()
    const ok = login(password)
    if (ok) {
      navigate('/admin/dashboard')
    } else {
      setError('Invalid password (demo password is Admin@123)')
    }
  }

  return (
    <div className="container py-8 max-w-md">
      <h1 className="text-2xl font-bold">Admin Login</h1>
      <form onSubmit={handle} className="mt-4">
        <label className="block">
          <div className="text-sm">Password</div>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" required />
        </label>
        {error && <div className="mt-2 text-sm text-red-500">{error}</div>}
        <div className="mt-4 flex items-center gap-3">
          <button className="px-4 py-2 bg-accent text-white rounded">Login</button>
          <div className="text-xs text-gray-500">Demo password: <strong>{DEMO_ADMIN_PASSWORD}</strong></div>
        </div>
      </form>
    </div>
  )
}
