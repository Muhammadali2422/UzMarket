import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { CATEGORIES } from '../data/demoData'
import { formatPrice, getCategoryName, getInitials } from '../utils/format'

export default function ProductCard({ product }) {
  const category = CATEGORIES.find((item) => item.id === product.category)

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="image-shade" />
        <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-sm backdrop-blur transition-transform duration-300 group-hover:-translate-y-0.5">
          {category?.icon} {category?.name || getCategoryName(CATEGORIES, product.category)}
        </span>
        <span className="absolute bottom-3 left-3 translate-y-2 text-xs font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          Batafsil ko'rish →
        </span>
        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-primary-600 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-6 text-slate-900 transition-colors group-hover:text-primary-600">
          {product.name}
        </h3>
        <div className="mt-2.5 flex items-baseline gap-1.5">
          <p className="text-lg font-extrabold tracking-tight text-primary-600">
            {formatPrice(product.price)}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
          <span className="flex min-w-0 items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[10px] font-bold text-slate-600 transition-colors group-hover:bg-primary-50 group-hover:text-primary-600">
              {getInitials(product.sellerName)}
            </span>
            <span className="truncate text-xs font-semibold text-slate-600">{product.sellerName}</span>
          </span>
          {product.city && (
            <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
              <MapPin size={13} /> {product.city}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
