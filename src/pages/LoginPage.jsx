import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, Briefcase, ShieldCheck, Eye, EyeOff, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { MOCK_CREDENTIALS } from '../data/mockData'
import { Sun, Moon } from 'lucide-react'
import toast from 'react-hot-toast'

const ROLES = [
  {
    key:         'student',
    label:       'Student',
    tagline:     'Access your courses and track your progress',
    icon:        GraduationCap,
    gradient:    'from-primary-700 to-primary-500',
    ring:        'ring-primary-300 dark:ring-primary-700',
    btnClass:    'btn-primary',
    hintColor:   'text-primary-700 dark:text-primary-400',
    hint:        MOCK_CREDENTIALS.student,
  },
  {
    key:         'trainer',
    label:       'Trainer',
    tagline:     'Create courses and manage your students',
    icon:        Briefcase,
    gradient:    'from-amber-600 to-amber-400',
    ring:        'ring-amber-300 dark:ring-amber-700',
    btnClass:    'btn-secondary',
    hintColor:   'text-amber-700 dark:text-amber-400',
    hint:        MOCK_CREDENTIALS.trainer,
  },
  {
    key:         'admin',
    label:       'Admin',
    tagline:     'Oversee users, courses, and platform settings',
    icon:        ShieldCheck,
    gradient:    'from-slate-700 to-slate-500',
    ring:        'ring-slate-300 dark:ring-slate-600',
    btnClass:    'bg-slate-700 hover:bg-slate-800 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 active:scale-95 shadow-sm',
    hintColor:   'text-slate-600 dark:text-slate-400',
    hint:        MOCK_CREDENTIALS.admin,
  },
]

function LoginCard({ role, onLogin }) {
  const [email, setEmail]       = useState(role.hint.email)
  const [password, setPassword] = useState(role.hint.password)
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const Icon = role.icon

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 400)) // simulate network
    const result = onLogin(email.trim(), password)
    if (!result.ok) {
      toast.error(result.error)
    }
    setLoading(false)
  }

  return (
    <div className={`card p-6 flex flex-col gap-5 ring-1 ${role.ring} hover:shadow-card-hover transition-all duration-200`}>
      {/* Header */}
      <div className="flex flex-col items-center gap-3">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-md`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-900 dark:text-slate-100">
            {role.label} Login
          </h2>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">{role.tagline}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div>
          <label className="label">Email Address</label>
          <input
            type="email"
            className="input-field"
            placeholder="you@sbr.edu.ph"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoComplete="username"
          />
        </div>

        <div>
          <label className="label">Password</label>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              className="input-field pr-10"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-300"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`${role.btnClass} mt-1 flex items-center justify-center gap-2 disabled:opacity-60`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Signing in…
            </span>
          ) : (
            <>
              <LogIn className="w-4 h-4" />
              Sign in as {role.label}
            </>
          )}
        </button>
      </form>

      {/* Demo hint */}
      <div className="rounded-lg bg-gray-50 dark:bg-slate-700/50 p-3 border border-dashed border-gray-200 dark:border-slate-600">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-1">
          Demo Credentials
        </p>
        <p className={`text-xs font-mono ${role.hintColor}`}>{role.hint.email}</p>
        <p className={`text-xs font-mono ${role.hintColor}`}>{role.hint.password}</p>
      </div>
    </div>
  )
}

export default function LoginPage() {
  const { login }    = useAuth()
  const { isDark, toggleDark } = useTheme()
  const navigate     = useNavigate()

  function handleLogin(email, password) {
    const result = login(email, password)
    if (result.ok) {
      const roleRoutes = { student: '/student', trainer: '/trainer', admin: '/admin' }
      toast.success(`Welcome back! Signing in as ${result.role}…`)
      navigate(roleRoutes[result.role] ?? '/')
    }
    return result
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50/40 to-amber-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-700 flex items-center justify-center">
            <span className="text-white font-black text-sm">SBR</span>
          </div>
          <span className="font-extrabold text-primary-700 dark:text-primary-400 text-sm hidden sm:block">
            SBR Tetci Bohol
          </span>
        </div>
        <button
          onClick={toggleDark}
          className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Toggle dark mode"
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Brand block */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary-700 shadow-xl mb-4">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-slate-100 tracking-tight">
            SBR Tetci Bohol
          </h1>
          <p className="text-primary-700 dark:text-primary-400 font-semibold text-sm mt-1">
            Learning Management System
          </p>
          <p className="text-gray-500 dark:text-slate-400 text-sm mt-2 max-w-md mx-auto">
            Empowering communities through quality education. Select your role and sign in to continue.
          </p>
        </div>

        {/* Three login cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-5xl">
          {ROLES.map(role => (
            <LoginCard key={role.key} role={role} onLogin={handleLogin} />
          ))}
        </div>

        <p className="text-xs text-gray-400 dark:text-slate-600 mt-8">
          © 2024 SBR Tetci Bohol · All rights reserved
        </p>
      </div>
    </div>
  )
}
