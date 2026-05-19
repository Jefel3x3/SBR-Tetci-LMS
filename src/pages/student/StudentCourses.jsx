import { useAuth } from '../../context/AuthContext'
import { useProgress } from '../../context/ProgressContext'
import { mockCourses } from '../../data/mockData'
import CourseCard from '../../components/CourseCard'
import { BookOpen } from 'lucide-react'

export default function StudentCourses() {
  const { user }                = useAuth()
  const { getCompletedLessons } = useProgress()

  const enrolledCourses = mockCourses.filter(c =>
    user?.enrolledCourses?.includes(c.id)
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">My Courses</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          {enrolledCourses.length} course{enrolledCourses.length !== 1 ? 's' : ''} enrolled
        </p>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="card p-16 text-center">
          <BookOpen className="w-14 h-14 text-gray-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="font-semibold text-gray-500 dark:text-slate-400">No courses enrolled</p>
          <p className="text-sm text-gray-400 dark:text-slate-500 mt-1">
            Contact your trainer to get enrolled in a course.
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
    </div>
  )
}
