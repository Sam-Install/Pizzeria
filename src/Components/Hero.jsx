import React from 'react'
import { Link } from 'react-router-dom'
import { MdMenuBook } from 'react-icons/md'
import { HiArrowRight } from 'react-icons/hi'
import hero2 from '../assets/hero2.jpeg'

const Hero = () => {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center"
      style={{ backgroundImage: `url(${hero2})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center gap-6">

        <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight tracking-tight">
          Authentic Italian Pizza
        </h1>

        <h2 className="text-[#C8394A] text-2xl md:text-3xl font-semibold">
          Baked with Passion, Served with Love
        </h2>

        <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-xl">
          Every slice tells a story — hand-tossed dough, wood-fired perfection,
          and the freshest ingredients straight from the heart of Italy.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <Link
            to="/menu"
            className="flex items-center gap-2 bg-[#C8394A] hover:bg-[#b02f40] text-white font-medium px-7 py-3 rounded-lg transition-colors duration-200"
          >
            <MdMenuBook size={20} />
            View Menu
          </Link>

          <Link
            to="/about"
            className="flex items-center gap-2 border border-white/60 hover:border-white text-white hover:bg-white/10 font-medium px-7 py-3 rounded-lg transition-colors duration-200"
          >
            Our Story
            <HiArrowRight size={18} />
          </Link>
        </div>

      </div>
    </main>
  )
}

export default Hero