import { Construction } from 'lucide-react'

export default function Placeholder({ title = 'Coming Soon' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center mb-4">
        <Construction className="w-8 h-8 text-amber-600 dark:text-amber-400" />
      </div>
      <h1 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-2">{title}</h1>
      <p className="text-sm text-gray-500 dark:text-slate-400 max-w-xs">
        This section is under construction and will be available in a future update.
      </p>
    </div>
  )
}
