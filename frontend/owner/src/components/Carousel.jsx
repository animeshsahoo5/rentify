import { useEffect, useRef, useState } from 'react'

const slideSVG = (title, line) => `data:image/svg+xml;utf8,` + encodeURIComponent(`
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 640'>
  <defs>
    <linearGradient id='g' x1='0' x2='1'>
      <stop offset='0%' stop-color='#a5b4fc'/>
      <stop offset='50%' stop-color='#fbcfe8'/>
      <stop offset='100%' stop-color='#fde68a'/>
    </linearGradient>
  </defs>
  <rect width='1200' height='640' fill='url(#g)'/>
  <g fill='#0b1020' font-family='sans-serif'>
    <text x='60' y='140' font-size='52' font-weight='700'>${title}</text>
    <text x='60' y='210' font-size='28' opacity='0.85'>${line}</text>
  </g>
</svg>`);

export default function Carousel(){
  const slides = [
    ['Live in Color', 'Find owner-posted homes with zero broker hassle'],
    ['Smart Search', 'Explore spaces by budget and area'],
    ['Fast & Friendly', 'Message owners and schedule visits quickly'],
  ]
  const [i, setI] = useState(0)
  const ref = useRef(null)

  useEffect(()=>{
    ref.current = setInterval(()=> setI(v => (v+1)%slides.length), 3200)
    return ()=> clearInterval(ref.current)
  }, [])

  return (
    <div className="relative h-[62vh] md:h-[76vh] overflow-hidden">
      {slides.map((s, idx)=> (
        <img
          key={idx}
          src={slideSVG(s[0], s[1])}
          alt="banner"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${idx===i ? 'opacity-100' : 'opacity-0'}`}
          loading={idx===0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="section absolute inset-0 flex items-center">
        <div className="max-w-2xl text-white animate-fadeUp">
          <div className="badge border-white/60 text-white bg-white/10">Verified Listings</div>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">Find a home you’ll love</h1>
          <p className="text-lead mt-3 text-white/90">Curated rentals with clear details and quick responses.</p>
          <div className="mt-6 flex gap-3">
            <a href="/explore" className="btn bg-white text-brand-700 hover:bg-brand-50">Explore Homes</a>
            <a href="/contact" className="btn btn-outline text-white border-white hover:bg-white/10">Complaint Box</a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, idx)=> <span key={idx} className={`h-2.5 w-2.5 rounded-full ${idx===i?'bg-white':'bg-white/60'}`} />)}
      </div>
    </div>
  )
}
