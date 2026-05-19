import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, Users, Clock, PlusCircle, Edit2, Eye, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { mockCourses } from '../../data/mockData'
import StatCard from '../../components/StatCard'
import DataTable from '../../components/DataTable'
import toast from 'react-hot-toast'

const STATUS_STYLES = {
  published: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  draft:     'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-400',
}

export default function TrainerDashboard() {
  const { user }     = useAuth()
  const navigate     = useNavigate()

  // Combine mock courses + any trainer-created courses from localStorage
  const [customCourses, setCustomCourses] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lms_trainer_courses') ?? '[]') } catch { return [] }
  })

  const allCourses = [
    ...mockCourses.filter(c => c.trainerId === user?.id),
    ...customCourses,
  ]

  const totalStudents = allCourses.reduce((s, c) => s + (c.enrolledCount ?? 0), 0)
  const published     = allCourses.filter(c => c.status === 'published').length
  const drafts        = allCourses.filter(c => c.status === 'draft').length

  function handleDelete(courseId) {
    setCustomCourses(prev => {
      const next = prev.filter(c => c.id !== courseId)
      localStorage.setItem('lms_trainer_courses', JSON.stringify(next))
      return next
    })
    toast.success('Course deleted.')
  }

  const columns = [
    {
      key: 'title', header: 'Course Name',
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${row.thumbnailGradient?.[0] ?? '#2D6A4F'}, ${row.thumbnailGradient?.[1] ?? '#10B981'})` }}
          >
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{val}</p>
            <p className="text-xs text-gray-400 dark:text-slate-500">{row.category}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'enrolledCount', header: 'Students', width: '100px',
      render: val => (
        <span className="flex items-center gap-1.5 text-sm">
          <Users className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
          {val ?? 0}
        </span>
      ),
    },
    {
      key: 'lessons', header: 'Lessons', width: '90px',
      render: val => (
        <span className="flex items-center gap-1.5 text-sm">
          <BookOpen className="w-3.5 h-3.5 text-gray-400 dark:text-slate-500" />
          {val?.length ?? 0}
        </span>
      ),
    },
    {
      key: 'status', header: 'Status', width: '110px',
      render: val => (
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[val] ?? STATUS_STYLES.draft}`}>
          {val === 'published' ? 'Published' : 'Draft'}
        </span>
      ),
    },
    {
      key: 'id', header: 'Actions', width: '130px',
      render: (id, row) => (
        <div className="flex items-center gap-1">
          <Link
            to={`/trainer/edit-course/${id}`}
            className="p-1.5 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-700 dark:hover:text-primary-400 transition-colors"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </Link>
          {customCourses.find(c => c.id === id) && (
            <button
              onClick={() => handleDelete(id)}
              className="p-1.5 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Trainer Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
            Welcome back, {user?.name}
          </p>
        </div>
        <Link to="/trainer/add-course" className="btn-primary flex items-center gap-2 self-start sm:self-auto">
          <PlusCircle className="w-4 h-4" />
          Add New Course
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={Users}    label="Total Students"    value={totalStudents} color="primary" />
        <StatCard icon={BookOpen} label="Published Courses" value={published}     color="cyan"    />
        <StatCard icon={Clock}    label="Drafts"            value={drafts}        color="amber"   />
      </div>

      {/* Courses table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-slate-100">My Courses</h2>
          <span className="text-sm text-gray-500 dark:text-slate-400">{allCourses.length} total</span>
        </div>

        <DataTable
          columns={columns}
          data={allCourses}
          emptyMessage="No courses yet. Click 'Add New Course' to get started."
        />
      </section>
    </div>
  )
}
