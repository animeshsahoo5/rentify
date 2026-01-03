import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Profile(){
  const [token, setToken] = useState(localStorage.getItem('authToken') || '')
  const navigate = useNavigate()
  const user = useMemo(()=> {
    try { return JSON.parse(localStorage.getItem('user')||'{}') } catch { return {} }
  }, [token])

  useEffect(()=>{
    if(!token){
      navigate('/login')
    }
  }, [token])

  const initial = (user?.name || user?.email || 'U').trim().charAt(0).toUpperCase()

  return (
    <section className="section py-16">
      <div className="max-w-lg mx-auto card animate-fadeUp">
        <div className="flex items-center gap-4">
          <div className="avatar text-xl">{initial}</div>
          <div>
            <h1 className="text-2xl font-extrabold">Your Profile</h1>
            <p className="text-gray-600">Signed in as a <strong className="text-brand-700">user</strong></p>
          </div>
        </div>
        <div className="mt-6 grid gap-3">
          <div><span className="text-sm text-gray-500">Name</span><div className="font-medium">{user?.name || '-'}</div></div>
          <div><span className="text-sm text-gray-500">Email</span><div className="font-medium">{user?.email || '-'}</div></div>
          <div><span className="text-sm text-gray-500">Phone</span><div className="font-medium">{user?.phone || '-'}</div></div>
        </div>
        <div className="mt-6 text-sm text-gray-500">
          Token: {token ? 'Present' : 'Missing'} (stored in localStorage)
        </div>
      </div>
    </section>
  )
}
