export function formatPrice(value) {
  const amount = Number(value) || 0
  return `${new Intl.NumberFormat('uz-UZ').format(amount)} so'm`
}

export function formatDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('uz-UZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}

export function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

export function getCategoryName(categories, id) {
  return categories.find((category) => category.id === id)?.name || 'Boshqa'
}
