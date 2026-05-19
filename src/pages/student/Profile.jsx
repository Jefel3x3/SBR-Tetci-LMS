import { useAuth } from '../../context/AuthContext'
import { useProgress } from '../../context/ProgressContext'
import { mockCourses } from '../../data/mockData'
import { User, BookOpen, Award, Calendar } from 'lucide-react'

export default function Profile() {
  const { user }                = useAuth()
  const { getCompletedLessons } = useProgress()

  const enrolled  = mockCourses.filter(c => user?.enrolledCourses?.includes(c.id))
  const completed = enrolled.filter(c => {
    const done = getCompletedLessons(c.id)
    return done.length === c.lessons?.length && c.lessons?.length > 0
  })

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">My Profile</h1>

      <div className="card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
          style={{ backgroundColor: user?.color ?? '#2D6A4F' }}
        >
          {user?.initials ?? 'U'}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100">{user?.name}</h2>
          <p className="text-gray-500 dark:text-slate-400 text-sm">{user?.email}</p>
          <span className="inline-block mt-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {user?.role}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <BookOpen className="w-6 h-6 text-primary-700 dark:text-primary-400 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900 dark:text-slate-100">{enrolled.length}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">Enrolled</p>
        </div>
        <div className="card p-4 text-center">
          <Award className="w-6 h-6 text-amber-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900 dark:text-slate-100">{completed.length}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">Completed</p>
        </div>
        <div className="card p-4 text-center">
          <Calendar className="w-6 h-6 text-blue-500 mx-auto mb-1" />
          <p className="text-sm font-bold text-gray-900 dark:text-slate-100">{user?.joinedDate?.slice(0, 7)}</p>
          <p className="text-xs text-gray-500 dark:text-slate-400">Joined</p>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-4">Account Details</h3>
        <dl className="space-y-3 text-sm">
          {[
            ['Full Name',   user?.name],
            ['Email',       user?.email],
            ['Role',        user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '—'],
            ['Member Since', user?.joinedDate ?? '—'],
          ].map(([label, val]) => (
            <div key={label} className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="text-gray-500 dark:text-slate-400 font-medium w-32 flex-shrink-0">{label}</dt>
              <dd className="text-gray-900 dark:text-slate-100">{val}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
