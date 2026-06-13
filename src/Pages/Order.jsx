import React, { useState } from 'react'
import {
  TbArrowRight, TbArrowLeft, TbCircleCheck, TbBike,
  TbBuildingStore, TbCreditCard, TbCash, TbUser, TbUserPlus, TbPizza
} from 'react-icons/tb'

const PIZZAS = [
  { id: 1, name: 'Margherita Classica', price: 1899, category: 'Classic' },
  { id: 2, name: 'Diavola', price: 2299, category: 'Classic' },
  { id: 3, name: 'Prosciutto e Funghi', price: 2499, category: 'Classic' },
  { id: 4, name: 'Quattro Formaggi', price: 2499, category: 'Signature' },
  { id: 5, name: 'Truffle Funghi', price: 2799, category: 'Signature' },
  { id: 6, name: 'Prosciutto e Rucola', price: 2599, category: 'Signature' },
  { id: 7, name: 'Nduja & Honey', price: 2999, category: 'Signature' },
  { id: 8, name: 'Garden Verde', price: 1999, category: 'Vegan' },
  { id: 9, name: 'Smoky Aubergine', price: 2199, category: 'Vegan' },
  { id: 10, name: 'Truffle Bianca', price: 2499, category: 'Vegan' },
]

const STEPS = ['Your Details', 'Your Order', 'Checkout', 'Done']

const INITIAL_FORM = {
  name: '', email: '', phone: '', address: '',
  selectedPizzas: [], fulfillment: 'delivery',
  payment: '', cardNumber: '', cardExpiry: '', cardCvc: '',
  createAccount: null, password: '',
}

const fmt = (n) => 'Ksh ' + n.toLocaleString()

const Order = () => {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const togglePizza = (pizza) => {
    setForm(prev => {
      const exists = prev.selectedPizzas.find(p => p.id === pizza.id)
      if (exists) {
        return { ...prev, selectedPizzas: prev.selectedPizzas.filter(p => p.id !== pizza.id) }
      }
      return { ...prev, selectedPizzas: [...prev.selectedPizzas, { ...pizza, qty: 1 }] }
    })
  }

  const changeQty = (id, delta) => {
    setForm(prev => ({
      ...prev,
      selectedPizzas: prev.selectedPizzas
        .map(p => p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p)
    }))
  }

  const total = form.selectedPizzas.reduce((sum, p) => sum + p.price * p.qty, 0)
  const deliveryFee = form.fulfillment === 'delivery' ? 500 : 0

  const validateStep0 = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (form.fulfillment === 'delivery' && !form.address.trim()) e.address = 'Delivery address is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep1 = () => {
    if (form.selectedPizzas.length === 0) {
      setErrors({ pizzas: 'Please select at least one pizza' })
      return false
    }
    return true
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.payment) e.payment = 'Please choose a payment method'
    if (form.payment === 'card') {
      if (!form.cardNumber.trim()) e.cardNumber = 'Card number is required'
      if (!form.cardExpiry.trim()) e.cardExpiry = 'Expiry is required'
      if (!form.cardCvc.trim()) e.cardCvc = 'CVC is required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (step === 0 && !validateStep0()) return
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    setStep(s => s + 1)
  }

  const back = () => setStep(s => s - 1)

  const inputClass = (field) =>
    `w-full bg-white border ${errors[field] ? 'border-[#C8394A]' : 'border-gray-200'} rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#C8394A] transition-colors`

  return (
    <section className="min-h-screen bg-gray-50 px-4 sm:px-8 py-16">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-2">LaRosa Pizza</p>
          <h1 className="text-gray-900 text-4xl font-bold">Place Your Order</h1>
        </div>

        {/* Step indicator */}
        {step < 3 && (
          <div className="flex items-center justify-between mb-10 px-2">
            {STEPS.slice(0, 3).map((label, i) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                    i < step ? 'bg-[#C8394A] text-white'
                    : i === step ? 'bg-[#C8394A] text-white ring-4 ring-[#C8394A]/20'
                    : 'bg-gray-200 text-gray-400'
                  }`}>
                    {i < step ? <TbCircleCheck size={18} /> : i + 1}
                  </div>
                  <span className={`text-xs font-medium ${i === step ? 'text-[#C8394A]' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </div>
                {i < 2 && (
                  <div className={`flex-1 h-px mx-2 ${i < step ? 'bg-[#C8394A]' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Card */}
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">

          {/* ── STEP 0: Your Details ── */}
          {step === 0 && (
            <div className="p-8 flex flex-col gap-5">
              <h2 className="text-gray-900 text-xl font-bold mb-1">Tell us about yourself</h2>

              {/* Fulfillment toggle */}
              <div className="flex gap-3">
                {[
                  { key: 'delivery', label: 'Delivery', icon: <TbBike size={18} /> },
                  { key: 'pickup', label: 'Pick up', icon: <TbBuildingStore size={18} /> },
                ].map(({ key, label, icon }) => (
                  <button
                    key={key}
                    onClick={() => update('fulfillment', key)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${
                      form.fulfillment === key
                        ? 'bg-[#C8394A] border-[#C8394A] text-white'
                        : 'bg-white border-gray-200 text-gray-500 hover:border-[#C8394A]/40'
                    }`}
                  >
                    {icon} {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Full Name</label>
                  <input className={inputClass('name')} placeholder="Jane Doe" value={form.name} onChange={e => update('name', e.target.value)} />
                  {errors.name && <p className="text-[#C8394A] text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Email</label>
                  <input className={inputClass('email')} placeholder="jane@example.com" value={form.email} onChange={e => update('email', e.target.value)} />
                  {errors.email && <p className="text-[#C8394A] text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Phone Number</label>
                  <input className={inputClass('phone')} placeholder="+254 700 000 000" value={form.phone} onChange={e => update('phone', e.target.value)} />
                  {errors.phone && <p className="text-[#C8394A] text-xs mt-1">{errors.phone}</p>}
                </div>
                {form.fulfillment === 'delivery' && (
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Delivery Address</label>
                    <input className={inputClass('address')} placeholder="123 Moi Ave, Nairobi" value={form.address} onChange={e => update('address', e.target.value)} />
                    {errors.address && <p className="text-[#C8394A] text-xs mt-1">{errors.address}</p>}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── STEP 1: Your Order ── */}
          {step === 1 && (
            <div className="p-8 flex flex-col gap-5">
              <h2 className="text-gray-900 text-xl font-bold mb-1">Choose your pizzas</h2>
              {errors.pizzas && <p className="text-[#C8394A] text-sm">{errors.pizzas}</p>}

              {['Classic', 'Signature', 'Vegan'].map(cat => (
                <div key={cat}>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">{cat}</p>
                  <div className="flex flex-col gap-2">
                    {PIZZAS.filter(p => p.category === cat).map(pizza => {
                      const selected = form.selectedPizzas.find(p => p.id === pizza.id)
                      return (
                        <div
                          key={pizza.id}
                          className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-150 ${
                            selected ? 'border-[#C8394A] bg-[#fff5f6]' : 'border-gray-100 hover:border-gray-200'
                          }`}
                          onClick={() => togglePizza(pizza)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              selected ? 'border-[#C8394A] bg-[#C8394A]' : 'border-gray-300'
                            }`}>
                              {selected && <div className="w-2 h-2 rounded-full bg-white" />}
                            </div>
                            <p className="text-sm font-semibold text-gray-800">{pizza.name}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-[#C8394A]">{fmt(pizza.price)}</span>
                            {selected && (
                              <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                                <button onClick={() => changeQty(pizza.id, -1)} className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 font-bold text-sm flex items-center justify-center hover:bg-gray-200">−</button>
                                <span className="text-sm font-bold w-4 text-center">{selected.qty}</span>
                                <button onClick={() => changeQty(pizza.id, 1)} className="w-6 h-6 rounded-full bg-[#C8394A] text-white font-bold text-sm flex items-center justify-center hover:bg-[#b02f40]">+</button>
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}

              {/* Order summary */}
              {form.selectedPizzas.length > 0 && (
                <div className="mt-2 border-t border-gray-100 pt-4 flex flex-col gap-1">
                  {form.selectedPizzas.map(p => (
                    <div key={p.id} className="flex justify-between text-sm text-gray-600">
                      <span>{p.name} × {p.qty}</span>
                      <span>{fmt(p.price * p.qty)}</span>
                    </div>
                  ))}
                  {form.fulfillment === 'delivery' && (
                    <div className="flex justify-between text-sm text-gray-400 mt-1">
                      <span>Delivery fee</span><span>Ksh 500</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-gray-900 mt-2 pt-2 border-t border-gray-100">
                    <span>Total</span>
                    <span className="text-[#C8394A]">{fmt(total + deliveryFee)}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 2: Checkout ── */}
          {step === 2 && (
            <div className="p-8 flex flex-col gap-5">
              <h2 className="text-gray-900 text-xl font-bold mb-1">Payment</h2>

              {/* Order recap */}
              <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-1">
                {form.selectedPizzas.map(p => (
                  <div key={p.id} className="flex justify-between text-sm text-gray-600">
                    <span>{p.name} × {p.qty}</span>
                    <span>{fmt(p.price * p.qty)}</span>
                  </div>
                ))}
                {form.fulfillment === 'delivery' && (
                  <div className="flex justify-between text-sm text-gray-400 mt-1">
                    <span>Delivery fee</span><span>Ksh 500</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-gray-900 mt-2 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-[#C8394A]">{fmt(total + deliveryFee)}</span>
                </div>
              </div>

              {/* Payment method */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 block">Choose payment method</label>
                <div className="flex flex-col gap-2">
                  {[
                    { key: 'card', label: 'Credit / Debit Card', icon: <TbCreditCard size={20} /> },
                    { key: 'cash', label: 'Cash on Delivery / Pickup', icon: <TbCash size={20} /> },
                    { key: 'mpesa', label: 'M-Pesa', icon: <span className="text-base font-bold text-green-600">M</span> },
                  ].map(({ key, label, icon }) => (
                    <button
                      key={key}
                      onClick={() => update('payment', key)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 text-sm font-semibold text-left transition-all duration-150 ${
                        form.payment === key
                          ? 'border-[#C8394A] bg-[#fff5f6] text-gray-900'
                          : 'border-gray-100 text-gray-500 hover:border-gray-200'
                      }`}
                    >
                      <span className="text-[#C8394A]">{icon}</span>
                      {label}
                    </button>
                  ))}
                </div>
                {errors.payment && <p className="text-[#C8394A] text-xs mt-1">{errors.payment}</p>}
              </div>

              {/* Card fields */}
              {form.payment === 'card' && (
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Card Number</label>
                    <input className={inputClass('cardNumber')} placeholder="1234 5678 9012 3456" maxLength={19} value={form.cardNumber} onChange={e => update('cardNumber', e.target.value)} />
                    {errors.cardNumber && <p className="text-[#C8394A] text-xs mt-1">{errors.cardNumber}</p>}
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Expiry</label>
                      <input className={inputClass('cardExpiry')} placeholder="MM / YY" maxLength={7} value={form.cardExpiry} onChange={e => update('cardExpiry', e.target.value)} />
                      {errors.cardExpiry && <p className="text-[#C8394A] text-xs mt-1">{errors.cardExpiry}</p>}
                    </div>
                    <div className="flex-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">CVC</label>
                      <input className={inputClass('cardCvc')} placeholder="123" maxLength={4} value={form.cardCvc} onChange={e => update('cardCvc', e.target.value)} />
                      {errors.cardCvc && <p className="text-[#C8394A] text-xs mt-1">{errors.cardCvc}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 3: Done + Create Account ── */}
          {step === 3 && (
            <div className="p-8 flex flex-col items-center gap-6 text-center">
              <div className="w-20 h-20 rounded-full bg-[#fff5f6] flex items-center justify-center">
                <TbCircleCheck size={44} className="text-[#C8394A]" />
              </div>
              <div>
                <h2 className="text-gray-900 text-2xl font-bold mb-2">Order placed!</h2>
                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                  Thanks, {form.name.split(' ')[0]}! Your order is confirmed and{' '}
                  {form.fulfillment === 'delivery' ? 'on its way to you' : 'will be ready for pickup shortly'}.
                  We'll send updates to <span className="text-gray-700 font-medium">{form.email}</span>.
                </p>
              </div>

              {/* Order summary pill */}
              <div className="w-full bg-gray-50 rounded-2xl p-4 text-left flex flex-col gap-1">
                {form.selectedPizzas.map(p => (
                  <div key={p.id} className="flex justify-between text-sm text-gray-600">
                    <span>{p.name} × {p.qty}</span>
                    <span>{fmt(p.price * p.qty)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-base font-bold text-gray-900 mt-2 pt-2 border-t border-gray-200">
                  <span>Total paid</span>
                  <span className="text-[#C8394A]">{fmt(total + deliveryFee)}</span>
                </div>
              </div>

              {/* Create account prompt */}
              {form.createAccount === null && (
                <div className="w-full border border-gray-100 rounded-2xl p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#fff5f6] flex items-center justify-center">
                      <TbUser size={22} className="text-[#C8394A]" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-gray-900">Save your details?</p>
                      <p className="text-xs text-gray-500">Create a free account to reorder in seconds next time.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => update('createAccount', true)}
                      className="flex-1 bg-[#C8394A] text-white text-sm font-semibold py-3 rounded-xl hover:bg-[#b02f40] transition-colors"
                    >
                      Yes, create account
                    </button>
                    <button
                      onClick={() => update('createAccount', false)}
                      className="flex-1 border border-gray-200 text-gray-500 text-sm font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      No thanks
                    </button>
                  </div>
                </div>
              )}

              {/* Password field */}
              {form.createAccount === true && (
                <div className="w-full flex flex-col gap-3">
                  <p className="text-sm font-semibold text-gray-700 text-left">Choose a password</p>
                  <input
                    type="password"
                    className={inputClass('password')}
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={e => update('password', e.target.value)}
                  />
                  <button className="w-full bg-[#C8394A] text-white text-sm font-semibold py-3 rounded-xl hover:bg-[#b02f40] transition-colors flex items-center justify-center gap-2">
                    <TbUserPlus size={18} /> Create my account
                  </button>
                </div>
              )}

              {form.createAccount === false && (
                <p className="text-gray-400 text-sm flex items-center gap-1">
                  No problem — see you next time <TbPizza size={16} />
                </p>
              )}
            </div>
          )}

          {/* Nav buttons */}
          {step < 3 && (
            <div className={`px-8 pb-8 flex ${step > 0 ? 'justify-between' : 'justify-end'}`}>
              {step > 0 && (
                <button
                  onClick={back}
                  className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-gray-700 transition-colors"
                >
                  <TbArrowLeft size={18} /> Back
                </button>
              )}
              <button
                onClick={next}
                className="flex items-center gap-2 bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-semibold px-7 py-3 rounded-xl transition-colors"
              >
                {step === 2 ? 'Place Order' : 'Continue'} <TbArrowRight size={18} />
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}

export default Order