import { createContext, useContext, useState, useEffect } from 'react'
import { mockStudentProgress } from '../data/mockData'
import { useAuth } from './AuthContext'

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const { user } = useAuth()

  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem('lms_progress')
      return stored ? JSON.parse(stored) : mockStudentProgress
    } catch {
      return mockStudentProgress
    }
  })

  useEffect(() => {
    localStorage.setItem('lms_progress', JSON.stringify(progress))
  }, [progress])

  function getCompletedLessons(courseId) {
    if (!user) return []
    return progress?.[user.id]?.[courseId] ?? []
  }

  function markLessonComplete(courseId, lessonId) {
    if (!user) return
    setProgress(prev => {
      const userProg = prev?.[user.id] ?? {}
      const courseProg = userProg?.[courseId] ?? []
      if (courseProg.includes(lessonId)) return prev
      return {
        ...prev,
        [user.id]: {
          ...userProg,
          [courseId]: [...courseProg, lessonId],
        },
      }
    })
  }

  function markLessonIncomplete(courseId, lessonId) {
    if (!user) return
    setProgress(prev => {
      const userProg = prev?.[user.id] ?? {}
      const courseProg = userProg?.[courseId] ?? []
      return {
        ...prev,
        [user.id]: {
          ...userProg,
          [courseId]: courseProg.filter(id => id !== lessonId),
        },
      }
    })
  }

  return (
    <ProgressContext.Provider value={{ getCompletedLessons, markLessonComplete, markLessonIncomplete }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
