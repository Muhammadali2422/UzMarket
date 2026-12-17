import { ArrowUpRight } from 'lucide-react'

export default function CategoryCard({ category, active, onClick, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:block sm:p-5 ${
        active
          ? 'border-primary-300 bg-primary-50 shadow-card ring-2 ring-primary-100'
          : `border-slate-100 bg-gradient-to-br ${category.color} hover:border-primary-200`
      }`}
    >
      <span className={`absolute -right-6 -top-6 h-20 w-20 rounded-full transition-transform duration-500 group-hover:scale-150 ${active ? 'bg-primary-100/60' : 'bg-white/60'}`} />
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
        {category.icon}
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-slate-900">{category.name}</span>
        <span className={`mt-0.5 block text-xs ${active ? 'text-primary-600' : 'text-slate-500'}`}>
          {count} ta mahsulot
        </span>
      </span>
      <ArrowUpRight
        size={17}
        className={`relative hidden shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block ${
          active ? 'text-primary-600' : 'text-slate-400 group-hover:text-primary-600'
        }`}
      />
    </button>
  )
}
