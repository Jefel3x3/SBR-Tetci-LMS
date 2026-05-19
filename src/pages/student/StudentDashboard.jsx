import { Link } from 'react-router-dom'
import { BookOpen, Award, Clock, TrendingUp } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useProgress } from '../../context/ProgressContext'
import { mockCourses, calcProgress } from '../../data/mockData'
import StatCard from '../../components/StatCard'
import CourseCard from '../../components/CourseCard'

export default function StudentDashboard() {
  const { user }                = useAuth()
  const { getCompletedLessons } = useProgress()

  const enrolledCourses = mockCourses.filter(c =>
    user?.enrolledCourses?.includes(c.id)
  )

  const totalLessons    = enrolledCourses.reduce((s, c) => s + (c.lessons?.length ?? 0), 0)
  const completedTotal  = enrolledCourses.reduce((s, c) => s + getCompletedLessons(c.id).length, 0)
  const completedCourses = enrolledCourses.filter(c => {
    const done = getCompletedLessons(c.id)
    return done.length === c.lessons?.length && c.lessons?.length > 0
  }).length

  const overallProgress = totalLessons > 0
    ? Math.round((completedTotal / totalLessons) * 100)
    : 0

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div
        className="rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #2D6A4F 0%, #10B981 60%, #34d399 100%)' }}
      >
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute right-16 bottom-0 w-24 h-24 rounded-full bg-white/5" />

        <div className="relative">
          <p className="text-primary-100 text-sm font-medium mb-1">
            {greeting()},
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">
            {user?.name ?? 'Student'} 👋
          </h1>
          <p className="text-primary-100 text-sm max-w-md">
            You've completed <strong>{completedTotal}</strong> of <strong>{totalLessons}</strong> lessons across your enrolled courses.
            Keep up the great work!
          </p>

          {/* Progress bar */}
          <div className="mt-4 max-w-xs">
            <div className="flex justify-between text-xs text-primary-100 mb-1">
              <span>Overall Progress</span>
              <span className="font-bold">{overallProgress}%</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-700"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen}    label="Enrolled Courses" value={enrolledCourses.length} color="primary" />
        <StatCard icon={TrendingUp}  label="Overall Progress"  value={`${overallProgress}%`}   color="cyan"    />
        <StatCard icon={Clock}       label="Lessons Done"      value={completedTotal}            color="amber"   />
        <StatCard icon={Award}       label="Courses Completed" value={completedCourses}          color="rose"    />
      </div>

      {/* My Courses */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-slate-100">My Courses</h2>
          <Link
            to="/student/courses"
            className="text-sm font-medium text-primary-700 dark:text-primary-400 hover:underline"
          >
            View all →
          </Link>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="card p-12 text-center">
            <BookOpen className="w-12 h-12 text-gray-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-slate-400 font-medium">No courses enrolled yet</p>
            <p className="text-sm text-gray-400 dark:text-slate-500 mt-1">
              Browse the course catalog to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {enrolledCourses.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                completedLessons={getCompletedLessons(course.id)}
                mode="student"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
