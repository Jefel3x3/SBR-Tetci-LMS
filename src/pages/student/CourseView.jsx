import { useState, useCallback } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import {
  CheckCircle2, Circle, ChevronLeft, ChevronRight,
  BookOpen, Clock, CheckSquare, AlertCircle, Menu, X,
} from 'lucide-react'
import { mockCourses, calcProgress } from '../../data/mockData'
import { useProgress } from '../../context/ProgressContext'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function CourseView() {
  const { courseId }   = useParams()
  const { user }       = useAuth()
  const { getCompletedLessons, markLessonComplete, markLessonIncomplete } = useProgress()

  const course = mockCourses.find(c => c.id === Number(courseId))
  const [activeLessonId, setActiveLessonId]   = useState(course?.lessons?.[0]?.id ?? null)
  const [sidebarOpen, setSidebarOpen]          = useState(false)

  if (!course) return <Navigate to="/student" />

  // Check enrollment
  const enrolled = user?.enrolledCourses?.includes(course.id)

  const completedLessons = getCompletedLessons(course.id)
  const progress         = calcProgress(course, completedLessons)
  const activeLesson     = course.lessons.find(l => l.id === activeLessonId) ?? course.lessons[0]
  const isCompleted      = completedLessons.includes(activeLesson?.id)

  const lessonIndex      = course.lessons.findIndex(l => l.id === activeLessonId)
  const prevLesson       = course.lessons[lessonIndex - 1]
  const nextLesson       = course.lessons[lessonIndex + 1]

  function handleMarkComplete() {
    if (isCompleted) {
      markLessonIncomplete(course.id, activeLesson.id)
      toast('Lesson marked as incomplete.', { icon: '↩️' })
    } else {
      markLessonComplete(course.id, activeLesson.id)
      toast.success('Lesson marked as complete! Great job!')
      if (nextLesson) {
        setTimeout(() => setActiveLessonId(nextLesson.id), 600)
      }
    }
  }

  const [g1, g2] = course.thumbnailGradient ?? ['#2D6A4F', '#10B981']

  return (
    <div className="flex h-[calc(100vh-4rem)] -m-4 sm:-m-6 overflow-hidden">
      {/* ── Sidebar overlay for mobile ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Lesson sidebar ── */}
      <aside
        className={[
          'fixed lg:sticky top-0 left-0 z-30 h-full w-72 bg-white dark:bg-slate-800',
          'border-r border-gray-200 dark:border-slate-700 flex flex-col',
          'transform transition-transform duration-200',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        ].join(' ')}
      >
        {/* Course header */}
        <div
          className="p-4 text-white relative"
          style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
        >
          <Link
            to="/student"
            className="flex items-center gap-1 text-xs text-white/80 hover:text-white mb-3"
          >
            <ChevronLeft className="w-3 h-3" /> Back to Dashboard
          </Link>
          <h2 className="font-bold text-sm leading-snug line-clamp-2">{course.title}</h2>
          <p className="text-white/70 text-xs mt-1">{course.trainerName}</p>

          {/* Progress */}
          <div className="mt-3">
            <div className="flex justify-between text-xs text-white/80 mb-1">
              <span>Course Progress</span>
              <span className="font-bold">{progress}%</span>
            </div>
            <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[10px] text-white/60 mt-1">
              {completedLessons.length} / {course.lessons.length} lessons
            </p>
          </div>
        </div>

        {/* Lesson list */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-slate-500 px-2 mb-2">
            Lessons
          </p>
          {course.lessons.map((lesson, idx) => {
            const done    = completedLessons.includes(lesson.id)
            const active  = lesson.id === activeLessonId

            return (
              <button
                key={lesson.id}
                onClick={() => { setActiveLessonId(lesson.id); setSidebarOpen(false) }}
                className={[
                  'w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg transition-all text-sm',
                  active
                    ? 'bg-primary-700 text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300',
                ].join(' ')}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {done
                    ? <CheckCircle2 className={`w-4 h-4 ${active ? 'text-white' : 'text-primary-600 dark:text-primary-400'}`} />
                    : <Circle className={`w-4 h-4 ${active ? 'text-white/70' : 'text-gray-300 dark:text-slate-600'}`} />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-xs leading-snug ${active ? 'text-white' : ''}`}>
                    {idx + 1}. {lesson.title}
                  </p>
                  <p className={`text-[10px] mt-0.5 flex items-center gap-1 ${active ? 'text-white/70' : 'text-gray-400 dark:text-slate-500'}`}>
                    <Clock className="w-3 h-3" />
                    {lesson.duration}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </aside>

      {/* ── Main content area ── */}
      <div className="flex-1 overflow-y-auto">
        {/* Mobile top bar */}
        <div className="lg:hidden sticky top-0 z-10 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 dark:text-slate-400">{course.title}</p>
            <p className="font-semibold text-sm truncate">{activeLesson?.title}</p>
          </div>
          <span className="text-xs font-bold text-primary-700 dark:text-primary-400">{progress}%</span>
        </div>

        <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
          {/* Video embed */}
          {!enrolled && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              <p className="text-sm text-amber-700 dark:text-amber-300">
                You are viewing this course as a preview. Enroll to track your progress.
              </p>
            </div>
          )}

          <div className="rounded-xl overflow-hidden bg-black shadow-xl aspect-video">
            {activeLesson?.videoUrl ? (
              <iframe
                key={activeLesson.id}
                src={activeLesson.videoUrl}
                title={activeLesson.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                <BookOpen className="w-12 h-12 opacity-30" />
              </div>
            )}
          </div>

          {/* Lesson info */}
          <div className="card p-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-400 dark:text-slate-500">
                    Lesson {lessonIndex + 1} of {course.lessons.length}
                  </span>
                  {isCompleted && (
                    <span className="flex items-center gap-1 text-xs text-primary-700 dark:text-primary-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  )}
                </div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-1">
                  {activeLesson?.title}
                </h1>
                <p className="text-sm text-gray-500 dark:text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activeLesson?.duration}
                </p>
              </div>

              <button
                onClick={handleMarkComplete}
                className={[
                  'flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex-shrink-0',
                  isCompleted
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-800 hover:bg-primary-100'
                    : 'btn-primary',
                ].join(' ')}
              >
                {isCompleted
                  ? <><CheckSquare className="w-4 h-4" /> Completed</>
                  : <><Circle className="w-4 h-4" /> Mark as Complete</>
                }
              </button>
            </div>

            <hr className="my-4 border-gray-100 dark:border-slate-700" />

            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">About this lesson</h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                {activeLesson?.description}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => prevLesson && setActiveLessonId(prevLesson.id)}
              disabled={!prevLesson}
              className="btn-outline flex items-center gap-2 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <span className="text-xs text-gray-400 dark:text-slate-500">
              {lessonIndex + 1} / {course.lessons.length}
            </span>

            <button
              onClick={() => nextLesson && setActiveLessonId(nextLesson.id)}
              disabled={!nextLesson}
              className="btn-primary flex items-center gap-2 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
