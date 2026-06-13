import React, { useState } from 'react'
import {
  LuMapPin,
  LuClock3,
  LuPhone,
  LuSend,
  LuTwitter,
  LuFacebook,
  LuInstagram,
} from 'react-icons/lu'

const INFO = [
  {
    icon: LuMapPin,
    label: 'Find us',
    value: 'Moi Avenue, Nairobi CBD',
  },
  {
    icon: LuClock3,
    label: 'Hours',
    value: 'Mon – Sun · 9:00 am – 12:00 am',
  },
  {
    icon: LuPhone,
    label: 'Call us',
    value: '0757 854 321',
  },
]

const SOCIALS = [
  {
    icon: LuTwitter,
    label: 'X (Twitter)',
    handle: '@yourpizzeria',
    href: 'https://x.com',
    color: 'bg-black text-white',
  },
  {
    icon: LuFacebook,
    label: 'Facebook',
    handle: 'Your Pizzeria',
    href: 'https://facebook.com',
    color: 'bg-[#1877F2] text-white',
  },
  {
    icon: LuInstagram,
    label: 'Instagram',
    handle: '@yourpizzeria',
    href: 'https://instagram.com',
    color: 'bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white',
  },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSent(true)
  }

  return (
    <div className="mt-24 px-4 sm:px-8 md:px-12 lg:px-16 pb-24">

      {/* ── Header ── */}
      <div className="max-w-2xl mb-14">
        <p className="text-[#C8394A] text-sm font-semibold uppercase tracking-widest mb-3">
          Get in touch
        </p>
        <h1 className="text-gray-900 text-5xl md:text-6xl font-bold leading-tight tracking-tight">
          Say hello.
        </h1>
        <p className="mt-4 text-gray-500 text-lg leading-relaxed">
          Whether it's an enquiry or you're just showing love — feel free to
          send us a message. We read every one.
        </p>
      </div>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl">

        {/* ── Left: Form ── */}
        <div className="lg:col-span-3">
          {sent ? (
            <div className="flex flex-col items-start gap-3 py-16">
              <div className="w-12 h-12 rounded-full bg-[#C8394A]/10 flex items-center justify-center">
                <LuSend size={20} className="text-[#C8394A]" />
              </div>
              <h2 className="text-gray-900 text-2xl font-bold">Message sent!</h2>
              <p className="text-gray-500 text-base">
                Thanks, {form.name.split(' ')[0]}. We'll get back to you shortly.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}
                className="mt-2 text-sm text-[#C8394A] font-medium hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#C8394A] focus:ring-2 focus:ring-[#C8394A]/10 transition"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@email.com"
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#C8394A] focus:ring-2 focus:ring-[#C8394A]/10 transition"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what's on your mind..."
                  rows={6}
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#C8394A] focus:ring-2 focus:ring-[#C8394A]/10 transition resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="self-start flex items-center gap-2.5 bg-[#C8394A] hover:bg-[#b02f40] active:scale-95 text-white text-sm font-semibold px-8 py-3.5 rounded-xl transition-all duration-200"
              >
                <LuSend size={16} />
                Send message
              </button>
            </form>
          )}

          {/* ── Info strip ── */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {INFO.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="flex flex-col gap-3 bg-gray-50 border border-gray-100 rounded-2xl p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#C8394A]/10 flex items-center justify-center">
                    <Icon size={17} className="text-[#C8394A]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-gray-800 leading-snug">
                      {item.value}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Right: Socials card ── */}
        <div className="lg:col-span-2">
          <div className="bg-[#111] rounded-3xl overflow-hidden h-full min-h-[400px] flex flex-col"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 80% 20%, rgba(200,57,74,0.18) 0%, transparent 70%), #111',
            }}
          >
            <div className="p-8 flex flex-col flex-1">
              <p className="text-[#C8394A] text-xs font-semibold uppercase tracking-widest mb-3">
                Community
              </p>
              <h2 className="text-white text-3xl font-bold leading-tight mb-2">
                Join the culture.
              </h2>
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                Follow along for daily specials, behind-the-scenes moments, and
                the occasional slice giveaway.
              </p>

              <div className="flex flex-col gap-3 mt-auto">
                {SOCIALS.map((s, i) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 bg-white/6 hover:bg-white/12 border border-white/8 rounded-2xl px-5 py-4 transition-all duration-200 group"
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}>
                        <Icon size={17} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold leading-none mb-0.5">
                          {s.label}
                        </p>
                        <p className="text-white/40 text-xs truncate">{s.handle}</p>
                      </div>
                      <svg
                        className="text-white/20 group-hover:text-white/50 transition-colors shrink-0"
                        width="16" height="16" viewBox="0 0 16 16" fill="none"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contact