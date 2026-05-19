export default function StatCard({ icon: Icon, label, value, color = 'primary', trend }) {
  const colorMap = {
    primary: {
      bg:   'bg-primary-50 dark:bg-primary-900/20',
      icon: 'text-primary-700 dark:text-primary-400',
      ring: 'ring-primary-200 dark:ring-primary-800',
    },
    amber: {
      bg:   'bg-amber-50 dark:bg-amber-900/20',
      icon: 'text-amber-600 dark:text-amber-400',
      ring: 'ring-amber-200 dark:ring-amber-800',
    },
    blue: {
      bg:   'bg-blue-50 dark:bg-blue-900/20',
      icon: 'text-blue-600 dark:text-blue-400',
      ring: 'ring-blue-200 dark:ring-blue-800',
    },
    rose: {
      bg:   'bg-rose-50 dark:bg-rose-900/20',
      icon: 'text-rose-600 dark:text-rose-400',
      ring: 'ring-rose-200 dark:ring-rose-800',
    },
    cyan: {
      bg:   'bg-cyan-50 dark:bg-cyan-900/20',
      icon: 'text-cyan-600 dark:text-cyan-400',
      ring: 'ring-cyan-200 dark:ring-cyan-800',
    },
  }

  const c = colorMap[color] ?? colorMap.primary

  return (
    <div className="card p-5 flex items-center gap-4 hover:shadow-card-hover transition-shadow">
      <div className={`w-12 h-12 rounded-xl ${c.bg} ring-1 ${c.ring} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-6 h-6 ${c.icon}`} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold text-gray-900 dark:text-slate-100 leading-tight">{value}</p>
        <p className="text-sm text-gray-500 dark:text-slate-400 truncate">{label}</p>
        {trend && (
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">{trend}</p>
        )}
      </div>
    </div>
  )
}
