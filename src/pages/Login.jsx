import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DEMO_USER } from '../data/seedData'

export default function Login() {
  const navigate = useNavigate()
  const { login, loginDemo, register } = useApp()
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const [signIn, setSignIn] = useState({ email: '', password: '' })
  const [signUp, setSignUp] = useState({
    name: '',
    businessName: '',
    category: '',
    email: '',
    password: '',
  })

  const handleDemo = () => {
    setError('')
    loginDemo()
    navigate('/app')
  }

  const fillDemo = () => {
    setMode('signin')
    setSignIn({ email: DEMO_USER.email, password: DEMO_USER.password })
    setError('')
  }

  const onSignIn = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    const res = login({ email: signIn.email.trim(), password: signIn.password })
    setBusy(false)
    if (res.ok) navigate('/app')
    else setError(res.error || 'Could not sign in.')
  }

  const onSignUp = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    const res = register({
      name: signUp.name.trim(),
      businessName: signUp.businessName.trim(),
      category: signUp.category.trim(),
      email: signUp.email.trim(),
      password: signUp.password,
    })
    setBusy(false)
    if (res.ok) navigate('/app')
    else setError(res.error || 'Could not create account.')
  }

  return (
    <div className="min-h-screen bg-linen text-espresso flex flex-col">
      {/* Top bar */}
      <header className="px-5 sm:px-8 py-4 flex items-center justify-between border-b border-hairline/70 bg-linen/90">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-espresso">MarketMate</span>
          <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-crimson">AI</span>
        </Link>
        <Link to="/" className="text-sm text-umber hover:text-espresso transition-colors">
          Back to home
        </Link>
      </header>

      <div className="flex-1 grid lg:grid-cols-2 min-h-0">
        {/* Left panel */}
        <div className="relative bg-parchment border-b lg:border-b-0 lg:border-r border-hairline overflow-hidden flex flex-col justify-between p-8 sm:p-10 lg:p-14 paper-grain">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#E8DDD0] rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-40 h-40 border border-hairline/70 rotate-6 pointer-events-none" />

          <div className="relative">
            <p className="label text-clay mb-5 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-clay/60" />
              Welcome to your workspace
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl leading-[1.1] text-espresso max-w-lg">
              Good marketing starts with knowing your <span className="italic text-crimson">business.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-umber max-w-md">
              MarketMate helps independent brands turn products into margin-safe campaigns, buyer-first hooks, and a weekly plan you can actually follow.
            </p>
          </div>

          <div className="relative mt-12 space-y-6">
            <div className="bg-ivory/80 border border-hairline p-5 max-w-md">
              <p className="label mb-3 text-clay">Try it instantly</p>
              <p className="font-serif text-xl text-espresso mb-1">Noor & Hue Cosmetics</p>
              <p className="text-sm text-umber mb-4 leading-relaxed">
                An indie makeup brand in Jaipur — pre-loaded with products, campaigns, and real metrics so you can explore every feature.
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={handleDemo} className="btn-primary text-sm">
                  <Sparkles size={15} />
                  One-click demo workspace
                </button>
                <button onClick={fillDemo} className="btn-secondary text-sm">
                  Fill demo credentials
                </button>
              </div>
              <p className="mt-4 text-[11px] text-umber/80">
                Demo login: <span className="font-medium text-umber">{DEMO_USER.email}</span> / <span className="font-medium text-umber">{DEMO_USER.password}</span>
              </p>
            </div>

            <div className="flex gap-8 text-sm text-umber">
              <div>
                <p className="font-serif text-2xl text-espresso tabular-nums">15 min</p>
                <p className="text-xs mt-1">to plan your week</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-espresso tabular-nums">3</p>
                <p className="text-xs mt-1">channels, one campaign</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-espresso tabular-nums">₹0</p>
                <p className="text-xs mt-1">to start</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14 bg-linen">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <p className="label text-clay mb-3">Your account</p>
              <h2 className="font-serif text-3xl text-espresso">
                {mode === 'signin' ? 'Welcome back.' : 'Create your workspace.'}
              </h2>
              <p className="mt-2 text-sm text-umber leading-relaxed">
                {mode === 'signin'
                  ? 'Sign in to pick up where you left off.'
                  : 'Set up your brand in under a minute. No credit card needed.'}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-hairline mb-6">
              <button
                onClick={() => { setMode('signin'); setError(''); }}
                className={`px-1 py-3 mr-6 text-sm font-semibold border-b-2 transition-colors ${
                  mode === 'signin' ? 'border-crimson text-espresso' : 'border-transparent text-umber hover:text-espresso'
                }`}
              >
                Sign in
              </button>
              <button
                onClick={() => { setMode('signup'); setError(''); }}
                className={`px-1 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  mode === 'signup' ? 'border-crimson text-espresso' : 'border-transparent text-umber hover:text-espresso'
                }`}
              >
                Create account
              </button>
            </div>

            {error && (
              <div className="mb-5 px-4 py-3 border border-[#E6C9C5] bg-[#FBF1EF] text-sm text-[#8C2F28]">
                {error}
              </div>
            )}

            {mode === 'signin' ? (
              <form onSubmit={onSignIn} className="space-y-5">
                <div>
                  <label htmlFor="signin-email" className="label mb-2">Email address</label>
                  <input
                    id="signin-email"
                    type="email"
                    className="input"
                    placeholder="you@yourbrand.com"
                    value={signIn.email}
                    onChange={(e) => setSignIn({ ...signIn, email: e.target.value })}
                    required
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label htmlFor="signin-password" className="label mb-2">Password</label>
                  <div className="relative">
                    <input
                      id="signin-password"
                      type={showPassword ? 'text' : 'password'}
                      className="input pr-10"
                      placeholder="Enter your password"
                      value={signIn.password}
                      onChange={(e) => setSignIn({ ...signIn, password: e.target.value })}
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-umber hover:text-espresso"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={busy} className="btn-primary w-full">
                  {busy ? 'Signing in…' : 'Sign in to workspace'}
                  {!busy && <ArrowRight size={16} />}
                </button>
                <p className="text-xs text-umber text-center">
                  New here?{' '}
                  <button type="button" onClick={() => { setMode('signup'); setError(''); }} className="text-crimson font-semibold hover:underline">
                    Create a free account
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={onSignUp} className="space-y-5">
                <div>
                  <label htmlFor="signup-name" className="label mb-2">Your name</label>
                  <input
                    id="signup-name"
                    type="text"
                    className="input"
                    placeholder="Aanya Sharma"
                    value={signUp.name}
                    onChange={(e) => setSignUp({ ...signUp, name: e.target.value })}
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="signup-business" className="label mb-2">Business name</label>
                    <input
                      id="signup-business"
                      type="text"
                      className="input"
                      placeholder="Noor & Hue Cosmetics"
                      value={signUp.businessName}
                      onChange={(e) => setSignUp({ ...signUp, businessName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="signup-category" className="label mb-2">Business category</label>
                    <select
                      id="signup-category"
                      className="input"
                      value={signUp.category}
                      onChange={(e) => setSignUp({ ...signUp, category: e.target.value })}
                      required
                    >
                      <option value="">Select a category</option>
                      <option value="Indie Beauty & Makeup">Indie Beauty & Makeup</option>
                      <option value="Food & Beverage">Food & Beverage</option>
                      <option value="Fashion & Accessories">Fashion & Accessories</option>
                      <option value="Home & Lifestyle">Home & Lifestyle</option>
                      <option value="Wellness & Fitness">Wellness & Fitness</option>
                      <option value="Services">Services</option>
                      <option value="Other small business">Other small business</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="signup-email" className="label mb-2">Email address</label>
                  <input
                    id="signup-email"
                    type="email"
                    className="input"
                    placeholder="you@yourbrand.com"
                    value={signUp.email}
                    onChange={(e) => setSignUp({ ...signUp, email: e.target.value })}
                    required
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label htmlFor="signup-password" className="label mb-2">Password</label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      className="input pr-10"
                      placeholder="At least 6 characters"
                      value={signUp.password}
                      onChange={(e) => setSignUp({ ...signUp, password: e.target.value })}
                      required
                      minLength={6}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-umber hover:text-espresso"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-umber leading-relaxed">
                  By creating an account you’re setting up a local demo workspace. Your data is stored in this browser.
                </p>
                <button type="submit" disabled={busy} className="btn-primary w-full">
                  {busy ? 'Creating workspace…' : 'Create my workspace'}
                  {!busy && <ArrowRight size={16} />}
                </button>
                <p className="text-xs text-umber text-center">
                  Already have an account?{' '}
                  <button type="button" onClick={() => { setMode('signin'); setError(''); }} className="text-crimson font-semibold hover:underline">
                    Sign in
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
