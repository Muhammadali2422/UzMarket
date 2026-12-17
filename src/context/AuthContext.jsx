import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEMO_USERS } from '../data/demoData'
import { makeId } from '../utils/format'
import { readStorage, writeStorage } from '../utils/storage'

const USERS_KEY = 'uzmarket_users'
const CURRENT_USER_KEY = 'uzmarket_current_user'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const stored = readStorage(USERS_KEY, null)
    return Array.isArray(stored) && stored.length ? stored : DEMO_USERS
  })
  const [currentUser, setCurrentUser] = useState(() => readStorage(CURRENT_USER_KEY, null))

  useEffect(() => {
    writeStorage(USERS_KEY, users)
  }, [users])

  useEffect(() => {
    if (currentUser) {
      writeStorage(CURRENT_USER_KEY, currentUser)
    } else {
      localStorage.removeItem(CURRENT_USER_KEY)
    }
  }, [currentUser])

  const login = ({ email, password }) => {
    const user = users.find(
      (item) => item.email.toLowerCase() === String(email).trim().toLowerCase() && item.password === password,
    )
    if (!user) return { ok: false, error: "Email yoki parol noto'g'ri." }
    setCurrentUser(user)
    return { ok: true, user }
  }

  const register = ({ name, email, password, phone, telegram, city, role }) => {
    const cleanEmail = String(email).trim().toLowerCase()
    if (users.some((item) => item.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "Bu email bilan allaqachon ro'yxatdan o'tilgan." }
    }
    const user = {
      id: makeId(),
      name: String(name).trim(),
      email: cleanEmail,
      password,
      role: role ? 'seller' : 'buyer',
      phone: String(phone).trim(),
      telegram: String(telegram || '').trim().replace(/^@/, ''),
      city: String(city || '').trim(),
    }
    setUsers((prev) => [...prev, user])
    setCurrentUser(user)
    return { ok: true, user }
  }

  const logout = () => setCurrentUser(null)

  const updateProfile = (updates) => {
    if (!currentUser) return
    const updated = { ...currentUser, ...updates }
    setCurrentUser(updated)
    setUsers((list) => list.map((item) => (item.id === updated.id ? updated : item)))
  }

  const value = useMemo(
    () => ({ users, currentUser, login, register, logout, updateProfile }),
    [users, currentUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth AuthContext ichida ishlatilishi kerak')
  return context
}
