import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, Award, User, PlusCircle,
  Users, Settings, FileBarChart2, GraduationCap, BookMarked, Compass,
} from 'lucide-react'

const NAV = {
  student: [
    { to: '/student',              icon: LayoutDashboard, label: 'Dashboard'      },
    { to: '/student/courses',      icon: BookOpen,        label: 'My Courses'     },
    { to: '/student/catalog',      icon: Compass,         label: 'Browse Courses' },
    { to: '/student/certificates', icon: Award,           label: 'Certificates'   },
    { to: '/student/profile',      icon: User,            label: 'Profile'        },
  ],
  trainer: [
    { to: '/trainer',              icon: LayoutDashboard, label: 'Dashboard'   },
    { to: '/trainer/courses',      icon: BookMarked,      label: 'My Courses'  },
    { to: '/trainer/add-course',   icon: PlusCircle,      label: 'Add Course'  },
    { to: '/trainer/profile',      icon: User,            label: 'Profile'     },
  ],
  admin: [
    { to: '/admin',                icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/users',          icon: Users,           label: 'Users'     },
    { to: '/admin/courses',        icon: GraduationCap,   label: 'Courses'   },
    { to: '/admin/reports',        icon: FileBarChart2,   label: 'Reports'   },
    { to: '/admin/settings',       icon: Settings,        label: 'Settings'  },
  ],
}

export default function Sidebar({ role, open, onClose }) {
  const links = NAV[role] ?? []

  return (
    <>
      {/* Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={[
          'fixed top-0 left-0 z-40 h-full w-64 bg-white dark:bg-slate-900',
          'border-r border-gray-200 dark:border-slate-700',
          'transform transition-transform duration-200 ease-in-out',
          'flex flex-col pt-16',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'lg:sticky lg:top-0 lg:h-screen lg:pt-0 lg:flex',
        ].join(' ')}
      >
        {/* Brand (shown on desktop — fills the space where navbar brand would be in sidebar) */}
        <div className="hidden lg:flex items-center gap-2 px-5 py-4 border-b border-gray-200 dark:border-slate-700">
          <div className="w-8 h-8 rounded-lg bg-primary-700 flex items-center justify-center">
            <span className="text-white font-black text-sm">SBR</span>
          </div>
          <div>
            <p className="font-extrabold text-primary-700 dark:text-primary-400 text-[14px] leading-tight">
              SBR Tetci Bohol
            </p>
            <p className="text-[9px] text-gray-400 dark:text-slate-500 uppercase tracking-wide">
              LMS Platform
            </p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-slate-500 px-3 mb-2">
            Navigation
          </p>
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/student' || to === '/trainer' || to === '/admin'}
              onClick={onClose}
              className={({ isActive }) =>
                'sidebar-link ' + (isActive ? 'sidebar-link-active' : '')
              }
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-200 dark:border-slate-700">
          <p className="text-[10px] text-gray-400 dark:text-slate-600 text-center">
            © 2024 SBR Tetci Bohol
          </p>
        </div>
      </aside>
    </>
  )
}
