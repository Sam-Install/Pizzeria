import React, { useState } from 'react'
import {
  TbArrowLeft, TbArrowRight, TbEye, TbEyeOff,
  TbMail, TbLock, TbUser, TbPhone, TbCircleCheck, TbPizza
} from 'react-icons/tb'

const STEPS = ['Your Info', 'Security', 'Done']

const INITIAL = {
  name: '', email: '', phone: '',
  password: '', confirmPassword: '',
  showPassword: false, showConfirm: false,
  agreeTerms: false,
}

const Register = () => {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const inputClass = (field) =>
    `w-full bg-white border ${errors[field] ? 'border-[#C8394A]' : 'border-gray-200'} rounded-xl px-4 py-3 pr-11 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#C8394A] transition-colors`

  const validateStep0 = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.password || form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    if (!form.agreeTerms) e.agreeTerms = 'You must agree to the terms to continue'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (step === 0 && !validateStep0()) return
    if (step === 1 && !validateStep1()) return
    setStep(s => s + 1)
  }

  const back = () => {
    setErrors({})
    setStep(s => s - 1)
  }

  const strengthScore = (pwd) => {
    let s = 0
    if (pwd.length >= 8) s++
    if (/[A-Z]/.test(pwd)) s++
    if (/[0-9]/.test(pwd)) s++
    if (/[^A-Za-z0-9]/.test(pwd)) s++
    return s
  }

  const strength = strengthScore(form.password)
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const strengthColor = ['', '#E24B4A', '#EF9F27', '#5DCAA5', '#1D9E75']

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-[#C8394A] text-xs font-semibold uppercase tracking-widest mb-2">LaRosa Pizza</p>
          <h1 className="text-gray-900 text-3xl font-bold mb-1">Create account</h1>
          <p className="text-gray-400 text-sm">Join us and order in seconds next time</p>
        </div>

        {/* Step indicator */}
        {step < 2 && (
          <div className="flex items-center justify-between mb-8 px-2">
            {STEPS.slice(0, 2).map((label, i) => (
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
                {i < 1 && (
                  <div className={`flex-1 h-px mx-3 transition-all duration-300 ${i < step ? 'bg-[#C8394A]' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Card */}
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">

          {/* ── STEP 0: Your Info ── */}
          {step === 0 && (
            <div className="p-8 flex flex-col gap-5">
              <h2 className="text-gray-900 text-xl font-bold mb-1">Tell us about yourself</h2>

              {/* Full Name */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Full Name</label>
                <div className="relative">
                  <input
                    className={inputClass('name')}
                    type="text"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                  />
                  <TbUser size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.name && <p className="text-[#C8394A] text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Email</label>
                <div className="relative">
                  <input
                    className={inputClass('email')}
                    type="email"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={e => update('email', e.target.value)}
                  />
                  <TbMail size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.email && <p className="text-[#C8394A] text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Phone Number</label>
                <div className="relative">
                  <input
                    className={inputClass('phone')}
                    type="tel"
                    placeholder="+254 700 000 000"
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                  />
                  <TbPhone size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.phone && <p className="text-[#C8394A] text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>
          )}

          {/* ── STEP 1: Security ── */}
          {step === 1 && (
            <div className="p-8 flex flex-col gap-5">
              <h2 className="text-gray-900 text-xl font-bold mb-1">Secure your account</h2>

              {/* Password */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    className={inputClass('password')}
                    type={form.showPassword ? 'text' : 'password'}
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={e => update('password', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => update('showPassword', !form.showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label={form.showPassword ? 'Hide password' : 'Show password'}
                  >
                    {form.showPassword ? <TbEyeOff size={17} /> : <TbEye size={17} />}
                  </button>
                </div>
                {errors.password && <p className="text-[#C8394A] text-xs mt-1">{errors.password}</p>}

                {/* Strength bar */}
                {form.password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4].map(i => (
                        <div
                          key={i}
                          className="h-1 flex-1 rounded-full transition-all duration-300"
                          style={{ background: i <= strength ? strengthColor[strength] : '#e5e7eb' }}
                        />
                      ))}
                    </div>
                    <p className="text-xs font-medium" style={{ color: strengthColor[strength] }}>
                      {strengthLabel[strength]}
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Confirm Password</label>
                <div className="relative">
                  <input
                    className={inputClass('confirmPassword')}
                    type={form.showConfirm ? 'text' : 'password'}
                    placeholder="Repeat your password"
                    value={form.confirmPassword}
                    onChange={e => update('confirmPassword', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => update('showConfirm', !form.showConfirm)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label={form.showConfirm ? 'Hide password' : 'Show password'}
                  >
                    {form.showConfirm ? <TbEyeOff size={17} /> : <TbEye size={17} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-[#C8394A] text-xs mt-1">{errors.confirmPassword}</p>}
              </div>

              {/* Terms */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-0.5 flex-shrink-0">
                    <input
                      type="checkbox"
                      checked={form.agreeTerms}
                      onChange={e => update('agreeTerms', e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      onClick={() => update('agreeTerms', !form.agreeTerms)}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-150 cursor-pointer ${
                        form.agreeTerms ? 'bg-[#C8394A] border-[#C8394A]' : 'border-gray-300 bg-white'
                      }`}
                    >
                      {form.agreeTerms && (
                        <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                          <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500 leading-relaxed">
                    I agree to the{' '}
                    <a href="/terms" className="text-[#C8394A] font-semibold hover:underline">Terms of Service</a>
                    {' '}and{' '}
                    <a href="/privacy" className="text-[#C8394A] font-semibold hover:underline">Privacy Policy</a>
                  </span>
                </label>
                {errors.agreeTerms && <p className="text-[#C8394A] text-xs mt-1">{errors.agreeTerms}</p>}
              </div>
            </div>
          )}

          {/* ── STEP 2: Done ── */}
          {step === 2 && (
            <div className="p-8 flex flex-col items-center gap-6 text-center">
              <div className="w-20 h-20 rounded-full bg-[#fff5f6] flex items-center justify-center">
                <TbCircleCheck size={44} className="text-[#C8394A]" />
              </div>
              <div>
                <h2 className="text-gray-900 text-2xl font-bold mb-2">You're all set!</h2>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                  Welcome, {form.name.split(' ')[0]}! Your account has been created.
                  We'll send a confirmation to{' '}
                  <span className="text-gray-700 font-medium">{form.email}</span>.
                </p>
              </div>

              {/* Summary pill */}
              <div className="w-full bg-gray-50 rounded-2xl p-4 text-left flex flex-col gap-2">
                {[
                  { label: 'Name', value: form.name },
                  { label: 'Email', value: form.email },
                  { label: 'Phone', value: form.phone },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-400">{label}</span>
                    <span className="text-gray-700 font-medium">{value}</span>
                  </div>
                ))}
              </div>

              
              <a  href="/login"
                className="w-full bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-semibold py-3 rounded-xl transition-colors text-center block"
              >
                Go to login
              </a>
              
             <a   href="/order"
                className="text-[#C8394A] text-sm font-semibold hover:underline flex items-center gap-1"
              >
                Start ordering <TbPizza size={16} />
              </a>
            </div>
          )}

          {/* Nav buttons */}
          {step < 2 && (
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
                {step === 1 ? 'Create Account' : 'Continue'} <TbArrowRight size={18} />
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        {step < 2 && (
          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{' '}
            <a href="/login" className="text-[#C8394A] font-semibold hover:underline">Sign in</a>
          </p>
        )}

      </div>
    </section>
  )
}

export default Register