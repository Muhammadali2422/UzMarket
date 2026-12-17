import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, Phone, Send, ShoppingBag, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AuthPage() {
  const { currentUser, login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const sellerParam = searchParams.get('role') === 'seller'
  const initialMode = searchParams.get('mode') === 'register' || sellerParam ? 'register' : 'login'
  const [mode, setMode] = useState(initialMode)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    phone: '',
    telegram: '',
    city: '',
    role: sellerParam,
  })

  useEffect(() => setMode(initialMode), [initialMode])

  const redirectTo = location.state?.from || (form.role && mode === 'register' ? '/seller' : '/')

  useEffect(() => {
    if (currentUser) navigate(redirectTo, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser])

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (mode === 'login') {
      const result = login({ email: form.email, password: form.password })
      if (!result.ok) return setError(result.error)
      navigate(location.state?.from || (result.user.role === 'seller' ? '/seller' : '/'), { replace: true })
      return
    }

    if (form.name.trim().length < 2) return setError('Ismingizni kiriting.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("To'g'ri email manzilini kiriting.")
    if (form.password.length < 6) return setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak.")
    if (form.password !== form.confirm) return setError('Parollar mos kelmadi.')
    if (!form.phone.trim()) return setError('Telefon raqamini kiriting.')

    const result = register(form)
    if (!result.ok) return setError(result.error)
    navigate(result.user.role === 'seller' ? '/seller' : '/', { replace: true })
  }

  const handleDemoLogin = () => {
    const result = login({ email: 'demo@uzmarket.uz', password: 'demo123' })
    if (result.ok) navigate('/seller', { replace: true })
    else setError(result.error)
  }

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setError('')
    const next = new URLSearchParams(searchParams)
    if (nextMode === 'register') {
      next.set('mode', 'register')
    } else {
      next.delete('mode')
      next.delete('role')
      setForm((prev) => ({ ...prev, role: false }))
    }
    setSearchParams(next, { replace: true })
  }

  return (
    <main className="container-page flex min-h-[calc(100vh-5rem)] items-center justify-center py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card lg:grid-cols-2">
        {/* Info panel */}
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary-600 to-primary-500 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -left-20 top-1/3 h-56 w-56 rounded-full bg-blue-300/10 blur-2xl" />
          <Link to="/" className="relative flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <ShoppingBag size={21} />
            </span>
            <span className="text-xl font-extrabold">
              Uz<span className="text-blue-100">Market</span>
            </span>
          </Link>
          <div className="relative">
            <h2 className="text-3xl font-extrabold leading-tight">
              Mahalliy bozor endi <br /> sizning cho'ntagingizda
            </h2>
            <p className="mt-4 text-sm leading-7 text-primary-100">
              Mahsulot qo'ying, xaridor toping va bog'lanish uchun hech qanday vositachisiz ishlang.
            </p>
            <ul className="mt-8 space-y-3 text-sm font-medium">
              {["Ro'yxatdan o'tish 2 daqiqa", 'Mahsulotni osongina joylashtiring', "To'g'ridan-to'g'ri sotuvchi bilan bog'laning"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                      <Check size={14} />
                    </span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
          <p className="relative text-xs text-primary-100">© 2026 UzMarket</p>
        </div>

        {/* Form panel */}
        <div className="p-6 sm:p-10">
          <div className="mb-7 flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-all ${
                mode === 'login' ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Kirish
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-all ${
                mode === 'register' ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Ro'yxatdan o'tish
            </button>
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900">
            {mode === 'login' ? 'Xush kelibsiz!' : 'Yangi hisob yaratish'}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {mode === 'login'
              ? "Hisobingizga kirib, e'lonlaringizni boshqaring."
              : "Ma'lumotlaringizni to'ldiring va bozordan foydalanishni boshlang."}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="label-field" htmlFor="name">
                  To'liq ism
                </label>
                <div className="relative">
                  <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    id="name"
                    className="input-field pl-11"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="Ali Valiyev"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="label-field" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  id="email"
                  type="email"
                  className="input-field pl-11"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="name@example.uz"
                />
              </div>
            </div>

            <div>
              <label className="label-field" htmlFor="password">
                Parol
              </label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="input-field pl-11 pr-12"
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-primary-600"
                  aria-label={showPassword ? 'Parolni yashirish' : "Parolni ko'rsatish"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="label-field" htmlFor="confirm">
                    Parolni tasdiqlang
                  </label>
                  <div className="relative">
                    <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      id="confirm"
                      type="password"
                      className="input-field pl-11"
                      value={form.confirm}
                      onChange={(event) => updateField('confirm', event.target.value)}
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-field" htmlFor="phone">
                      Telefon *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        id="phone"
                        type="tel"
                        className="input-field pl-11"
                        value={form.phone}
                        onChange={(event) => updateField('phone', event.target.value)}
                        placeholder="+998901234567"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label-field" htmlFor="telegram">
                      Telegram
                    </label>
                    <div className="relative">
                      <Send className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        id="telegram"
                        className="input-field pl-11"
                        value={form.telegram}
                        onChange={(event) => updateField('telegram', event.target.value)}
                        placeholder="username"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="label-field" htmlFor="city">
                    Shahar
                  </label>
                  <input
                    id="city"
                    className="input-field"
                    value={form.city}
                    onChange={(event) => updateField('city', event.target.value)}
                    placeholder="Toshkent"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/40">
                  <input
                    type="checkbox"
                    checked={form.role}
                    onChange={(event) => updateField('role', event.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-primary-600"
                  />
                  <span>
                    <span className="block text-sm font-bold text-slate-800">Sotuvchi sifatida ro'yxatdan o'tish</span>
                    <span className="mt-0.5 block text-xs text-slate-500">Mahsulot qo'shish va e'lonlaringizni boshqarish uchun.</span>
                  </span>
                </label>
              </>
            )}

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
            )}

            <button type="submit" className="btn-primary w-full !py-3.5">
              {mode === 'login' ? 'Kirish' : 'Hisob yaratish'} <ArrowRight size={17} />
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50/60 p-4">
              <p className="text-xs font-bold text-primary-800">Demo hisob</p>
              <p className="mt-1 text-xs text-slate-600">demo@uzmarket.uz / demo123</p>
              <button
                type="button"
                onClick={handleDemoLogin}
                className="mt-3 text-xs font-bold text-primary-700 underline underline-offset-2 hover:text-primary-800"
              >
                Demo hisob bilan kirish
              </button>
            </div>
          )}

          <p className="mt-6 text-center text-xs text-slate-400">
            Davom etish orqali siz UzMarket xizmatlaridan foydalanishga rozilik bildirasiz.
          </p>
        </div>
      </div>
    </main>
  )
}
