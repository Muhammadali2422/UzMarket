import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Send, ShoppingBag } from 'lucide-react'
import { CATEGORIES } from '../data/demoData'

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-100 bg-gradient-to-b from-white to-slate-50">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
              <ShoppingBag size={21} strokeWidth={2.4} />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Uz<span className="text-primary-600">Market</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
            O'zbekistondagi mahalliy sotuvchilar va xaridorlar uchun oddiy, ishonchli onlayn bozor.
          </p>
          <a
            href="https://t.me/uzmarket"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            <Send size={16} /> Telegram kanalimiz
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-slate-900">Kategoriyalar</h3>
          <ul className="space-y-2.5 text-sm text-slate-500">
            {CATEGORIES.slice(0, 5).map((category) => (
              <li key={category.id}>
                <Link
                  to={`/?category=${category.id}#products`}
                  className="transition-colors hover:text-primary-600"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-slate-900">Bog'lanish</h3>
          <ul className="space-y-3 text-sm text-slate-500">
            <li className="flex items-start gap-2.5">
              <MapPin size={17} className="mt-0.5 shrink-0 text-primary-500" />
              Toshkent sh., O'zbekiston
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={17} className="shrink-0 text-primary-500" />
              <a href="tel:+998781234567" className="hover:text-primary-600">
                +998 78 123 45 67
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={17} className="shrink-0 text-primary-500" />
              <a href="mailto:hello@uzmarket.uz" className="hover:text-primary-600">
                hello@uzmarket.uz
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-slate-900">Sotuvchilar uchun</h3>
          <p className="text-sm leading-6 text-slate-500">
            Mahsulotingizni 2 daqiqada joylashtiring va xaridorlar bilan to'g'ridan-to'g'ri bog'laning.
          </p>
          <Link to="/seller" className="btn-primary mt-5 !px-4 !py-2.5">
            Sotuvchi bo'lish
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-200/70">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 UzMarket. Barcha huquqlar himoyalangan.</p>
          <p>Oddiy bozor • Tez aloqa • Mahalliy mahsulotlar</p>
        </div>
      </div>
    </footer>
  )
}
