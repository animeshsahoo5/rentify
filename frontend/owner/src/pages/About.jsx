export default function About(){
  return (
    <section className="section py-16">
      <div className="max-w-3xl mx-auto card bg-white/90 animate-fadeUp">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-3">About Rentify</h1>
        <p className="text-lead">
          Rentify is a renter-first platform that brings owner-posted homes directly to you,
          cutting out middlemen and confusion. We focus on transparent listings, clear pricing,
          and quick responses so you can move into your next place with confidence.
        </p>
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {[
            ['Mission', 'Make renting simple, transparent, and delightful.'],
            ['What we list', 'Homes posted directly by owners—no brokers.'],
            ['Where', 'Growing across major cities in India.'],
            ['Support', 'Our team is here to help you find your fit.'],
          ].map(([t, d], idx) => (
            <div key={t} className="p-4 rounded-xl bg-gradient-to-br from-brand-50 to-white border" style={{animation: `fadeUp .6s ease-out ${(idx+1)*0.08}s both`}}>
              <h3 className="font-semibold">{t}</h3>
              <p className="text-sm text-gray-600 mt-1">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
