export default function Contact(){
  const onSubmit = (e) => {
    e.preventDefault()
    alert('Thanks for your complaint. Our team will review it.')
  }

  return (
    <section className="section py-16">
      <div className="max-w-2xl mx-auto card bg-white/90 animate-fadeUp">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-3">Complaint Box</h1>
        <p className="text-lead">Report an issue or share feedback about any listing or interaction.</p>

        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <div>
            <label className="block text-sm text-slate-800 mb-1">Subject</label>
            <input className="input" required />
          </div>
          <div>
            <label className="block text-sm text-slate-800 mb-1">Details</label>
            <textarea className="input" rows={6} required />
          </div>
          <button className="btn btn-primary w-full">Submit Complaint</button>
        </form>
      </div>
    </section>
  )
}
