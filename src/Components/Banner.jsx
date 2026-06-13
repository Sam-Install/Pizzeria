import React from 'react'
import { LuFlame, LuLeaf, LuClock3, LuMapPin, LuStar } from 'react-icons/lu'

const PERKS = [
  {
    icon: LuFlame,
    label: 'Wood-fired',
    sub: '485°C oak oven',
  },
  {
    icon: LuLeaf,
    label: 'Farm fresh',
    sub: 'Sourced daily',
  },
  {
    icon: LuClock3,
    label: '18 min',
    sub: 'Avg. delivery',
  },
  {
    icon: LuMapPin,
    label: 'Open now',
    sub: 'Until midnight',
  },
]

const Banner = () => {
  return (
    <div className="mt-15 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="relative overflow-hidden rounded-3xl bg-[#111] min-h-[340px] flex flex-col justify-between">

        {/* Background pattern — subtle radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 80% at 80% 50%, rgba(200,57,74,0.18) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 15% 80%, rgba(200,57,74,0.10) 0%, transparent 60%)',
          }}
        />

        {/* Decorative large blurred circle */}
        <div
          className="absolute right-0 top-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(200,57,74,0.13) 0%, transparent 70%)',
            transform: 'translate(30%, -30%)',
          }}
        />

        {/* Top content */}
        <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          {/* Left: headline */}
          <div className="max-w-lg">

            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <LuStar
                    key={i}
                    size={13}
                    className="text-[#C8394A] fill-[#C8394A]"
                  />
                ))}
              </div>
              <span className="text-white/50 text-xs font-medium tracking-widest uppercase">
                4.9 · 2,400+ reviews
              </span>
            </div>

            <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              Neapolitan, <br />
              <span className="text-[#C8394A]">done right.</span>
            </h2>

            <p className="mt-4 text-white/50 text-sm md:text-base leading-relaxed max-w-sm">
              Dough cold-proofed for 72 hours, topped with imported Italian ingredients, fired in two minutes flat.
            </p>
          </div>

          {/* Right: CTA */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <button className="bg-[#C8394A] hover:bg-[#b02f40] active:scale-95 text-white font-semibold text-sm px-8 py-3.5 rounded-xl transition-all duration-200 whitespace-nowrap">
              Order now
            </button>
            <button className="bg-white/8 hover:bg-white/14 border border-white/10 text-white/80 font-medium text-sm px-8 py-3.5 rounded-xl transition-all duration-200 whitespace-nowrap backdrop-blur-sm">
              View full menu
            </button>
          </div>
        </div>

        {/* Bottom: perks strip */}
        <div className="relative z-10 border-t border-white/8 px-8 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {PERKS.map((perk, i) => {
              const Icon = perk.icon
              return (
                <div
                  key={i}
                  className={`flex items-center gap-3 py-5 ${
                    i < PERKS.length - 1 ? 'md:border-r border-white/8' : ''
                  } ${i % 2 === 0 ? 'pr-4 md:pr-6' : 'pl-4 md:pl-6 md:pr-6'}`}
                >
                  <div className="w-9 h-9 rounded-lg bg-white/6 border border-white/10 flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-[#C8394A]" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold leading-none mb-0.5">
                      {perk.label}
                    </p>
                    <p className="text-white/40 text-xs">{perk.sub}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}

export default Banner