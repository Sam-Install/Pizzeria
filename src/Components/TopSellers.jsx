import React, { useState, useRef } from 'react'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { MdAddShoppingCart } from 'react-icons/md'
import pizza1 from '../assets/hero1.jpeg'

const PIZZAS = [
  {
    id: 1,
    image: pizza1,
    name: 'Margherita Classica',
    description: 'San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil. The one that started it all.',
    price: 14.99,
  },
  {
    id: 2,
    image: pizza1,
    name: 'Diavola',
    description: 'Spicy Calabrian salami, tomato, fior di latte, chili flakes. For those who like it hot.',
    price: 17.99,
  },
  {
    id: 3,
    image: pizza1,
    name: 'Quattro Formaggi',
    description: 'Mozzarella, gorgonzola, parmesan, ricotta. A rich, creamy four-cheese masterpiece.',
    price: 18.99,
  },
  {
    id: 4,
    image: pizza1,
    name: 'Truffle Funghi',
    description: 'Wild mushrooms, truffle oil, mozzarella, thyme, garlic. Earthy, aromatic, unforgettable.',
    price: 21.99,
  },
  {
    id: 5,
    image: pizza1,
    name: 'Prosciutto e Rucola',
    description: 'Parma ham, wild rocket, shaved parmesan, cherry tomatoes, olive oil.',
    price: 19.99,
  },
]

const VISIBLE = 3

const TopSellers = () => {
  const [index, setIndex] = useState(0)
  const [cart, setCart] = useState([])
  const scrollRef = useRef(null)

  const maxIndex = PIZZAS.length - VISIBLE

  const prev = () => setIndex(i => Math.max(i - 1, 0))
  const next = () => setIndex(i => Math.min(i + 1, maxIndex))

  const addToCart = (pizza) => {
    setCart(prev => [...prev, pizza])
  }

  // Scroll mobile carousel to card by index
  const scrollToCard = (i) => {
    if (!scrollRef.current) return
    const card = scrollRef.current.children[i]
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
  }

  // Track active dot on mobile via scroll position
  const [mobileIndex, setMobileIndex] = useState(0)
  const handleScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, offsetWidth } = scrollRef.current
    const cardWidth = scrollRef.current.children[0]?.offsetWidth || offsetWidth
    setMobileIndex(Math.round(scrollLeft / cardWidth))
  }

  const visible = PIZZAS.slice(index, index + VISIBLE)

  return (
    <div className="mt-24 px-4 sm:px-8 md:px-12 lg:px-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-2">
          The OGs
        </p>
        <h1 className="text-gray-900 text-4xl md:text-5xl font-bold">
          Our Top Sellers
        </h1>
      </div>

      {/* ── MOBILE: horizontal scroll snap carousel ── */}
      <div className="md:hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth -mx-4 px-4 pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PIZZAS.map((pizza) => (
            <div
              key={pizza.id}
              className="snap-start flex-shrink-0 w-[78vw] sm:w-[55vw] bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col flex-1 p-5 gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-gray-900 text-lg font-semibold leading-snug">
                    {pizza.name}
                  </h2>
                  <span className="text-[#C8394A] font-bold text-lg whitespace-nowrap">
                    ${pizza.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">
                  {pizza.description}
                </p>
                <button
                  onClick={() => addToCart(pizza)}
                  className="mt-2 flex items-center justify-center gap-2 bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-200"
                >
                  <MdAddShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile dots */}
        <div className="flex justify-center gap-2 mt-4">
          {PIZZAS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setMobileIndex(i); scrollToCard(i) }}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                i === mobileIndex ? 'bg-[#C8394A]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ── DESKTOP: arrow-controlled 3-up grid carousel ── */}
      <div className="hidden md:block relative max-w-6xl mx-auto">

        <button
          onClick={prev}
          disabled={index === 0}
          className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow flex items-center justify-center text-gray-700 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
        >
          <HiChevronLeft size={22} />
        </button>

        <div className="grid grid-cols-3 gap-6 overflow-hidden">
          {visible.map((pizza) => (
            <div
              key={pizza.id}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              <div className="h-52 w-full overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col flex-1 p-5 gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-gray-900 text-lg font-semibold leading-snug">
                    {pizza.name}
                  </h2>
                  <span className="text-[#C8394A] font-bold text-lg whitespace-nowrap">
                    ${pizza.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">
                  {pizza.description}
                </p>
                <button
                  onClick={() => addToCart(pizza)}
                  className="mt-2 flex items-center justify-center gap-2 bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-200"
                >
                  <MdAddShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          disabled={index === maxIndex}
          className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 shadow flex items-center justify-center text-gray-700 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
        >
          <HiChevronRight size={22} />
        </button>

        {/* Desktop dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors duration-200 ${
                i === index ? 'bg-[#C8394A]' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Cart toast */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 bg-[#C8394A] text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50">
          <MdAddShoppingCart size={18} />
          {cart.length} item{cart.length > 1 ? 's' : ''} in cart
        </div>
      )}

    </div>
  )
}

export default TopSellers