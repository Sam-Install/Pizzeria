import React, { useState } from 'react'
import {
  TbArrowLeft, TbEye, TbEyeOff, TbMail, TbLock,
  TbUser, TbShieldLock, TbCircleCheck
} from 'react-icons/tb'

const VIEWS = { LOGIN: 'login', FORGOT: 'forgot', RESET_SENT: 'reset_sent', NEW_PASSWORD: 'new_password' }

const INITIAL = {
  role: 'customer',
  email: '', password: '',
  resetEmail: '',
  newPassword: '', confirmPassword: '',
  showPassword: false, showNewPassword: false,
}

const Login = () => {
  const [view, setView] = useState(VIEWS.LOGIN)
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const inputClass = (field) =>
    `w-full bg-white border ${errors[field] ? 'border-[#C8394A]' : 'border-gray-200'} rounded-xl px-4 py-3 pr-11 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#C8394A] transition-colors`

  const validateEmail = (val) => /\S+@\S+\.\S+/.test(val)

  const handleLogin = () => {
    const e = {}
    if (!form.email.trim() || !validateEmail(form.email)) e.email = 'Enter a valid email address'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    if (Object.keys(e).length === 0) {
      // TODO: connect to your auth logic here
      console.log('Login as', form.role, form.email)
    }
  }

  const handleForgot = () => {
    if (!form.resetEmail.trim() || !validateEmail(form.resetEmail)) {
      setErrors({ resetEmail: 'Enter a valid email address' })
      return
    }
    setErrors({})
    setView(VIEWS.RESET_SENT)
  }

  const handleNewPassword = () => {
    const e = {}
    if (!form.newPassword) e.newPassword = 'Please enter a password'
    if (form.newPassword !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    if (Object.keys(e).length === 0) {
      // TODO: connect to your reset logic here
      setView(VIEWS.LOGIN)
    }
  }

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* ── LOGIN ── */}
        {view === VIEWS.LOGIN && (
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8">

            {/* Header */}
            <div className="text-center mb-8">
              <p className="text-[#C8394A] text-xs font-semibold uppercase tracking-widest mb-2">LaRosa Pizza</p>
              <h1 className="text-gray-900 text-3xl font-bold mb-1">Welcome back</h1>
              <p className="text-gray-400 text-sm">Sign in to your account</p>
            </div>

            {/* Role toggle */}
            <div className="flex gap-3 mb-6">
              {[
                { key: 'customer', label: 'Customer', Icon: TbUser },
                { key: 'admin', label: 'Admin', Icon: TbShieldLock },
              ].map(({ key, label, Icon }) => (
                <button
                  key={key}
                  onClick={() => update('role', key)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${
                    form.role === key
                      ? 'bg-[#C8394A] border-[#C8394A] text-white'
                      : 'bg-white border-gray-200 text-gray-500 hover:border-[#C8394A]/40'
                  }`}
                >
                  <Icon size={17} /> {label}
                </button>
              ))}
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-4">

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
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  />
                  <TbMail size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.email && <p className="text-[#C8394A] text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Password</label>
                <div className="relative">
                  <input
                    className={inputClass('password')}
                    type={form.showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => update('password', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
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
                <button
                  onClick={() => { setErrors({}); setView(VIEWS.FORGOT) }}
                  className="text-[#C8394A] text-xs font-semibold mt-1.5 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button
                onClick={handleLogin}
                className="w-full bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-semibold py-3 rounded-xl transition-colors mt-1"
              >
                Sign in
              </button>
            </div>

            <div className="border-t border-gray-100 mt-6 pt-5 text-center">
              <p className="text-sm text-gray-400">
                Don't have an account?{' '}
                <a href="/register" className="text-[#C8394A] font-semibold hover:underline">Sign up</a>
              </p>
            </div>
          </div>
        )}

        {/* ── FORGOT PASSWORD ── */}
        {view === VIEWS.FORGOT && (
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8">
            <button
              onClick={() => { setErrors({}); setView(VIEWS.LOGIN) }}
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-400 hover:text-gray-700 transition-colors mb-6"
            >
              <TbArrowLeft size={17} /> Back to login
            </button>

            <div className="mb-7">
              <h2 className="text-gray-900 text-2xl font-bold mb-1">Reset your password</h2>
              <p className="text-gray-400 text-sm">We'll send a reset link to your email address.</p>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Email</label>
                <div className="relative">
                  <input
                    className={inputClass('resetEmail')}
                    type="email"
                    placeholder="jane@example.com"
                    value={form.resetEmail}
                    onChange={e => update('resetEmail', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleForgot()}
                  />
                  <TbMail size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.resetEmail && <p className="text-[#C8394A] text-xs mt-1">{errors.resetEmail}</p>}
              </div>
              <button
                onClick={handleForgot}
                className="w-full bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-semibold py-3 rounded-xl transition-colors"
              >
                Send reset link
              </button>
            </div>
          </div>
        )}

        {/* ── RESET LINK SENT ── */}
        {view === VIEWS.RESET_SENT && (
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8">
            <div className="flex flex-col items-center text-center gap-5">
              <div className="w-20 h-20 rounded-full bg-[#fff5f6] flex items-center justify-center">
                <TbCircleCheck size={44} className="text-[#C8394A]" />
              </div>
              <div>
                <h2 className="text-gray-900 text-2xl font-bold mb-2">Check your inbox</h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  We've sent a password reset link to{' '}
                  <span className="text-gray-700 font-semibold">{form.resetEmail}</span>.
                  Follow the instructions in the email.
                </p>
              </div>
              <button
                onClick={() => setView(VIEWS.NEW_PASSWORD)}
                className="w-full bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-semibold py-3 rounded-xl transition-colors"
              >
                Set new password
              </button>
              <button
                onClick={() => { setErrors({}); setView(VIEWS.LOGIN) }}
                className="text-gray-400 text-sm hover:text-gray-700 transition-colors"
              >
                Back to login
              </button>
            </div>
          </div>
        )}

        {/* ── NEW PASSWORD ── */}
        {view === VIEWS.NEW_PASSWORD && (
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8">
            <button
              onClick={() => { setErrors({}); setView(VIEWS.FORGOT) }}
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-400 hover:text-gray-700 transition-colors mb-6"
            >
              <TbArrowLeft size={17} /> Back
            </button>

            <div className="mb-7">
              <h2 className="text-gray-900 text-2xl font-bold mb-1">Create new password</h2>
              <p className="text-gray-400 text-sm">Choose a strong password for your account.</p>
            </div>

            <div className="flex flex-col gap-4">

              {/* New password */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">New password</label>
                <div className="relative">
                  <input
                    className={inputClass('newPassword')}
                    type={form.showNewPassword ? 'text' : 'password'}
                    placeholder="At least 8 characters"
                    value={form.newPassword}
                    onChange={e => update('newPassword', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => update('showNewPassword', !form.showNewPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label={form.showNewPassword ? 'Hide password' : 'Show password'}
                  >
                    {form.showNewPassword ? <TbEyeOff size={17} /> : <TbEye size={17} />}
                  </button>
                </div>
                {errors.newPassword && <p className="text-[#C8394A] text-xs mt-1">{errors.newPassword}</p>}
              </div>

              {/* Confirm password */}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Confirm password</label>
                <div className="relative">
                  <input
                    className={inputClass('confirmPassword')}
                    type="password"
                    placeholder="Repeat password"
                    value={form.confirmPassword}
                    onChange={e => update('confirmPassword', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleNewPassword()}
                  />
                  <TbLock size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.confirmPassword && <p className="text-[#C8394A] text-xs mt-1">{errors.confirmPassword}</p>}
              </div>

              <button
                onClick={handleNewPassword}
                className="w-full bg-[#C8394A] hover:bg-[#b02f40] text-white text-sm font-semibold py-3 rounded-xl transition-colors mt-1"
              >
                Update password
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}

export default Login