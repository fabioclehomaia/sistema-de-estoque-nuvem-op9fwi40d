import React, { createContext, useContext, useState, useMemo } from 'react'
import {
  Area,
  SubArea,
  Category,
  MOCK_AREAS,
  MOCK_SUBAREAS,
  MOCK_CATEGORIES,
  MOCK_PRODUCTS,
  Product,
} from '@/lib/mock-data'

type CountsState = Record<string, Record<string, number>>

interface InventoryStore {
  products: Product[]
  areas: Area[]
  subAreas: SubArea[]
  categories: Category[]
  counts: CountsState
  setCount: (productId: string, subAreaId: string, quantity: number | undefined) => void
  getTotalCount: (productId: string) => number
  getSubAreaCount: (productId: string, subAreaId: string) => number | undefined
  getAreaCount: (productId: string, areaId: string) => number | undefined
  updateProduct: (id: string, updates: Partial<Product>) => void
}

const InventoryContext = createContext<InventoryStore | undefined>(undefined)

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS)
  const [counts, setCounts] = useState<CountsState>({
    p1: { sa13: 20, sa1: 40 },
    p2: { sa13: 25 },
    p3: { sa13: 50, sa8: 10, sa12: 30 },
    p4: { sa5: 8 },
    p8: { sa9: 2, sa10: 1 },
  })

  const setCount = (productId: string, subAreaId: string, quantity: number | undefined) => {
    setCounts((prev) => {
      const productCounts = prev[productId] || {}
      if (quantity === undefined) {
        const newProductCounts = { ...productCounts }
        delete newProductCounts[subAreaId]
        return { ...prev, [productId]: newProductCounts }
      }
      return {
        ...prev,
        [productId]: { ...productCounts, [subAreaId]: quantity },
      }
    })
  }

  const getTotalCount = (productId: string) => {
    const productCounts = counts[productId] || {}
    return Object.values(productCounts).reduce((sum, val) => sum + val, 0)
  }

  const getSubAreaCount = (productId: string, subAreaId: string) => {
    return counts[productId]?.[subAreaId]
  }

  const getAreaCount = (productId: string, areaId: string) => {
    const areaSubAreas = MOCK_SUBAREAS.filter((sa) => sa.areaId === areaId)
    let total = 0
    let hasCount = false

    for (const sa of areaSubAreas) {
      const count = counts[productId]?.[sa.id]
      if (count !== undefined) {
        total += count
        hasCount = true
      }
    }

    return hasCount ? total : undefined
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const value = useMemo(
    () => ({
      products,
      areas: MOCK_AREAS,
      subAreas: MOCK_SUBAREAS,
      categories: MOCK_CATEGORIES,
      counts,
      setCount,
      getTotalCount,
      getSubAreaCount,
      getAreaCount,
      updateProduct,
    }),
    [products, counts],
  )

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
}

export default function useInventoryStore() {
  const context = useContext(InventoryContext)
  if (!context) {
    throw new Error('useInventoryStore must be used within an InventoryProvider')
  }
  return context
}
