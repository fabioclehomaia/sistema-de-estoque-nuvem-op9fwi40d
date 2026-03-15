import React, { createContext, useContext, useState, useMemo } from 'react'
import {
  Area,
  Category,
  MOCK_AREAS,
  MOCK_CATEGORIES,
  MOCK_PRODUCTS,
  Product,
} from '@/lib/mock-data'

type CountsState = Record<string, Record<string, number>> // productId -> areaId -> quantity

interface InventoryStore {
  products: Product[]
  areas: Area[]
  categories: Category[]
  counts: CountsState
  setCount: (productId: string, areaId: string, quantity: number | undefined) => void
  getTotalCount: (productId: string) => number
  getAreaCount: (productId: string, areaId: string) => number | undefined
}

const InventoryContext = createContext<InventoryStore | undefined>(undefined)

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [counts, setCounts] = useState<CountsState>({
    // Initial mock data state to show the app working
    p1: { a1: 20, a3: 40 },
    p2: { a3: 25 },
    p3: { a1: 50, a2: 10, a3: 30 },
    p4: { a2: 8 }, // Low stock (min 10)
    p8: { a1: 2, a2: 1 }, // Low stock (min 5, total 3)
  })

  const setCount = (productId: string, areaId: string, quantity: number | undefined) => {
    setCounts((prev) => {
      const productCounts = prev[productId] || {}
      if (quantity === undefined) {
        const newProductCounts = { ...productCounts }
        delete newProductCounts[areaId]
        return { ...prev, [productId]: newProductCounts }
      }
      return {
        ...prev,
        [productId]: { ...productCounts, [areaId]: quantity },
      }
    })
  }

  const getTotalCount = (productId: string) => {
    const productCounts = counts[productId] || {}
    return Object.values(productCounts).reduce((sum, val) => sum + val, 0)
  }

  const getAreaCount = (productId: string, areaId: string) => {
    return counts[productId]?.[areaId]
  }

  const value = useMemo(
    () => ({
      products: MOCK_PRODUCTS,
      areas: MOCK_AREAS,
      categories: MOCK_CATEGORIES,
      counts,
      setCount,
      getTotalCount,
      getAreaCount,
    }),
    [counts],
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
