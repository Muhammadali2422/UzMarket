import { useEffect, useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  Package,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import ConfirmDialog from '../components/ConfirmDialog'
import ProductForm from '../components/ProductForm'
import { CATEGORIES } from '../data/demoData'
import { useAuth } from '../context/AuthContext'
import { useProducts } from '../context/ProductContext'
import { formatDate, formatPrice, getCategoryName } from '../utils/format'

export default function SellerPage() {
  const { currentUser, updateProfile } = useAuth()
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()

  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [message, setMessage] = useState('')

  const editId = searchParams.get('edit')
  const myProducts = currentUser
    ? products
        .filter((product) => product.sellerId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : []

  useEffect(() => {
    if (!editId || !currentUser) return
    const product = products.find((item) => item.id === editId && item.sellerId === currentUser.id)
    if (product) {
      setEditingProduct(product)
      setShowForm(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editId, currentUser?.id])

  useEffect(() => {
    if (!message) return undefined
    const timer = window.setTimeout(() => setMessage(''), 4000)
    return () => window.clearTimeout(timer)
  }, [message])

  if (!currentUser) {
    return <Navigate to="/auth?mode=register&role=seller" state={{ from: '/seller' }} replace />
  }

  if (currentUser.role !== 'seller') {
    return (
      <main className="container-page flex min-h-[60vh] items-center justify-center py-12">
        <div className="max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-card sm:p-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
            <Package size={32} />
          </span>
          <h1 className="mt-6 text-2xl font-extrabold text-slate-900">Sotuvchi bo'ling</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            E'lon qo'shish uchun hisobingizni sotuvchi sifatida faollashtiring. Bu bepul va bir bosish yetarli.
          </p>
          <button
            type="button"
            onClick={() => updateProfile({ role: 'seller' })}
            className="btn-primary mt-7"
          >
            Sotuvchi sifatida faollashtirish <ArrowRight size={17} />
          </button>
          <Link to="/" className="btn-ghost mt-3">
            Bosh sahifaga qaytish
          </Link>
        </div>
      </main>
    )
  }

  const clearEditParam = () => {
    if (editId) setSearchParams({}, { replace: true })
  }

  const handleAdd = () => {
    setEditingProduct(null)
    setShowForm(true)
    setMessage('')
    clearEditParam()
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowForm(true)
    setMessage('')
    setSearchParams({ edit: product.id })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelForm = () => {
    setShowForm(false)
    setEditingProduct(null)
    clearEditParam()
  }

  const handleSubmit = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data)
      setMessage("E'lon muvaffaqiyatli yangilandi.")
    } else {
      addProduct(data)
      setMessage("Yangi e'lon muvaffaqiyatli chop etildi.")
    }
    handleCancelForm()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    deleteProduct(deleteTarget.id)
    setMessage("E'lon o'chirildi.")
    setDeleteTarget(null)
    if (editingProduct?.id === deleteTarget.id) handleCancelForm()
  }

  const totalValue = myProducts.reduce((sum, product) => sum + Number(product.price || 0), 0)

  return (
    <main className="container-page pb-16 pt-8 sm:pt-12">
      {message && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 animate-fade-up">
          <CheckCircle2 size={18} /> {message}
        </div>
      )}

      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Sotuvchi markazi</p>
          <h1 className="section-title mt-2">Assalomu alaykum, {currentUser.name.split(' ')[0]}!</h1>
          <p className="mt-2 text-sm text-slate-500">E'lonlaringizni shu yerda boshqaring.</p>
        </div>
        <button type="button" onClick={handleAdd} className="btn-primary">
          <Plus size={18} /> Yangi mahsulot qo'shish
        </button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card-surface hover-lift p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
            <Package size={20} />
          </span>
          <p className="mt-4 text-2xl font-extrabold text-slate-900">{myProducts.length}</p>
          <p className="text-sm text-slate-500">Jami e'lonlar</p>
        </div>
        <div className="card-surface hover-lift p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CircleDollarSign size={20} />
          </span>
          <p className="mt-4 text-2xl font-extrabold text-slate-900">{formatPrice(totalValue)}</p>
          <p className="text-sm text-slate-500">E'lonlar umumiy qiymati</p>
        </div>
        <div className="card-surface hover-lift p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <CheckCircle2 size={20} />
          </span>
          <p className="mt-4 text-2xl font-extrabold text-slate-900">
            {new Set(myProducts.map((product) => product.category)).size}
          </p>
          <p className="text-sm text-slate-500">Kategoriyalar bo'yicha</p>
        </div>
      </div>

      {showForm && (
        <div className="mb-10">
          <ProductForm
            initial={editingProduct}
            currentUser={currentUser}
            onSubmit={handleSubmit}
            onCancel={handleCancelForm}
          />
        </div>
      )}

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">Mening e'lonlarim</h2>
          {myProducts.length > 0 && (
            <span className="text-sm text-slate-500">{myProducts.length} ta</span>
          )}
        </div>

        {myProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 py-16 text-center">
            <span className="text-4xl">📦</span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Hali e'lon yo'q</h3>
            <p className="mt-2 text-sm text-slate-500">Birinchi mahsulotingizni qo'shib, sotishni boshlang.</p>
            <button type="button" onClick={handleAdd} className="btn-primary mt-6">
              <Plus size={17} /> Mahsulot qo'shish
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {myProducts.map((product) => (
              <div
                key={product.id}
                className="card-surface hover-lift overflow-hidden"
              >
                <div className="flex gap-4 p-4">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-primary-600">
                      {getCategoryName(CATEGORIES, product.category)}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="mt-1 line-clamp-2 block text-sm font-bold text-slate-900 hover:text-primary-600"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1.5 font-extrabold text-slate-800">{formatPrice(product.price)}</p>
                    <p className="mt-1 text-xs text-slate-400">{formatDate(product.createdAt)}</p>
                  </div>
                </div>
                <div className="flex gap-2 border-t border-slate-100 p-3">
                  <button type="button" onClick={() => handleEdit(product)} className="btn-secondary flex-1 !py-2.5">
                    <Pencil size={15} /> Tahrirlash
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(product)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50/50 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                  >
                    <Trash2 size={15} /> O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="E'lonni o'chirish"
        message={`"${deleteTarget?.name || ''}" e'lonini o'chirishni tasdiqlaysizmi?`}
        confirmLabel="Ha, o'chirish"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </main>
  )
}
