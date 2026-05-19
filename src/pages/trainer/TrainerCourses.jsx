import { Link } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockCourses } from '../../data/mockData'
import CourseCard from '../../components/CourseCard'
import { useState } from 'react'

export default function TrainerCourses() {
  const { user } = useAuth()

  const [customCourses] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lms_trainer_courses') ?? '[]') } catch { return [] }
  })

  const allCourses = [
    ...mockCourses.filter(c => c.trainerId === user?.id),
    ...customCourses,
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">My Courses</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{allCourses.length} courses</p>
        </div>
        <Link to="/trainer/add-course" className="btn-primary flex items-center gap-2 text-sm">
          <PlusCircle className="w-4 h-4" /> Add Course
        </Link>
      </div>

      {allCourses.length === 0 ? (
        <div className="card p-16 text-center">
          <p className="text-gray-500 dark:text-slate-400 font-medium">No courses yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {allCourses.map(course => (
            <CourseCard key={course.id} course={course} mode="trainer" />
          ))}
        </div>
      )}
    </div>
  )
}
