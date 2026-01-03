import Carousel from '../components/Carousel'

export default function Home(){
  return (
    <>
      <Carousel />
      <section className="section py-16">
        <div className="text-center max-w-3xl mx-auto animate-fadeUp">
          <h2 className="text-3xl md:text-4xl font-extrabold">Why Rentify for renters?</h2>
          <p className="text-lead mt-3">We make renting simple, transparent, and delightful.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Direct from Owners', 'Avoid broker fees and talk directly to owners.'],
            ['Clear Pricing', 'Know the rent and deposit upfront—no surprises.'],
            ['Fast Response', 'Request visits and get quick callbacks.'],
          ].map(([t, d], idx) => (
            <div key={t} className="card bg-white/90" style={{animation: `fadeUp .6s ease-out ${(idx+1)*0.1}s both`}}>
              <div className="h-10 w-10 rounded-xl bg-brand-600 mb-4" />
              <h3 className="font-semibold text-lg">{t}</h3>
              <p className="text-gray-600 mt-1">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 card bg-gradient-to-br from-brand-600 via-rose-500 to-mint-500 text-white text-center p-10 animate-fadeUp">
          <h3 className="text-2xl md:text-3xl font-extrabold">Ready to explore?</h3>
          <p className="mt-2 text-white/90">Browse verified homes posted by owners and find your perfect place.</p>
          <div className="mt-6">
            <a href="/explore" className="btn bg-white text-brand-700 hover:bg-brand-50">Explore Rentals</a>
          </div>
        </div>
      </section>
    </>
  )
}
