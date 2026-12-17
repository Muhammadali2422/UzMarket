import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getInitials } from '../utils/format'

export default function Header() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const userMenuRef = useRef(null)

  useEffect(() => {
    if (location.pathname === '/') {
      setSearch(new URLSearchParams(location.search).get('search') || '')
    }
  }, [location])

  useEffect(() => {
    const closeOnOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserOpen(false)
      }
    }
    document.addEventListener('mousedown', closeOnOutside)
    return () => document.removeEventListener('mousedown', closeOnOutside)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setUserOpen(false)
  }, [location.pathname, location.search, location.hash])

  const handleSearch = (event) => {
    event.preventDefault()
    const query = search.trim()
    navigate(query ? `/?search=${encodeURIComponent(query)}#products` : '/#products')
  }

  const handleLogout = () => {
    logout()
    setUserOpen(false)
    navigate('/')
  }

  const navClass = (active) =>
    `btn-ghost relative !px-3.5 after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-primary-600 after:transition-all after:duration-300 hover:after:w-6 ${
      active ? '!text-primary-700 after:!w-6' : ''
    }`

  const isHome = location.pathname === '/'
  const isCategories = isHome && location.hash === '#categories'
  const isSeller = location.pathname === '/seller'

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center gap-4 lg:h-20">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="UzMarket bosh sahifa">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-600/25 transition-transform duration-300 hover:rotate-6 hover:scale-105">
            <ShoppingBag size={21} strokeWidth={2.4} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Uz<span className="text-primary-600">Market</span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-0.5 lg:flex">
          <Link className={navClass(isHome && !location.hash)} to="/">
            Bosh sahifa
          </Link>
          <Link className={navClass(isCategories)} to="/#categories">
            Kategoriyalar
          </Link>
          <Link className={navClass(isSeller)} to="/seller">
            Sotuvchi markazi
          </Link>
        </nav>

        <form onSubmit={handleSearch} className="ml-auto hidden max-w-md flex-1 md:block">
          <div className="group relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-primary-600" size={18} />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Mahsulot qidirish..."
              className="input-field py-2.5 pl-11 pr-4 shadow-sm transition-shadow focus:shadow-glow"
              aria-label="Mahsulot qidirish"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {currentUser ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserOpen((open) => !open)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1.5 pl-1.5 pr-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-primary-200 hover:bg-primary-50/60 hover:shadow-sm"
              >
                <span className="avatar h-8 w-8 rounded-lg text-xs">
                  {getInitials(currentUser.name)}
                </span>
                <span className="hidden max-w-24 truncate sm:block">{currentUser.name.split(' ')[0]}</span>
                <ChevronDown size={16} className={`text-slate-400 transition-transform ${userOpen ? 'rotate-180' : ''}`} />
              </button>
              {userOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-card animate-fade-up">
                  <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3">
                    <span className="avatar h-10 w-10 text-xs">
                      {getInitials(currentUser.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">{currentUser.name}</p>
                      <p className="truncate text-xs text-slate-500">{currentUser.email}</p>
                    </div>
                  </div>
                  {currentUser.role === 'seller' && (
                    <Link
                      to="/seller"
                      className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary-50 hover:text-primary-700"
                    >
                      <LayoutDashboard size={17} /> Sotuvchi markazi
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={17} /> Chiqish
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/auth" className="btn-ghost hidden sm:inline-flex">
                Kirish
              </Link>
              <Link to="/auth?mode=register" className="btn-primary !px-4 !py-2.5 sm:!px-5">
                <UserRound size={17} /> Ro'yxatdan o'tish
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-primary-200 hover:text-primary-600 lg:hidden"
            aria-label="Menyu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg animate-fade-up lg:hidden">
          <form onSubmit={handleSearch} className="mb-3 md:hidden">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Mahsulot qidirish..."
                className="input-field py-2.5 pl-11"
              />
            </div>
          </form>
          <nav className="flex flex-col gap-1">
            <Link to="/" className={`btn-ghost justify-start ${isHome && !location.hash ? '!bg-primary-50 !text-primary-700' : ''}`}>
              Bosh sahifa
            </Link>
            <Link to="/#categories" className={`btn-ghost justify-start ${isCategories ? '!bg-primary-50 !text-primary-700' : ''}`}>
              Kategoriyalar
            </Link>
            <Link to="/seller" className={`btn-ghost justify-start ${isSeller ? '!bg-primary-50 !text-primary-700' : ''}`}>
              Sotuvchi markazi
            </Link>
            {!currentUser && (
              <Link to="/auth" className="btn-ghost justify-start">
                Kirish
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
