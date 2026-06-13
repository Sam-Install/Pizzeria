import React from 'react'
import { MdOutlineLocalFireDepartment } from 'react-icons/md'
import { MdOutlineHandshake } from 'react-icons/md'
import { MdOutlineLightbulb } from 'react-icons/md'
import { MdOutlinePeopleAlt } from 'react-icons/md'

const VALUES = [
  {
    icon: <MdOutlineLocalFireDepartment size={32} />,
    title: 'Obsession',
    desc: "We don't do 'good enough'. Every dough ball, every sauce, every bake is held to the same relentless standard. If it doesn't make us proud, it doesn't leave the kitchen. That obsession is what separates a decent pizza from one you'll think about for days.",
  },
  {
    icon: <MdOutlineHandshake size={32} />,
    title: 'Integrity',
    desc: 'Real ingredients. No shortcuts. No compromises hidden behind a fancy menu. We tell you exactly what goes into your pizza because we have nothing to hide — only something to be proud of. Honest food, made by honest hands.',
  },
  {
    icon: <MdOutlineLightbulb size={32} />,
    title: 'Innovation',
    desc: 'Tradition is our foundation, not our ceiling. We respect the Neapolitan roots that made pizza what it is, and then we push further — new flavour combinations, better fermentation methods, bolder ideas. The classics stay sacred. Everything else is fair game.',
  },
  {
    icon: <MdOutlinePeopleAlt size={32} />,
    title: 'Inclusion',
    desc: 'Pizza was never meant for just one kind of person. Our table is open to everyone — every background, every diet, every story. Vegan, gluten-free, or purist traditionalist, you belong here. Good food has a way of doing that.',
  },
]

const Values = () => {
  return (
    <section className="mt-24 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-3">
            What We Stand For
          </p>
          <h1 className="text-gray-900 text-4xl md:text-5xl font-bold">
            Our Core Values
          </h1>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-gray-950 rounded-2xl p-7 flex flex-col gap-5 hover:bg-gray-900 transition-colors duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#C8394A]/15 flex items-center justify-center text-[#C8394A]">
                {icon}
              </div>
              <h2 className="text-white text-xl font-bold">
                {title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Values