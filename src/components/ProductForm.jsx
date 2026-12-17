import { useEffect, useState } from 'react'
import { ImagePlus, Save, X } from 'lucide-react'
import { CATEGORIES } from '../data/demoData'
import { formatPrice } from '../utils/format'
import { isAllowedImage, optimizeImage } from '../utils/image'

const emptyForm = {
  name: '',
  category: CATEGORIES[0].id,
  price: '',
  description: '',
  images: [],
}

export default function ProductForm({ initial, currentUser, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        category: initial.category || CATEGORIES[0].id,
        price: String(initial.price || ''),
        description: initial.description || '',
        images: initial.images || [],
      })
    } else {
      setForm(emptyForm)
    }
    setError('')
  }, [initial])

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleImages = async (event) => {
    const files = Array.from(event.target.files || [])
    if (!files.length) return

    const room = 4 - form.images.length
    if (room <= 0) {
      setError("Eng ko'pi bilan 4 ta rasm yuklash mumkin.")
      return
    }

    const validFiles = files.filter(isAllowedImage)
    if (validFiles.length !== files.length) {
      setError('Faqat JPG, PNG yoki WebP rasmlarini yuklang.')
      return
    }
    if (validFiles.some((file) => file.size > 5 * 1024 * 1024)) {
      setError("Har bir rasm 5 MB dan kichik bo'lishi kerak.")
      return
    }

    try {
      const images = await Promise.all(validFiles.slice(0, room).map((file) => optimizeImage(file)))
      setForm((prev) => ({ ...prev, images: [...prev.images, ...images] }))
      setError('')
    } catch {
      setError("Rasmni qayta ishlab bo'lmadi, boshqa faylni sinab ko'ring.")
    }

    event.target.value = ''
  }

  const removeImage = (index) => {
    setForm((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name.trim()) return setError('Mahsulot nomini kiriting.')
    if (!form.price || Number(form.price) <= 0) return setError("To'g'ri narx kiriting.")
    if (!form.description.trim()) return setError('Mahsulot tavsifini yozing.')
    if (!form.images.length) return setError('Kamida bitta rasm yuklang.')

    onSubmit({
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      description: form.description.trim(),
      images: form.images,
      sellerId: initial?.sellerId || currentUser.id,
      sellerName: currentUser.name,
      telegram: currentUser.telegram || '',
      phone: currentUser.phone || '',
      city: currentUser.city || '',
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            {initial ? "E'lonni tahrirlash" : "Yangi mahsulot qo'shish"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">Ma'lumotlarni to'ldirib, e'loningizni darhol chop eting.</p>
        </div>
        <button type="button" onClick={onCancel} className="btn-ghost !px-2" aria-label="Shaklni yopish">
          <X size={20} />
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="label-field" htmlFor="product-name">
            Mahsulot nomi *
          </label>
          <input
            id="product-name"
            className="input-field"
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Masalan: Sony naushnik"
          />
        </div>

        <div>
          <label className="label-field" htmlFor="product-category">
            Kategoriya *
          </label>
          <select
            id="product-category"
            className="input-field"
            value={form.category}
            onChange={(event) => updateField('category', event.target.value)}
          >
            {CATEGORIES.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-field" htmlFor="product-price">
            Narxi (so'm) *
          </label>
          <input
            id="product-price"
            type="number"
            min="1"
            className="input-field"
            value={form.price}
            onChange={(event) => updateField('price', event.target.value)}
            placeholder="350000"
          />
          {form.price > 0 && (
            <p className="mt-1.5 text-xs text-primary-600">{formatPrice(form.price)}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="label-field" htmlFor="product-description">
            Tavsif *
          </label>
          <textarea
            id="product-description"
            rows="4"
            className="input-field resize-none"
            value={form.description}
            onChange={(event) => updateField('description', event.target.value)}
            placeholder="Mahsulot holati, xususiyatlari va boshqa ma'lumotlar..."
          />
        </div>

        <div className="md:col-span-2">
          <label className="label-field">Mahsulot rasmlari * (eng ko'pi bilan 4 ta)</label>
          <div className="flex flex-wrap gap-3">
            {form.images.map((image, index) => (
              <div key={`${image.slice(0, 40)}-${index}`} className="relative h-24 w-24 overflow-hidden rounded-xl border border-slate-200">
                <img src={image} alt={`Rasm ${index + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/70 text-white hover:bg-red-600"
                  aria-label="Rasmni o'chirish"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {form.images.length < 4 && (
              <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-primary-200 bg-primary-50/50 text-primary-600 transition-colors hover:bg-primary-50">
                <ImagePlus size={22} />
                <span className="text-xs font-semibold">Rasm qo'shish</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleImages}
                  className="hidden"
                />
              </label>
            )}
          </div>
          <p className="mt-2 text-xs text-slate-400">
            JPG, PNG yoki WebP • 5 MB gacha • avtomatik kichiklashtiriladi
          </p>
        </div>
      </div>

      {error && (
        <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Bekor qilish
        </button>
        <button type="submit" className="btn-primary">
          <Save size={17} /> {initial ? "O'zgarishlarni saqlash" : "E'lonni chop etish"}
        </button>
      </div>
    </form>
  )
}
