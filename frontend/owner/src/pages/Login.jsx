import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API = 'http://localhost:1105'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try{
      const res = await axios.post(`${API}/userApi/loginUser`, { email, password })
      if(res.data?.ok) alert(res.data.message || 'Logged in')
      localStorage.setItem('authToken', res.data?.token || '')
      localStorage.setItem('user', JSON.stringify(res.data?.data || {}))
      navigate('/explore')
    }catch(err){
      setError(err?.response?.data?.message || err.message || 'Login failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md card animate-fadeUp">
        <h2 className="font-extrabold text-2xl mb-1">Renter Login</h2>
        <p className="text-sm text-gray-600 mb-6">Access your renter features</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-800 text-sm mb-1">Email</label>
            <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div>
            <label className="block text-slate-800 text-sm mb-1">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required />
          </div>
          {error && <div className="text-rose-600 text-sm">{error}</div>}
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="text-sm mt-4 text-slate-700">
          Don&apos;t have an account? <Link to="/signup" className="link">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
