import React, { useState } from 'react'
import { MdAddShoppingCart } from 'react-icons/md'

const MENU = [
  {
    id: 1,
    category: 'classic',
    name: 'Margherita Classica',
    description: 'San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil. The one that started it all.',
    price: 14.99,
    tags: ['Vegetarian'],
    image: null,
  },
  {
    id: 2,
    category: 'classic',
    name: 'Diavola',
    description: 'Spicy Calabrian salami, tomato, fior di latte, chili flakes. For those who like it hot.',
    price: 17.99,
    tags: ['Spicy'],
    image: null,
  },
  {
    id: 3,
    category: 'classic',
    name: 'Prosciutto e Funghi',
    description: 'Parma ham, wild mushrooms, mozzarella, rosemary, garlic oil. A crowd-pleasing Italian classic.',
    price: 18.99,
    tags: [],
    image: null,
  },
  {
    id: 4,
    category: 'signature',
    name: 'Quattro Formaggi',
    description: 'Mozzarella, gorgonzola, parmesan, ricotta. A rich, creamy four-cheese masterpiece.',
    price: 18.99,
    tags: ['Vegetarian'],
    image: null,
  },
  {
    id: 5,
    category: 'signature',
    name: 'Truffle Funghi',
    description: 'Wild mushrooms, truffle oil, mozzarella, thyme, garlic. Earthy, aromatic, unforgettable.',
    price: 21.99,
    tags: ["Chef's Pick"],
    image: null,
  },
  {
    id: 6,
    category: 'signature',
    name: 'Prosciutto e Rucola',
    description: 'Parma ham, wild rocket, shaved parmesan, cherry tomatoes, olive oil.',
    price: 19.99,
    tags: [],
    image: null,
  },
  {
    id: 7,
    category: 'signature',
    name: 'Nduja & Honey',
    description: 'Spicy spreadable salami, stracciatella, wild honey, chilli flakes. Sweet heat in every bite.',
    price: 22.99,
    tags: ['Spicy', "Chef's Pick"],
    image: null,
  },
  {
    id: 8,
    category: 'vegan',
    name: 'Garden Verde',
    description: 'Roasted courgette, peppers, red onion, olives, cherry tomato, vegan mozzarella, basil oil.',
    price: 15.99,
    tags: ['Vegan', 'Gluten-free option'],
    image: null,
  },
  {
    id: 9,
    category: 'vegan',
    name: 'Smoky Aubergine',
    description: 'Flame-roasted aubergine, sundried tomato, capers, smoked paprika, vegan cheese, fresh mint.',
    price: 16.99,
    tags: ['Vegan'],
    image: null,
  },
  {
    id: 10,
    category: 'vegan',
    name: 'Truffle Bianca',
    description: 'White base, artichoke hearts, truffle oil, pine nuts, vegan ricotta, lemon zest.',
    price: 18.99,
    tags: ['Vegan', "Chef's Pick"],
    image: null,
  },
]

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'classic', label: 'Classic' },
  { key: 'signature', label: 'Signature' },
  { key: 'vegan', label: 'Vegan' },
]

const SECTION_META = {
  classic:   { label: 'Classic',   badge: 'Timeless favourites', badgeClass: 'bg-red-100 text-red-800' },
  signature: { label: 'Signature', badge: "Chef's creations",    badgeClass: 'bg-orange-100 text-orange-800' },
  vegan:     { label: 'Vegan',     badge: 'Plant-based',         badgeClass: 'bg-green-100 text-green-700' },
}

const ImagePlaceholder = () => (
  <div className="w-full h-48 bg-gray-100 flex flex-col items-center justify-center gap-1 text-gray-400">
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4-4a3 3 0 014 0l4 4m-4-4l2-2a3 3 0 014 0l2 2M14 8a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
    <span className="text-xs">Your image here</span>
  </div>
)

const Menu = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [cart, setCart] = useState([])
  const [toastName, setToastName] = useState('')
  const [showToast, setShowToast] = useState(false)
  const toastTimer = React.useRef(null)

  const addToCart = (pizza) => {
    setCart(prev => [...prev, pizza])
    setToastName(pizza.name)
    setShowToast(true)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setShowToast(false), 2800)
  }

  const visibleCategories = ['classic', 'signature', 'vegan'].filter(
    c => activeTab === 'all' || activeTab === c
  )

  return (
    <div className="mt-24 px-4 sm:px-8 md:px-12 lg:px-16 pb-24">

      {/* Heading */}
      <div className="text-center mb-10">
        <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-2">
          Our Menu
        </p>
        <h1 className="text-gray-900 text-4xl md:text-5xl font-bold mb-3">
          Made with fire &amp; love
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          Every pizza is hand-stretched, stone-baked, and made with ingredients that actually matter.
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex justify-center gap-3 mb-10 flex-wrap">
        {CATEGORIES.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors duration-200 ${
              activeTab === key
                ? 'bg-[#C8394A] border-[#C8394A] text-white'
                : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Sections */}
      {visibleCategories.map(cat => {
        const items = MENU.filter(p => p.category === cat)
        const meta = SECTION_META[cat]
        return (
          <div key={cat} className="mb-12 max-w-6xl mx-auto">

            {/* Section header */}
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-gray-900 text-xl font-semibold whitespace-nowrap">
                {meta.label}
              </h2>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${meta.badgeClass}`}>
                {meta.badge}
              </span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map(pizza => (
                <div
                  key={pizza.id}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
                >
                  {pizza.image
                    ? <img src={pizza.image} alt={pizza.name} className="w-full h-48 object-cover" />
                    : <ImagePlaceholder />
                  }

                  <div className="flex flex-col flex-1 p-5 gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-gray-900 text-base font-semibold leading-snug">
                        {pizza.name}
                      </h3>
                      <span className="text-[#C8394A] font-bold text-base whitespace-nowrap">
                        ${pizza.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed flex-1">
                      {pizza.description}
                    </p>

                    {pizza.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {pizza.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-xs px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      onClick={() => addToCart(pizza)}
                      className="mt-1 flex items-center justify-center gap-2 bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-200"
                    >
                      <MdAddShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      {/* Cart toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50">
          <MdAddShoppingCart size={18} />
          {toastName} added · {cart.length} item{cart.length !== 1 ? 's' : ''} in cart
        </div>
      )}
    </div>
  )
}

export default Menu