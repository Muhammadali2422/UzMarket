import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Pencil,
  Phone,
  Send,
  Trash2,
} from 'lucide-react'
import ConfirmDialog from '../components/ConfirmDialog'
import ProductCard from '../components/ProductCard'
import { CATEGORIES } from '../data/demoData'
import { useAuth } from '../context/AuthContext'
import { useProducts } from '../context/ProductContext'
import { formatDate, formatPrice, getInitials } from '../utils/format'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { getProduct, products, deleteProduct } = useProducts()
  const product = getProduct(id)

  const [activeImage, setActiveImage] = useState(0)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    setActiveImage(0)
  }, [id])

  if (!product) {
    return (
      <main className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <span className="text-5xl">📭</span>
        <h1 className="mt-5 text-2xl font-extrabold text-slate-900">Mahsulot topilmadi</h1>
        <p className="mt-2 text-sm text-slate-500">E'lon o'chirilgan yoki havola noto'g'ri bo'lishi mumkin.</p>
        <Link to="/" className="btn-primary mt-7">
          Bosh sahifaga qaytish
        </Link>
      </main>
    )
  }

  const category = CATEGORIES.find((item) => item.id === product.category)
  const isOwner = currentUser?.id === product.sellerId
  const images = product.images?.length ? product.images : []
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  const handleDelete = () => {
    deleteProduct(product.id)
    setConfirmOpen(false)
    navigate('/seller')
  }

  return (
    <main className="container-page pb-16 pt-6 sm:pt-10">
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
        <Link to="/" className="hover:text-primary-600">
          Bosh sahifa
        </Link>
        <ChevronRight size={14} />
        <Link to={`/?category=${product.category}#products`} className="hover:text-primary-600">
          {category?.name || 'Mahsulotlar'}
        </Link>
        <ChevronRight size={14} />
        <span className="max-w-[180px] truncate font-semibold text-slate-700 sm:max-w-xs">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Gallery */}
        <div>
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-primary-50/40 p-3 shadow-sm">
            <img
              src={images[activeImage]}
              alt={product.name}
              className="aspect-square w-full rounded-2xl object-cover shadow-sm"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {images.map((image, index) => (
                <button
                  key={`${image.slice(0, 30)}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    activeImage === index
                      ? 'border-primary-600 ring-2 ring-primary-100'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={image} alt={`${product.name} rasm ${index + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-700">
              {category?.icon} {category?.name}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 size={14} /> Tasdiqlangan e'lon
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-5 inline-flex flex-col rounded-2xl border border-primary-100 bg-primary-50/70 px-5 py-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary-500">Narxi</span>
            <span className="text-3xl font-extrabold tracking-tight text-primary-700 sm:text-4xl">
              {formatPrice(product.price)}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
            {product.city && (
              <span className="flex items-center gap-1.5">
                <MapPin size={16} /> {product.city}
              </span>
            )}
            <span>Joylashtirilgan: {formatDate(product.createdAt)}</span>
          </div>

          <div className="mt-7 border-t border-slate-100 pt-7">
            <h2 className="text-base font-extrabold text-slate-900">Tavsif</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">{product.description}</p>
          </div>

          {/* Seller */}
          <div className="relative mt-7 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/60 p-5">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 to-blue-400" />
            <h2 className="mb-4 text-sm font-bold text-slate-900">Sotuvchi</h2>
            <div className="flex items-center gap-3">
              <span className="avatar h-12 w-12 text-sm">
                {getInitials(product.sellerName)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold text-slate-900">{product.sellerName}</p>
                <p className="text-xs text-slate-500">UzMarket sotuvchisi</p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {product.telegram && (
                <a
                  href={`https://t.me/${product.telegram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary flex-1"
                >
                  <Send size={17} /> Telegram orqali yozish
                </a>
              )}
              {product.phone && (
                <a href={`tel:${product.phone.replace(/\s/g, '')}`} className="btn-secondary flex-1">
                  <Phone size={17} /> Qo'ng'iroq qilish
                </a>
              )}
            </div>
            {!product.telegram && !product.phone && (
              <p className="mt-3 text-sm text-slate-500">Sotuvchi aloqa ma'lumotlarini ko'rsatmagan.</p>
            )}
          </div>

          {isOwner && (
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-dashed border-primary-200 bg-primary-50/40 p-4 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate(`/seller?edit=${product.id}`)}
                className="btn-secondary flex-1"
              >
                <Pencil size={16} /> Tahrirlash
              </button>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
              >
                <Trash2 size={16} /> O'chirish
              </button>
            </div>
          )}

          <Link to="/" className="btn-ghost mt-5 !px-0">
            <ArrowLeft size={16} /> Boshqa mahsulotlarga qaytish
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">O'xshash mahsulotlar</h2>
            <Link
              to={`/?category=${product.category}#products`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              Hammasini ko'rish <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Mahsulotni o'chirish"
        message={`"${product.name}" e'lonini o'chirishni tasdiqlaysizmi? Bu amalni qaytarib bo'lmaydi.`}
        confirmLabel="Ha, o'chirish"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
      />
    </main>
  )
}
