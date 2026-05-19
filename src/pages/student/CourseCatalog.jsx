import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen, Users, CheckCircle2, Compass } from 'lucide-react'
import { mockCourses, calcProgress } from '../../data/mockData'
import { useAuth } from '../../context/AuthContext'
import { useProgress } from '../../context/ProgressContext'
import toast from 'react-hot-toast'

const CATEGORIES  = ['All', ...Array.from(new Set(mockCourses.map(c => c.category)))]
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced']

const DIFFICULTY_COLORS = {
  Beginner:     'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Intermediate: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Advanced:     'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
}

export default function CourseCatalog() {
  const { user, enrollCourse, unenrollCourse } = useAuth()
  const { getCompletedLessons }                = useProgress()

  const [search,     setSearch]     = useState('')
  const [category,   setCategory]   = useState('All')
  const [difficulty, setDifficulty] = useState('All')

  const publishedCourses = mockCourses.filter(c => c.status === 'published')

  const filtered = publishedCourses.filter(c => {
    const matchSearch =
      !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.trainerName.toLowerCase().includes(search.toLowerCase())
    const matchCat   = category   === 'All' || c.category   === category
    const matchDiff  = difficulty === 'All' || c.difficulty === difficulty
    return matchSearch && matchCat && matchDiff
  })

  function isEnrolled(courseId) {
    return user?.enrolledCourses?.includes(courseId) ?? false
  }

  function handleEnroll(course) {
    if (isEnrolled(course.id)) {
      unenrollCourse(course.id)
      toast('Unenrolled from course.', { icon: '↩️' })
    } else {
      enrollCourse(course.id)
      toast.success(`Enrolled in "${course.title}"!`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
          <Compass className="w-6 h-6 text-primary-700 dark:text-primary-400" />
          Browse Courses
        </h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          {publishedCourses.length} courses available — find something new to learn
        </p>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            className="input-field pl-9"
            placeholder="Search by title, description, or trainer…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          className="input-field w-full sm:w-40"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          className="input-field w-full sm:w-40"
          value={difficulty}
          onChange={e => setDifficulty(e.target.value)}
        >
          {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Results count */}
      {(search || category !== 'All' || difficulty !== 'All') && (
        <p className="text-sm text-gray-500 dark:text-slate-400">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''} found
          {search && <> for <span className="font-semibold text-gray-700 dark:text-slate-300">"{search}"</span></>}
        </p>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <BookOpen className="w-12 h-12 text-gray-300 dark:text-slate-600 mx-auto mb-3" />
          <p className="font-semibold text-gray-500 dark:text-slate-400">No courses match your filters</p>
          <button
            onClick={() => { setSearch(''); setCategory('All'); setDifficulty('All') }}
            className="mt-3 text-sm text-primary-700 dark:text-primary-400 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(course => {
            const enrolled  = isEnrolled(course.id)
            const completed = getCompletedLessons(course.id)
            const progress  = enrolled ? calcProgress(course, completed) : null
            const [g1, g2]  = course.thumbnailGradient ?? ['#2D6A4F', '#10B981']

            return (
              <div key={course.id} className="card overflow-hidden flex flex-col hover:shadow-card-hover transition-all duration-200">
                {/* Thumbnail */}
                <div
                  className="h-36 flex items-center justify-center relative"
                  style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
                >
                  <BookOpen className="w-12 h-12 text-white opacity-70" />
                  <div className="absolute top-3 right-3">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-sm">
                      {course.category}
                    </span>
                  </div>
                  {enrolled && (
                    <div className="absolute top-3 left-3">
                      <span className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white text-primary-700">
                        <CheckCircle2 className="w-3 h-3" /> Enrolled
                      </span>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm leading-snug mb-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mb-3 line-clamp-2 flex-1">
                    {course.description}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-2 mb-3 text-xs text-gray-500 dark:text-slate-400">
                    <span className={`font-medium px-2 py-0.5 rounded-full text-[10px] ${DIFFICULTY_COLORS[course.difficulty] ?? ''}`}>
                      {course.difficulty}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> {course.lessons?.length ?? 0} lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" /> {course.enrolledCount} students
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-400 dark:text-slate-500 mb-3">
                    by <span className="font-medium text-gray-600 dark:text-slate-400">{course.trainerName}</span>
                  </p>

                  {/* Progress bar (only if enrolled) */}
                  {enrolled && progress !== null && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500 dark:text-slate-400">Progress</span>
                        <span className="font-semibold text-primary-700 dark:text-primary-400">{progress}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-700 dark:bg-primary-500 rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 mt-auto">
                    {enrolled ? (
                      <>
                        <Link
                          to={`/student/course/${course.id}`}
                          className="btn-primary flex-1 text-center text-sm py-2"
                        >
                          {progress === 100 ? 'Review' : progress > 0 ? 'Continue' : 'Start'}
                        </Link>
                        <button
                          onClick={() => handleEnroll(course)}
                          className="btn-outline text-sm px-3 py-2 text-red-500 border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-900/20"
                          title="Unenroll"
                        >
                          Unenroll
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course)}
                        className="btn-primary flex-1 text-sm py-2"
                      >
                        Enroll Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
