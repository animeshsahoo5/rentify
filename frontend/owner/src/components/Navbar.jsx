import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'

export default function Navbar(){
  const [token, setToken] = useState(localStorage.getItem('authToken') || '')
  const user = useMemo(()=> {
    try { return JSON.parse(localStorage.getItem('user')||'{}') } catch { return {} }
  }, [token])
  const navigate = useNavigate()

  useEffect(()=>{
    const onStorage = ()=> setToken(localStorage.getItem('authToken') || '')
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  }, [])

  function logout(){
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    setToken('')
    navigate('/')
  }

  const initial = (user?.name || user?.email || 'U').trim().charAt(0).toUpperCase()

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b">
      <div className="section h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-lg text-brand-700">
          <span className="h-8 w-8 rounded-xl bg-brand-600 inline-block animate-floaty" />
          Rentify
        </Link>
        <nav className="hidden md:flex items-center gap-6 font-medium">
          <NavLink to="/" className="hover:text-brand-700">Home</NavLink>
          <NavLink to="/explore" className="hover:text-brand-700">Explore</NavLink>
          <NavLink to="/about" className="hover:text-brand-700">About</NavLink>
          <NavLink to="/contact" className="hover:text-brand-700">Contact</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          {!token ? (
            <>
              <NavLink to="/login" className="btn btn-outline">Login</NavLink>
              <NavLink to="/signup" className="btn btn-primary">Sign up</NavLink>
            </>
          ) : (
            <>
              <button onClick={()=> navigate('/profile')} aria-label="Profile" className="avatar hover:scale-105 transition">
                {initial}
              </button>
              <button onClick={logout} className="btn btn-outline">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
