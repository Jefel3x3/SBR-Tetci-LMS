import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { ProgressProvider } from './context/ProgressContext'
import DashboardLayout from './components/DashboardLayout'

// Pages
import LoginPage        from './pages/LoginPage'
import StudentDashboard from './pages/student/StudentDashboard'
import StudentCourses   from './pages/student/StudentCourses'
import CourseCatalog    from './pages/student/CourseCatalog'
import CourseView       from './pages/student/CourseView'
import Certificates     from './pages/student/Certificates'
import Profile          from './pages/student/Profile'
import TrainerDashboard from './pages/trainer/TrainerDashboard'
import TrainerCourses   from './pages/trainer/TrainerCourses'
import AddCoursePage    from './pages/trainer/AddCoursePage'
import AdminDashboard   from './pages/admin/AdminDashboard'
import Placeholder      from './pages/Placeholder'

// ─── Protected route wrapper ──────────────────────────────────────────────────
function ProtectedRoute({ allowedRole }) {
  const { user } = useAuth()

  if (!user) return <Navigate to="/" replace />
  if (allowedRole && user.role !== allowedRole) {
    const routes = { student: '/student', trainer: '/trainer', admin: '/admin' }
    return <Navigate to={routes[user.role] ?? '/'} replace />
  }
  return <Outlet />
}

// ─── Layout wrappers per role ─────────────────────────────────────────────────
function StudentLayout()  { return <DashboardLayout role="student"><Outlet /></DashboardLayout> }
function TrainerLayout()  { return <DashboardLayout role="trainer"><Outlet /></DashboardLayout> }
function AdminLayout()    { return <DashboardLayout role="admin"><Outlet /></DashboardLayout> }

// ─── Redirect authenticated users away from login ─────────────────────────────
function PublicRoute() {
  const { user } = useAuth()
  if (!user) return <Outlet />
  const routes = { student: '/student', trainer: '/trainer', admin: '/admin' }
  return <Navigate to={routes[user.role] ?? '/student'} replace />
}

// ─── App router ───────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<LoginPage />} />
      </Route>

      {/* Student routes */}
      <Route element={<ProtectedRoute allowedRole="student" />}>
        <Route element={<StudentLayout />}>
          <Route path="/student"              element={<StudentDashboard />} />
          <Route path="/student/courses"          element={<StudentCourses />}  />
          <Route path="/student/catalog"          element={<CourseCatalog />}   />
          <Route path="/student/course/:courseId" element={<CourseView />}      />
          <Route path="/student/certificates" element={<Certificates />}     />
          <Route path="/student/profile"      element={<Profile />}          />
        </Route>
      </Route>

      {/* Trainer routes */}
      <Route element={<ProtectedRoute allowedRole="trainer" />}>
        <Route element={<TrainerLayout />}>
          <Route path="/trainer"                      element={<TrainerDashboard />} />
          <Route path="/trainer/courses"              element={<TrainerCourses />}   />
          <Route path="/trainer/add-course"           element={<AddCoursePage />}    />
          <Route path="/trainer/edit-course/:courseId" element={<AddCoursePage />}  />
          <Route path="/trainer/profile"              element={<Placeholder title="Trainer Profile" />} />
        </Route>
      </Route>

      {/* Admin routes */}
      <Route element={<ProtectedRoute allowedRole="admin" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin"          element={<AdminDashboard />}                      />
          <Route path="/admin/users"    element={<AdminDashboard />}                      />
          <Route path="/admin/courses"  element={<AdminDashboard />}                      />
          <Route path="/admin/reports"  element={<Placeholder title="Reports" />}         />
          <Route path="/admin/settings" element={<Placeholder title="Platform Settings" />} />
        </Route>
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ProgressProvider>
            <AppRoutes />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  borderRadius: '10px',
                  fontSize:     '14px',
                  fontWeight:   '500',
                },
              }}
            />
          </ProgressProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
