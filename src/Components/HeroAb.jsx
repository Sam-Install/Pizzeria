import React from 'react'
import hero4 from '../assets/hero4.jpeg'

const HeroAb = () => {
  return (
    <div className="relative w-full h-[75vh] min-h-[500px] overflow-hidden">

      {/* Background image */}
      <img
        src={hero4}
        alt="Our story background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-4">
          Who We Are
        </p>
        <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-3xl">
          Our Story
        </h1>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
          What started as a small family kitchen in Naples has grown into something far bigger —
          but the heart of it never changed. Every dough is hand-stretched, every sauce is made
          from scratch, and every pizza is baked with the same obsession it always was.
        </p>
      </div>

    </div>
  )
}

export default HeroAb