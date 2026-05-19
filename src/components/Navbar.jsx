import { Sun, Moon, LogOut, Bell, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useState } from 'react'

const ROLE_COLORS = {
  student: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  trainer: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  admin:   'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
}

const ROLE_LABELS = { student: 'Student', trainer: 'Trainer', admin: 'Admin' }

export default function Navbar({ onMobileMenuToggle, mobileMenuOpen }) {
  const { user, logout } = useAuth()
  const { isDark, toggleDark } = useTheme()

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6">
        {/* Left: hamburger + branding */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2">
            {/* Logo mark */}
            <div className="w-8 h-8 rounded-lg bg-primary-700 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-sm leading-none">SBR</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-extrabold text-primary-700 dark:text-primary-400 leading-tight text-[15px]">
                SBR Tetci Bohol
              </p>
              <p className="text-[10px] text-gray-500 dark:text-slate-500 leading-tight tracking-wide uppercase">
                Learning Management System
              </p>
            </div>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Bell */}
          <button className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          {/* User info */}
          {user && (
            <div className="flex items-center gap-2.5 pl-2 border-l border-gray-200 dark:border-slate-700 ml-1">
              {/* Avatar */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                style={{ backgroundColor: user.color ?? '#2D6A4F' }}
              >
                {user.initials}
              </div>

              <div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-900 dark:text-slate-100 leading-tight">
                  {user.name}
                </p>
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${ROLE_COLORS[user.role]}`}>
                  {ROLE_LABELS[user.role]}
                </span>
              </div>

              {/* Logout */}
              <button
                onClick={logout}
                title="Logout"
                className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
