import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Search, SlidersHorizontal, Sparkles, Users, X, Zap } from 'lucide-react'
import CategoryCard from '../components/CategoryCard'
import ProductCard from '../components/ProductCard'
import { CATEGORIES } from '../data/demoData'
import { useProducts } from '../context/ProductContext'

export default function HomePage() {
  const { products } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()

  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'newest'
  const [heroSearch, setHeroSearch] = useState(search)

  useEffect(() => {
    setHeroSearch(search)
  }, [search])

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 80)
    }
  }, [location.hash])

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setSearchParams(next)
    if (location.hash) {
      window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 50)
    }
  }

  const sellerCount = useMemo(
    () => new Set(products.map((product) => product.sellerId)).size,
    [products],
  )

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    const result = products.filter((product) => {
      const matchesCategory = !category || product.category === category
      const categoryName = CATEGORIES.find((item) => item.id === product.category)?.name || ''
      const haystack = `${product.name} ${product.description} ${product.sellerName} ${categoryName}`.toLowerCase()
      return matchesCategory && (!query || haystack.includes(query))
    })

    return result.sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      return new Date(b.createdAt) - new Date(a.createdAt)
    })
  }, [products, category, search, sort])

  const hasFilters = Boolean(category || search || sort !== 'newest')
  const featuredProducts = filteredProducts.filter((product) => product.featured).slice(0, 4)
  const latestProducts = filteredProducts.filter((product) => !product.featured)
  const heroImages = products.slice(0, 3)

  const handleCategory = (id) => {
    updateParams({ category: category === id ? '' : id, search: '' })
  }

  const handleSearch = (event) => {
    event.preventDefault()
    updateParams({ search: heroSearch.trim(), category: '' })
    window.setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 60)
  }

  return (
    <main>
      {/* Hero */}
      <section className="container-page pt-8 sm:pt-12">
        <div className="relative overflow-hidden rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50 via-white to-blue-50 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-primary-700 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-600" />
                </span>
                Mahalliy bozor • Onlayn
              </span>
              <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Kerakli narsangizni <span className="text-primary-600">toping</span> bir daqiqada
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                O'zbekistondagi sotuvchilarning mahsulotlarini qidirib toping, narxlarni solishtiring va to'g'ridan-to'g'ri bog'laning.
              </p>

              <form onSubmit={handleSearch} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                  <input
                    type="search"
                    value={heroSearch}
                    onChange={(event) => setHeroSearch(event.target.value)}
                    placeholder="Nima qidirayapsiz?"
                    className="input-field !bg-white/90 py-3.5 pl-12 shadow-sm"
                  />
                </div>
                <button type="submit" className="btn-primary !py-3.5">
                  Qidirish <ArrowRight size={17} />
                </button>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <button
                  type="button"
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-primary-700 transition-colors hover:bg-primary-50"
                >
                  <ArrowRight size={14} /> Mahsulotlarni ko'rish
                </button>
                <span className="h-4 w-px bg-slate-200" />
                <Link
                  to="/seller"
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
                >
                  <Users size={14} /> Sotuvchi bo'lish
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200/70 pt-6 text-xs font-medium text-slate-500 sm:text-sm">
                <div>
                  <span className="text-xl font-extrabold text-slate-900">{products.length}+</span>
                  <span className="ml-1.5 text-slate-500">mahsulot</span>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-slate-900">{sellerCount}</span>
                  <span className="ml-1.5 text-slate-500">sotuvchi</span>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-slate-900">{CATEGORIES.length}</span>
                  <span className="ml-1.5 text-slate-500">kategoriya</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { icon: Zap, text: "Tez bog'lanish" },
                  { icon: CheckCircle2, text: "To'g'ridan-to'g'ri sotuvchi" },
                  { icon: Users, text: 'Mahalliy mahsulotlar' },
                ].map((item) => (
                  <span
                    key={item.text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-slate-600"
                  >
                    <item.icon size={13} className="text-primary-600" /> {item.text}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative hidden h-80 lg:block">
              {heroImages.map((product, index) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className={`group absolute overflow-hidden rounded-2xl border-4 border-white bg-white shadow-card transition-all duration-500 hover:z-10 hover:-translate-y-2 hover:shadow-card-hover ${
                    index === 0
                      ? 'left-2 top-2 w-52 rotate-[-6deg]'
                      : index === 1
                        ? 'right-2 top-10 w-48 rotate-[5deg]'
                        : 'bottom-2 left-24 w-56 rotate-[-2deg]'
                  }`}
                >
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="px-3 py-2.5">
                    <p className="truncate text-xs font-bold text-slate-800">{product.name}</p>
                    <p className="mt-0.5 text-xs font-semibold text-primary-600">
                      {new Intl.NumberFormat('uz-UZ').format(product.price)} so'm
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="container-page scroll-mt-24 pt-16 sm:pt-20">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Kategoriyalar</p>
            <h2 className="section-title mt-2">Nima qidirayapsiz?</h2>
            <p className="mt-2 text-sm text-slate-500">Kerakli mahsulotni bir bosish bilan toping.</p>
          </div>
          <button
            type="button"
            onClick={() => updateParams({ category: '', search: '' })}
            className="btn-ghost"
          >
            Barcha kategoriyalar <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((item) => (
            <CategoryCard
              key={item.id}
              category={item}
              active={category === item.id}
              count={products.filter((product) => product.category === item.id).length}
              onClick={() => handleCategory(item.id)}
            />
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="container-page scroll-mt-24 pt-16 sm:pt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
              {hasFilters ? 'Natijalar' : 'Bozor'}
            </p>
            <h2 className="section-title mt-2">
              {search
                ? `"${search}" uchun natijalar`
                : category
                  ? CATEGORIES.find((item) => item.id === category)?.name
                  : sort !== 'newest'
                    ? "Narx bo'yicha saralangan mahsulotlar"
                    : 'Tanlangan va yangi mahsulotlar'}
            </h2>
            <p className="mt-2 text-sm text-slate-500">{filteredProducts.length} ta mahsulot topildi</p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm transition-shadow hover:shadow-card">
            <SlidersHorizontal size={17} className="text-slate-400" />
            <select
              value={sort}
              onChange={(event) => updateParams({ sort: event.target.value === 'newest' ? '' : event.target.value })}
              className="cursor-pointer bg-transparent pr-1 font-semibold text-slate-700 outline-none"
              aria-label="Narx bo'yicha saralash"
            >
              <option value="newest">Eng yangilari</option>
              <option value="price-asc">Narx: kichikdan kattaga</option>
              <option value="price-desc">Narx: kattadan kichikka</option>
            </select>
          </div>
        </div>

        {(search || category) && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {search && (
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700">
                Qidiruv: {search}
                <button type="button" onClick={() => updateParams({ search: '' })} aria-label="Qidiruvni tozalash">
                  <X size={13} />
                </button>
              </span>
            )}
            {category && (
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700">
                Kategoriya: {CATEGORIES.find((item) => item.id === category)?.name}
                <button type="button" onClick={() => updateParams({ category: '' })} aria-label="Kategoriyani tozalash">
                  <X size={13} />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={() => updateParams({ category: '', search: '', sort: '' })}
              className="text-xs font-semibold text-slate-500 underline-offset-2 hover:text-primary-600 hover:underline"
            >
              Hammasini tozalash
            </button>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 py-16 text-center">
            <span className="text-4xl">🔍</span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Hech narsa topilmadi</h3>
            <p className="mt-2 text-sm text-slate-500">Boshqa so'z bilan qidirib ko'ring yoki filtrlarni tozalang.</p>
            <button
              type="button"
              onClick={() => updateParams({ category: '', search: '', sort: '' })}
              className="btn-primary mt-6"
            >
              Filtrlarni tozalash
            </button>
          </div>
        ) : hasFilters ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="space-y-14">
            {featuredProducts.length > 0 && (
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <Sparkles size={19} className="text-primary-600" />
                  <h3 className="text-lg font-extrabold text-slate-900">Tanlangan mahsulotlar</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {latestProducts.length > 0 && (
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary-600" />
                  <h3 className="text-lg font-extrabold text-slate-900">Eng so'nggi e'lonlar</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {latestProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Seller CTA */}
      <section className="container-page pt-16 sm:pt-20">
        <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 px-7 py-9 text-white shadow-card sm:flex-row sm:items-center sm:px-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-300/10 blur-2xl" />
          <div className="relative z-10">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Mahsulotingizni soting</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-primary-100">
              Sotuvchi sifatida ro'yxatdan o'ting, mahsulotingizni joylashtiring va xaridorlar bilan bevosita bog'laning.
            </p>
          </div>
          <Link
            to="/seller"
            className="relative z-10 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-700 shadow-lg shadow-primary-900/10 transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Sotuvchi bo'lish <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}
