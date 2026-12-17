import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEMO_PRODUCTS } from '../data/demoData'
import { makeId } from '../utils/format'
import { readStorage, writeStorage } from '../utils/storage'

const PRODUCTS_KEY = 'uzmarket_products'

const ProductContext = createContext(null)

function isBroken(value) {
  if (typeof value !== 'string') return false
  for (let index = 0; index < value.length; index += 1) {
    if (value.charCodeAt(index) === 0xfffd) return true
  }
  return false
}

function loadProducts() {
  const stored = readStorage(PRODUCTS_KEY, null)
  if (!Array.isArray(stored)) return DEMO_PRODUCTS

  const demoIds = new Set(DEMO_PRODUCTS.map((product) => product.id))
  const hasBrokenDemo = stored.some(
    (product) =>
      demoIds.has(product.id) &&
      [product.name, product.description, product.sellerName, product.city].some(isBroken),
  )
  if (!hasBrokenDemo) return stored

  const customProducts = stored.filter((product) => !demoIds.has(product.id))
  return [...customProducts, ...DEMO_PRODUCTS]
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(loadProducts)

  useEffect(() => {
    writeStorage(PRODUCTS_KEY, products)
  }, [products])

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: makeId(),
      createdAt: new Date().toISOString(),
      featured: false,
    }
    setProducts((prev) => [newProduct, ...prev])
    return newProduct
  }

  const updateProduct = (id, updates) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id))
  }

  const getProduct = (id) => products.find((item) => item.id === id)

  const getSellerProducts = (sellerId) =>
    products
      .filter((item) => item.sellerId === sellerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const value = useMemo(
    () => ({ products, addProduct, updateProduct, deleteProduct, getProduct, getSellerProducts }),
    [products],
  )

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProducts() {
  const context = useContext(ProductContext)
  if (!context) throw new Error('useProducts ProductContext ichida ishlatilishi kerak')
  return context
}
