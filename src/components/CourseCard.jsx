import { Link } from 'react-router-dom'
import { BookOpen, Users, Clock } from 'lucide-react'
import { calcProgress } from '../data/mockData'

const DIFFICULTY_COLORS = {
  Beginner:     'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Intermediate: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Advanced:     'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
}

export default function CourseCard({ course, completedLessons = [], mode = 'student' }) {
  const progress = calcProgress(course, completedLessons)
  const totalLessons = course.lessons?.length ?? 0
  const [g1, g2] = course.thumbnailGradient ?? ['#2D6A4F', '#10B981']

  return (
    <div className="card overflow-hidden hover:shadow-card-hover transition-all duration-200 flex flex-col">
      {/* Thumbnail */}
      <div
        className="h-40 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
      >
        <BookOpen className="w-14 h-14 text-white opacity-70" />
        <div className="absolute top-3 right-3">
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-sm`}>
            {course.category}
          </span>
        </div>
        {course.status === 'draft' && (
          <div className="absolute top-3 left-3">
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500 text-white">
              Draft
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 dark:text-slate-100 text-sm leading-snug line-clamp-2">
            {course.title}
          </h3>
        </div>

        <p className="text-xs text-gray-500 dark:text-slate-400 mb-3 line-clamp-2 flex-1">
          {course.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-slate-400 mb-3">
          <span className={`font-medium px-2 py-0.5 rounded-full text-[10px] ${DIFFICULTY_COLORS[course.difficulty] ?? DIFFICULTY_COLORS.Beginner}`}>
            {course.difficulty}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {totalLessons} lessons
          </span>
          {mode !== 'student' && (
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {course.enrolledCount}
            </span>
          )}
        </div>

        {mode === 'student' && (
          <>
            {/* Progress bar */}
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

            <Link
              to={`/student/course/${course.id}`}
              className="btn-primary text-center text-sm py-2"
            >
              {progress === 0 ? 'Start Learning' : progress === 100 ? 'Review Course' : 'Continue Learning'}
            </Link>
          </>
        )}

        {mode === 'trainer' && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-slate-400">
              by {course.trainerName}
            </span>
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              course.status === 'published'
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-400'
            }`}>
              {course.status === 'published' ? 'Published' : 'Draft'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
