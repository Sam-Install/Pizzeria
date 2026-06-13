import React from 'react'
import { Link } from 'react-router-dom'
import { MdArrowForward } from 'react-icons/md'

const Banner2 = () => {
  return (
    <section className="mt-15 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">

        <div className="relative bg-[#C8394A] rounded-3xl overflow-hidden px-8 py-16 md:px-16 md:py-20 flex flex-col items-center text-center">

          {/* Decorative circles */}
          <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute top-8 right-24 w-24 h-24 rounded-full bg-white/5" />
          <div className="absolute bottom-10 left-20 w-16 h-16 rounded-full bg-black/10" />

          {/* Decorative text watermark */}
          <span className="absolute bottom-4 right-6 text-white/5 text-8xl md:text-9xl font-black select-none pointer-events-none leading-none">
            LaRosa
          </span>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl">

            <p className="text-white/70 text-sm font-semibold uppercase tracking-widest">
              Wood-Fired · Hand-Stretched · Made Fresh
            </p>

            <h1 className="text-white text-4xl md:text-6xl font-black leading-tight">
              Life's too short for bad pizza.
            </h1>

            <p className="text-white/80 text-base md:text-lg leading-relaxed">
              Every pie that leaves our oven has been 48 hours in the making. Stone-baked,
              soul-crafted, and ready for you. Stop waiting — the best pizza of your life
              is one click away.
            </p>

            <Link
              to="/menu"
              className="mt-2 inline-flex items-center gap-2 bg-white text-[#C8394A] font-bold text-sm px-8 py-4 rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              Order Now
              <MdArrowForward size={18} />
            </Link>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Banner2