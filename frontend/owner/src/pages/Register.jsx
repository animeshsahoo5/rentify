import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const API = 'http://localhost:1105'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setOk(''); setLoading(true)
    try{
      // Pass role: 'user' for renter site
      await axios.post(`${API}/userApi/createUser`, { name, email, phone, password, role: 'renter' })
      setOk('Account created. Please login.')
      setTimeout(()=> navigate('/login'), 800)
    }catch(err){
      setError(err?.response?.data?.message || err.message || 'Registration failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md card animate-fadeUp">
        <h2 className="font-extrabold text-2xl mb-1">Create your account</h2>
        <p className="text-sm text-gray-600 mb-6">Start exploring homes now</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-800 text-sm mb-1">Full name</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} required />
          </div>
          <div>
            <label className="block text-slate-800 text-sm mb-1">Email</label>
            <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-slate-800 text-sm mb-1">Phone</label>
            <input className="input" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} required />
          </div>
          <div>
            <label className="block text-slate-800 text-sm mb-1">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={4} />
          </div>
          {error && <div className="text-rose-600 text-sm">{error}</div>}
          {ok && <div className="text-emerald-600 text-sm">{ok}</div>}
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>
        <p className="text-sm mt-4 text-slate-700">
          Already have an account? <Link to="/login" className="link">Login</Link>
        </p>
      </div>
    </div>
  )
}
