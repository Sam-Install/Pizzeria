import React from 'react'
import tech from '../assets/technique.jpeg'

const STATS = [
  {
    value: '48h',
    label: 'Slow-Fermented',
    desc: 'Our dough cold-ferments for a full 48 hours, developing depth of flavour and a light, airy crust that you simply cannot rush.',
  },
  {
    value: '900°',
    label: 'Wood-Fired',
    desc: 'Baked in a wood-fired oven at 900°F for 90 seconds flat. That char, that crust, that smell — there is no other way.',
  },
]

const Technique = () => {
  return (
    <div className="mt-15 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Two-column layout: image left, content right */}
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 items-stretch">

          {/* Left — image */}
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden min-h-[420px]">
            <img
              src={tech}
              alt="Pizza being prepared"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right — text + stats */}
          <div className="w-full md:w-1/2 flex flex-col justify-center gap-8">

            {/* Text block */}
            <div>
              <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-3">
                Technique
              </p>
              <h1 className="text-gray-900 text-4xl md:text-5xl font-bold leading-tight mb-5">
                Craft
              </h1>
              <p className="text-gray-500 text-base leading-relaxed">
                Great pizza doesn't happen by accident. It's the result of obsessive attention to
                process — the right flour, the right water temperature, the right fire. We follow a
                strict Neapolitan method refined over decades, treating every step as non-negotiable.
                From the moment the dough is mixed to the second it leaves the oven, nothing is left
                to chance.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STATS.map(({ value, label, desc }) => (
                <div
                  key={value}
                  className="bg-[#fdf1f2] border border-[#f5c8cc] rounded-2xl p-6 flex flex-col gap-3"
                >
                  <span className="text-[#C8394A] text-5xl font-bold leading-none">
                    {value}
                  </span>
                  <div>
                    <p className="text-[#9b2233] text-xs font-semibold uppercase tracking-widest mb-1">
                      {label}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Technique