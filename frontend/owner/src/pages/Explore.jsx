import { useEffect, useState } from 'react'
import axios from 'axios'
import Modal from '../components/Modal'
import { useNavigate } from 'react-router-dom'

const API = 'http://localhost:1105'

function ImageOrFallback({ src, alt }) {
  if (!src) {
    return (
      <div className="w-full h-full flex items-center justify-center text-brand-700 font-semibold">
        No Image
      </div>
    )
  }
  return <img src={src} alt={alt || ''} className="w-full h-full object-cover" />
}

function HomeCard({ home, onRequest }) {
  const img = String(home.image || '')
  const dateStr = home.createdAt || home.updatedAt || ''
  const posted = dateStr ? new Date(dateStr).toLocaleDateString() : ''

  return (
    <article className="card bg-white/90">
      <div className="aspect-[16/10] rounded-xl overflow-hidden bg-gradient-to-br from-brand-100 via-rose-100 to-mint-100 mb-4">
        <ImageOrFallback src={img} alt={home.title || 'Home'} />
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-lg">{home.title || 'Untitled Home'}</h3>
        <span className="badge border-brand-200 text-brand-700 bg-brand-50">₹ {home.rent || '--'}</span>
      </div>

      <p className="mt-1 text-sm text-gray-600">{home.address || 'Address not provided'}</p>
      <p className="mt-3 text-gray-700">{home.description || 'No description provided.'}</p>
      {posted ? <p className="mt-3 text-xs text-gray-500">Posted: {posted}</p> : null}

      <div className="mt-4">
        <button onClick={() => onRequest(home)} className="btn btn-primary w-full">
          Request this Home
        </button>
      </div>
    </article>
  )
}

export default function Explore() {
  const [homes, setHomes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    async function run() {
      try {
        const res = await axios.get(API + '/homeApi/getRequest')
        setHomes(res.data.data) // direct
      } catch (err) {
        setError('Failed to load homes')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])

  function onRequest(home) {
    const t = localStorage.getItem('authToken')
    if (!t) {
      navigate('/login')
      return
    }
    setSelected(home)
    setMessage('Hi, I am interested. Please contact me.')
    setResult('')
    setOpen(true)
  }

  async function submitRequest(e) {
    e.preventDefault()
    if (!selected) return
    try {
      setSending(true)
      setResult('')
      const token = localStorage.getItem('authToken') || ''
      const body = { homeId: (selected._id || selected.id || ''), message: message, actorRole: 'user' }
      const res = await axios.post(API + '/homeApi/requestHome', body, {
        headers: { Authorization: 'Bearer ' + token }
      })
      setResult(res.data.message || 'Request sent to owner.')
      setTimeout(function(){ setOpen(false) }, 800)
    } catch (err) {
      setResult('Failed to send request')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold">Explore Rentals</h2>
          <p className="text-gray-600 mt-1">Owner-posted homes from your backend</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-10 w-10 rounded-full border-4 border-brand-600 border-t-transparent animate-spin"></div>
        </div>
      ) : null}

      {!loading && error ? (
        <div className="mt-8 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl">{error}</div>
      ) : null}

      {!loading && !error ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-6">
          {homes.map(function (h, i) {
            const key = h._id || h.id || i
            return (
              <div key={key}>
                <HomeCard home={h} onRequest={onRequest} />
              </div>
            )
          })}
          {homes.length === 0 ? (
            <div className="col-span-full text-center text-gray-600 py-20 card">
              No homes yet. Check back later.
            </div>
          ) : null}
        </div>
      ) : null}

      <Modal open={open} onClose={function(){ setOpen(false) }} title="Send Request to Owner">
        <form onSubmit={submitRequest} className="space-y-3">
          <div>
            <div className="text-sm text-gray-700 mb-1">Message</div>
            <textarea
              className="input"
              rows={4}
              value={message}
              onChange={function (e) { setMessage(e.target.value) }}
            />
          </div>
          {result ? <div className="text-sm">{result}</div> : null}
          <button className="btn btn-primary w-full" disabled={sending}>
            {sending ? 'Sending...' : 'Send Request'}
          </button>
        </form>
      </Modal>
    </section>
  )
}
