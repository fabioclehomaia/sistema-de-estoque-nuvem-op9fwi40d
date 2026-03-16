import React, { createContext, useContext, useState, useMemo } from 'react'
import { useAuthStore } from './useAuthStore'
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
type SupplierMapping = Record<string, string>

interface ImportResult {
  success: boolean
  message: string
}

interface PurchaseItem {
  supplierName: string
  productId: string
  quantity: number
  unitPrice: number
}

interface InventoryStore {
  products: Product[]
  areas: Area[]
  subAreas: SubArea[]
  categories: Category[]
  counts: CountsState
  supplierMappings: SupplierMapping
  setCount: (productId: string, subAreaId: string, quantity: number | undefined) => void
  getTotalCount: (productId: string) => number
  getSubAreaCount: (productId: string, subAreaId: string) => number | undefined
  getAreaCount: (productId: string, areaId: string) => number | undefined
  updateProduct: (id: string, updates: Partial<Product>) => void
  addProduct: (product: Omit<Product, 'id'>) => string
  deleteProduct: (id: string) => void
  importExcelProducts: (file: File, unitId: string) => Promise<ImportResult>
  registerPurchase: (items: PurchaseItem[], subAreaId: string) => void
}

const InventoryContext = createContext<InventoryStore | undefined>(undefined)

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore()
  const currentUnitId = user?.unitId || 'u1'

  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS)
  const [counts, setCounts] = useState<CountsState>({
    p1: { sa13: 20, sa1: 40 },
    p2: { sa13: 25 },
    p3: { sa13: 50, sa8: 10, sa12: 30 },
    p4: { sa5: 8 },
    p8: { sa9: 2, sa10: 1 },
  })

  const [supplierMappings, setSupplierMappings] = useState<SupplierMapping>({
    'Coca-Cola (Lata)': 'p1',
  })

  const unitProducts = useMemo(
    () => products.filter((p) => p.unitId === currentUnitId),
    [products, currentUnitId],
  )
  const unitAreas = useMemo(
    () => MOCK_AREAS.filter((a) => a.unitId === currentUnitId),
    [currentUnitId],
  )
  const unitSubAreas = useMemo(
    () => MOCK_SUBAREAS.filter((sa) => sa.unitId === currentUnitId),
    [currentUnitId],
  )
  const unitCategories = useMemo(
    () => MOCK_CATEGORIES.filter((c) => c.unitId === currentUnitId),
    [currentUnitId],
  )

  const setCount = (productId: string, subAreaId: string, quantity: number | undefined) => {
    setCounts((prev) => {
      const pCounts = { ...(prev[productId] || {}) }
      if (quantity === undefined) delete pCounts[subAreaId]
      else pCounts[subAreaId] = quantity
      return { ...prev, [productId]: pCounts }
    })
  }

  const getTotalCount = (productId: string) =>
    Object.values(counts[productId] || {}).reduce((sum, val) => sum + val, 0)
  const getSubAreaCount = (productId: string, subAreaId: string) => counts[productId]?.[subAreaId]

  const getAreaCount = (productId: string, areaId: string) => {
    const areaSubAreas = unitSubAreas.filter((sa) => sa.areaId === areaId)
    let total = 0,
      hasCount = false
    for (const sa of areaSubAreas) {
      if (counts[productId]?.[sa.id] !== undefined) {
        total += counts[productId]![sa.id]
        hasCount = true
      }
    }
    return hasCount ? total : undefined
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const addProduct = (product: Omit<Product, 'id'>) => {
    const id = `p${Date.now()}`
    setProducts((prev) => [...prev, { ...product, id }])
    return id
  }

  const deleteProduct = (id: string) => setProducts((prev) => prev.filter((p) => p.id !== id))

  const importExcelProducts = async (file: File, unitId: string): Promise<ImportResult> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Produtos importados com sucesso.' })
      }, 1500)
    })
  }

  const registerPurchase = (items: PurchaseItem[], subAreaId: string) => {
    setCounts((prev) => {
      const next = { ...prev }
      items.forEach((item) => {
        if (!next[item.productId]) next[item.productId] = {}
        const current = next[item.productId][subAreaId] || 0
        next[item.productId][subAreaId] = current + item.quantity
      })
      return next
    })

    setProducts((prev) =>
      prev.map((p) => {
        const match = items.find((i) => i.productId === p.id)
        return match ? { ...p, price: match.unitPrice } : p
      }),
    )

    setSupplierMappings((prev) => {
      const next = { ...prev }
      items.forEach((item) => {
        next[item.supplierName] = item.productId
      })
      return next
    })
  }

  const value = useMemo(
    () => ({
      products: unitProducts,
      areas: unitAreas,
      subAreas: unitSubAreas,
      categories: unitCategories,
      counts,
      supplierMappings,
      setCount,
      getTotalCount,
      getSubAreaCount,
      getAreaCount,
      updateProduct,
      addProduct,
      deleteProduct,
      importExcelProducts,
      registerPurchase,
    }),
    [unitProducts, unitAreas, unitSubAreas, unitCategories, counts, supplierMappings],
  )

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
}

export default function useInventoryStore() {
  const context = useContext(InventoryContext)
  if (!context) throw new Error('useInventoryStore must be used within an InventoryProvider')
  return context
}
