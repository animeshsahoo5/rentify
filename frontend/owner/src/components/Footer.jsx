export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="section py-10 grid gap-8 md:grid-cols-3">
        <div className="animate-fadeUp">
          <div className="flex items-center gap-2 font-bold text-lg mb-3">
            <span className="inline-block h-8 w-8 rounded-xl bg-brand-600" />
            <span>Rentify</span>
          </div>
          <p className="text-sm text-gray-600">
            Renter-first platform for owner-posted homes.
          </p>
        </div>
        <div className="animate-fadeUp">
          <h4 className="font-semibold mb-3">Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:underline" href="/">Home</a></li>
            <li><a className="hover:underline" href="/explore">Explore</a></li>
            <li><a className="hover:underline" href="/about">About</a></li>
            <li><a className="hover:underline" href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="animate-fadeUp">
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-sm text-gray-600">DLF Cyber City, Bhubaneswar</p>
          <p className="text-sm text-gray-600">support@rentify.example</p>
        </div>
      </div>
      <div className="border-t text-center text-sm py-4 text-gray-500">© {new Date().getFullYear()} Rentify</div>
    </footer>
  )
}
