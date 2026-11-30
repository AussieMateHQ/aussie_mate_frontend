import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.svg'

// DRAFT skeleton for real estate agents / property managers (bond cleans).
// - No prices, agency names or task list yet: those come from Archit.
// - Not linked from the header, footer or sitemap, and marked noindex below.
//   Remove the noindex effect when Archit approves the page to go live.
// - The button opens the normal job form with Bond Cleaning already chosen
//   (same prefill the home page uses). Quotes still work as they do today.

export default function AgentsPage() {
  const navigate = useNavigate()

  // Keep this draft page out of Google until it is approved.
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    const previousTitle = document.title
    document.title = 'Bond cleaning for real estate agents | Aussie Mate'
    return () => {
      meta.remove()
      document.title = previousTitle
    }
  }, [])

  const goToBondClean = () => navigate('/post-new-job', { state: { categoryName: 'Bond Cleaning' } })

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <header className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full bg-white relative">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Aussiemate" className="h-10 sm:h-12 md:h-14 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center space-x-8 font-medium text-gray-600 absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <Link to="/services" className="hover:text-gray-900 transition-colors">Services</Link>
          <Link to="/about" className="hover:text-gray-900 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-gray-900 transition-colors">Contact</Link>
        </nav>
        <button
          onClick={() => navigate('/login')}
          className="px-5 py-2 font-semibold text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Log in
        </button>
      </header>

      <main>
        <section className="bg-[#1B222C] py-16 md:py-20 px-6 text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
              Bond cleaning for real estate agents and property managers
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
              Post the bond clean for your property and local Brisbane cleaners send you quotes.
            </p>
            <button
              onClick={goToBondClean}
              className="px-8 py-3 bg-[#E58B2E] text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              Post a bond clean
            </button>
          </div>
        </section>

        <section className="py-14 px-6 bg-[#F6F5F0]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">How it works</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <li className="bg-white rounded-2xl p-6">
                <p className="font-bold mb-2">1. Post the bond clean</p>
                <p className="text-gray-700">Add the property address, the number of bedrooms and bathrooms and the date you need it done.</p>
              </li>
              <li className="bg-white rounded-2xl p-6">
                <p className="font-bold mb-2">2. Compare quotes</p>
                <p className="text-gray-700">Local cleaners send quotes. Chat with them to confirm what is included.</p>
              </li>
              <li className="bg-white rounded-2xl p-6">
                <p className="font-bold mb-2">3. Book and track</p>
                <p className="text-gray-700">Choose a cleaner, book the job and follow it on the website or the mobile app.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* TODO (waiting on Archit): agency names, bond clean price list, task list PDF,
            whether the first cleaner to accept wins, and whether credits apply. */}

        <section className="py-16 px-6 bg-[#1B222C] text-center text-white">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Need a bond clean?</h2>
            <p className="text-gray-300 mb-8">Post the job and local Brisbane cleaners will get back to you.</p>
            <button
              onClick={goToBondClean}
              className="px-8 py-3 bg-[#E58B2E] text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              Post a bond clean
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
