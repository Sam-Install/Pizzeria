import React from 'react'
import { href, Link } from 'react-router-dom'
import { MdLocalPizza, MdAccessTime, MdLocationOn } from 'react-icons/md'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  {label: 'Login', href: '/login'},
]

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[#C8394A] flex items-center justify-center">
              <MdLocalPizza className="text-white text-xl" />
            </div>
            <span className="text-xl font-medium text-[#C8394A]">
              La<span className="text-white">Rossa</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Authentic Italian pizza, wood-fired and made with love. Every slice is a little piece of Italy.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4">
          <h3 className="text-white font-semibold text-base uppercase tracking-widest text-sm">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link
                  to={href}
                  className="text-gray-400 hover:text-[#C8394A] text-sm transition-colors duration-150"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white font-semibold uppercase tracking-widest text-sm">
            Find Us
          </h3>

          <div className="flex items-start gap-3">
            <MdAccessTime size={20} className="text-[#C8394A] mt-0.5 shrink-0" />
            <div>
              <p className="text-white text-sm font-medium">Store Hours</p>
              <p className="text-gray-400 text-sm">Mon – Sun &nbsp; 9:00 AM – 12:00 AM</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MdLocationOn size={20} className="text-[#C8394A] mt-0.5 shrink-0" />
            <div>
              <p className="text-white text-sm font-medium">Address</p>
              <p className="text-gray-400 text-sm">Moi Avenue, Nairobi, Kenya</p>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} LaRossa Pizzeria. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            BetterBuilds
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer