import { useAuth } from '../../context/AuthContext'
import { useProgress } from '../../context/ProgressContext'
import { mockCourses } from '../../data/mockData'
import { Award, Download } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Certificates() {
  const { user }                = useAuth()
  const { getCompletedLessons } = useProgress()

  const completedCourses = mockCourses.filter(c => {
    if (!user?.enrolledCourses?.includes(c.id)) return false
    const done = getCompletedLessons(c.id)
    return done.length === c.lessons?.length && c.lessons?.length > 0
  })

  const [g1, g2] = ['#2D6A4F', '#10B981']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">My Certificates</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          Certificates earned for fully completed courses
        </p>
      </div>

      {completedCourses.length === 0 ? (
        <div className="card p-16 text-center">
          <Award className="w-14 h-14 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="font-semibold text-gray-600 dark:text-slate-400">No certificates yet</p>
          <p className="text-sm text-gray-400 dark:text-slate-500 mt-1">
            Complete all lessons in a course to earn your certificate.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {completedCourses.map(course => (
            <div key={course.id} className="card overflow-hidden hover:shadow-card-hover transition-shadow">
              <div
                className="h-28 flex items-center justify-center relative"
                style={{ background: `linear-gradient(135deg, ${course.thumbnailGradient?.[0] ?? g1}, ${course.thumbnailGradient?.[1] ?? g2})` }}
              >
                <Award className="w-14 h-14 text-white opacity-80" />
                <div className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Completed
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm mb-1 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 mb-3">
                  Issued to {user?.name} · {course.category}
                </p>
                <button
                  onClick={() => toast.success('Certificate download coming soon!')}
                  className="btn-primary flex items-center gap-2 text-sm w-full justify-center py-2"
                >
                  <Download className="w-4 h-4" />
                  Download Certificate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
