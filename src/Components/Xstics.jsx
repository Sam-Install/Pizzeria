import React from 'react'
import { GiWoodBeam } from 'react-icons/gi'
import { MdEco, MdDeliveryDining } from 'react-icons/md'

const FEATURES = [
  {
    icon: <GiWoodBeam size={36} className="text-[#C8394A]" />,
    title: 'Wood Fired',
    desc: 'Every pizza is baked in a traditional wood-fired oven at 900°F, giving you that authentic charred crust and smoky depth you just cannot fake.',
  },
  {
    icon: <MdEco size={36} className="text-[#C8394A]" />,
    title: 'Organic & Non-GMO',
    desc: 'We source only certified organic, non-GMO ingredients — from our San Marzano tomatoes to our fresh mozzarella. Clean food, no compromises.',
  },
  {
    icon: <MdDeliveryDining size={36} className="text-[#C8394A]" />,
    title: 'Fast Delivery',
    desc: 'Hot, fresh, and at your door in 30 minutes or less. We never sacrifice speed for quality — you get both, every single time.',
  },
]

const Xstics = () => {
  return (
    <div className="mt-20 px-4 sm:px-8 md:px-12 lg:px-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-2">
          Why Pick Us
        </p>
        <h1 className="text-gray-900 text-4xl md:text-5xl font-bold">
          Our Pizzas Are Different
        </h1>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {FEATURES.map(({ icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center gap-4 bg-white border border-gray-100 rounded-2xl px-8 py-10 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="w-16 h-16 rounded-full bg-[#fdf0f1] flex items-center justify-center">
              {icon}
            </div>
            <h2 className="text-gray-900 text-xl font-semibold">{title}</h2>
            <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Xstics