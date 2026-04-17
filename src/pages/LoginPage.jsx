import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

export default function LoginPage() {
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const [tab, setTab]       = useState('login')   
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const [loginForm, setLoginForm]   = useState({ email: '', password: '' })
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' })

  const setL = (k) => (e) => setLoginForm((f) => ({ ...f, [k]: e.target.value }))
  const setS = (k) => (e) => setSignupForm((f) => ({ ...f, [k]: e.target.value }))

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    if (!loginForm.email || !loginForm.password) { setError('Please fill in all fields.'); return }
    try {
      setLoading(true)
      login(loginForm.email, loginForm.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    const { name, email, password } = signupForm
    if (!name || !email || !password) { setError('Please fill in all fields.'); return }
    try {
      setLoading(true)
      signup(name, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-app flex items-center justify-center p-4">
      <div className="bg-surface border border-theme rounded-lg p-8 w-full max-w-[420px] shadow-theme-lg">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-7">
          <div className="w-9 h-9 rounded-[8px] bg-accent flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
              <path d="M2 5h14v2H2zM2 9h10v2H2zM2 13h7v2H2z" />
            </svg>
          </div>
          <span className="font-serif text-[22px] text-primary">Task Management</span>
        </div>

        {/* Tabs */}
        <div className="flex bg-surface2 rounded-[8px] p-1 gap-1 mb-6">
          {['login', 'signup'].map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError('') }}
              className={[
                'flex-1 py-2 text-[14px] font-medium rounded-[6px] transition-all duration-150 cursor-pointer',
                tab === t
                  ? 'bg-surface text-primary shadow-theme'
                  : 'text-secondary hover:text-primary',
              ].join(' ')}
            >
              {t === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="bg-[var(--danger-light)] text-[var(--danger)] border border-[color-mix(in_srgb,var(--danger)_30%,transparent)] rounded-[8px] px-4 py-2.5 text-[13px] mb-4">
            {error}
          </div>
        )}

        {/* Login form */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="enter your email"
              value={loginForm.email}
              onChange={setL('email')}
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="Your password"
              value={loginForm.password}
              onChange={setL('password')}
              autoComplete="current-password"
            />
            <Button variant="primary" fullWidth type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>
        )}

        {/* Signup form */}
        {tab === 'signup' && (
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              value={signupForm.name}
              onChange={setS('name')}
              autoComplete="name"
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@gmail.com"
              value={signupForm.email}
              onChange={setS('email')}
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="Min. 6 characters"
              value={signupForm.password}
              onChange={setS('password')}
              autoComplete="new-password"
            />
            <Button variant="primary" fullWidth type="submit" disabled={loading}>
              {loading ? 'Creating account…' : 'Create Account'}
            </Button>
          </form>
        )}

        <p className="text-center text-[12px] text-tertiary mt-4">
          Task Management
        </p>
      </div>
    </div>
  )
}
