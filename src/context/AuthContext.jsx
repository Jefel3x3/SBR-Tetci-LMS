import { createContext, useContext, useState, useEffect } from 'react'
import { mockUsers } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('lms_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('lms_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('lms_user')
    }
  }, [user])

  function login(email, password) {
    const found = mockUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (found) {
      const { password: _pw, ...safeUser } = found
      setUser(safeUser)
      return { ok: true, role: safeUser.role }
    }
    return { ok: false, error: 'Invalid email or password.' }
  }

  function enrollCourse(courseId) {
    setUser(prev => {
      if (!prev || prev.enrolledCourses?.includes(courseId)) return prev
      return { ...prev, enrolledCourses: [...(prev.enrolledCourses ?? []), courseId] }
    })
  }

  function unenrollCourse(courseId) {
    setUser(prev => {
      if (!prev) return prev
      return { ...prev, enrolledCourses: (prev.enrolledCourses ?? []).filter(id => id !== courseId) }
    })
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, enrollCourse, unenrollCourse }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
