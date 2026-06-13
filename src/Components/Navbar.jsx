import React, { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { MdLocalPizza } from 'react-icons/md'
import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-100 w-full">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#C8394A] flex items-center justify-center">
            <MdLocalPizza className="text-white text-xl" />
          </div>
          <span className="text-xl font-medium text-[#C8394A]">
            La<span className="text-gray-900">Rossa</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-1 list-none">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                to={href}
                className="text-gray-500 hover:text-gray-900 hover:bg-gray-100 px-4 py-1.5 rounded-lg text-sm transition-colors duration-150"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/order"
              className="ml-2 bg-[#C8394A] hover:opacity-90 text-white text-sm font-medium px-4 py-2 rounded-lg transition-opacity duration-150"
            >
              Order now
            </Link>
          </li>
        </ul>

        <button
          className="md:hidden border border-gray-200 rounded-lg p-1.5 text-gray-700 hover:bg-gray-50 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-100 px-5 py-3 flex flex-col gap-1 bg-white">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              to={href}
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-3 py-2.5 rounded-lg text-sm transition-colors"
            >
              {label}
            </Link>
          ))}
          <Link
            to="/order"
            onClick={() => setIsOpen(false)}
            className="mt-2 bg-[#C8394A] hover:opacity-90 text-white text-sm font-medium px-3 py-2.5 rounded-lg text-center transition-opacity"
          >
            Order now
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar