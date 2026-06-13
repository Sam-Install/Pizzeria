import React from 'react'
import ab from '../assets/ab.jpg'

const StorySection = () => {
  return (
    <section className="mt-15 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto bg-gray-950 rounded-3xl overflow-hidden">

        <div className="flex flex-col md:flex-row items-stretch min-h-[520px]">

          {/* Left — image */}
          <div className="w-full md:w-1/2 min-h-[320px]">
            <img
              src={ab}
              alt="LaRosa Pizza story"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right — text */}
          <div className="w-full md:w-1/2 flex flex-col justify-center px-8 py-12 lg:px-14 lg:py-16">
            <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-4">
              Our Story
            </p>
            <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-6">
              LaRosa Pizza
            </h1>
            <p className="text-gray-400 text-base leading-relaxed mb-4">
              It started with a grandmother, a wood fire, and a dough recipe written on the back
              of a flour bag. No measurements, no timers — just hands that knew exactly what
              they were doing. That was Naples, 1971.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-4">
              Three generations later, LaRosa carries that same fire forward. We crossed oceans
              with a single obsession: to make the most honest pizza you've ever tasted. Not
              the fanciest. Not the most photographed. The most honest.
            </p>
            <p className="text-gray-400 text-base leading-relaxed">
              Every crust still ferments for 48 hours. Every sauce is still crushed by hand.
              And every pizza still leaves the oven the way it always has — slightly imperfect,
              completely unforgettable.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default StorySection