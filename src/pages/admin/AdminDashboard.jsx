import { useState } from 'react'
import { Users, BookOpen, GraduationCap, UserCheck, Search, Filter } from 'lucide-react'
import { mockUsers, mockCourses, mockStats } from '../../data/mockData'
import StatCard from '../../components/StatCard'
import DataTable from '../../components/DataTable'
import toast from 'react-hot-toast'

const ROLE_STYLES = {
  student: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  trainer: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  admin:   'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
}

const STATUS_STYLES = {
  active:   'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  inactive: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
}

const COURSE_STATUS = {
  published: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  draft:     'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-400',
}

export default function AdminDashboard() {
  const [users, setUsers]     = useState(
    mockUsers.filter(u => u.role !== 'admin').map(u => ({ ...u }))
  )
  const [userSearch, setUserSearch] = useState('')
  const [userFilter, setUserFilter] = useState('all') // all | student | trainer
  const [courseSearch, setCourseSearch] = useState('')
  const [activeTab, setActiveTab] = useState('users') // users | courses

  function toggleStatus(userId) {
    setUsers(prev => prev.map(u =>
      u.id === userId
        ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
        : u
    ))
    const u = users.find(u => u.id === userId)
    toast.success(`User ${u?.status === 'active' ? 'deactivated' : 'activated'}.`)
  }

  const filteredUsers = users.filter(u => {
    const matchSearch = !userSearch ||
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase())
    const matchFilter = userFilter === 'all' || u.role === userFilter
    return matchSearch && matchFilter
  })

  const filteredCourses = mockCourses.filter(c =>
    !courseSearch ||
    c.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
    c.trainerName.toLowerCase().includes(courseSearch.toLowerCase())
  )

  const userColumns = [
    {
      key: 'name', header: 'Name',
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ backgroundColor: row.color ?? '#2D6A4F' }}
          >
            {row.initials}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-slate-100 text-sm">{val}</p>
            <p className="text-xs text-gray-400 dark:text-slate-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role', header: 'Role', width: '110px',
      render: val => (
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${ROLE_STYLES[val] ?? ''}`}>
          {val}
        </span>
      ),
    },
    {
      key: 'joinedDate', header: 'Joined', width: '120px',
      render: val => <span className="text-sm text-gray-500 dark:text-slate-400">{val}</span>,
    },
    {
      key: 'status', header: 'Status', width: '110px',
      render: val => (
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[val] ?? ''}`}>
          {val}
        </span>
      ),
    },
    {
      key: 'id', header: 'Actions', width: '130px',
      render: (id, row) => (
        <button
          onClick={() => toggleStatus(id)}
          className={[
            'text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all',
            row.status === 'active'
              ? 'border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
              : 'border-emerald-300 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
          ].join(' ')}
        >
          {row.status === 'active' ? 'Deactivate' : 'Activate'}
        </button>
      ),
    },
  ]

  const courseColumns = [
    {
      key: 'title', header: 'Course Title',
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
            <p className="text-xs text-gray-400 dark:text-slate-500">{row.category} · {row.difficulty}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'trainerName', header: 'Trainer', width: '160px',
      render: val => <span className="text-sm text-gray-600 dark:text-slate-400">{val}</span>,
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
      key: 'status', header: 'Status', width: '110px',
      render: val => (
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${COURSE_STATUS[val] ?? COURSE_STATUS.draft}`}>
          {val === 'published' ? 'Published' : 'Draft'}
        </span>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
          Manage users, courses, and platform settings
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users}        label="Total Users"     value={mockStats.totalUsers}     color="primary" />
        <StatCard icon={BookOpen}     label="Total Courses"   value={mockStats.totalCourses}   color="blue"    />
        <StatCard icon={UserCheck}    label="Active Trainers" value={mockStats.activeTrainers} color="amber"   />
        <StatCard icon={GraduationCap} label="Active Students" value={mockStats.activeStudents} color="cyan"  />
      </div>

      {/* Tab navigation */}
      <div className="border-b border-gray-200 dark:border-slate-700">
        <div className="flex gap-0">
          {[
            { key: 'users',   label: 'User Management',   count: filteredUsers.length   },
            { key: 'courses', label: 'Course Management', count: filteredCourses.length },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={[
                'px-5 py-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2',
                activeTab === tab.key
                  ? 'border-primary-700 text-primary-700 dark:text-primary-400 dark:border-primary-400'
                  : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300',
              ].join(' ')}
            >
              {tab.label}
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                activeTab === tab.key
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                  : 'bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-400'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Users tab */}
      {activeTab === 'users' && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                className="input-field pl-9"
                placeholder="Search users…"
                value={userSearch}
                onChange={e => setUserSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <select
                className="input-field w-auto"
                value={userFilter}
                onChange={e => setUserFilter(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="trainer">Trainers</option>
              </select>
            </div>
          </div>

          <DataTable
            columns={userColumns}
            data={filteredUsers}
            emptyMessage="No users found."
          />
        </section>
      )}

      {/* Courses tab */}
      {activeTab === 'courses' && (
        <section className="space-y-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              className="input-field pl-9"
              placeholder="Search courses or trainers…"
              value={courseSearch}
              onChange={e => setCourseSearch(e.target.value)}
            />
          </div>

          <DataTable
            columns={courseColumns}
            data={filteredCourses}
            emptyMessage="No courses found."
          />
        </section>
      )}
    </div>
  )
}
