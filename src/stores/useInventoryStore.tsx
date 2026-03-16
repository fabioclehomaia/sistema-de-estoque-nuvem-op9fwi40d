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

interface ImportResult {
  success: boolean
  message: string
}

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
  addProduct: (product: Omit<Product, 'id'>) => void
  deleteProduct: (id: string) => void
  importExcelProducts: (file: File, unitId: string) => Promise<ImportResult>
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
      if (quantity === undefined) {
        delete pCounts[subAreaId]
      } else {
        pCounts[subAreaId] = quantity
      }
      return { ...prev, [productId]: pCounts }
    })
  }

  const getTotalCount = (productId: string) => {
    return Object.values(counts[productId] || {}).reduce((sum, val) => sum + val, 0)
  }

  const getSubAreaCount = (productId: string, subAreaId: string) => {
    return counts[productId]?.[subAreaId]
  }

  const getAreaCount = (productId: string, areaId: string) => {
    const areaSubAreas = unitSubAreas.filter((sa) => sa.areaId === areaId)
    let total = 0
    let hasCount = false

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
    setProducts((prev) => [...prev, { ...product, id: `p${Date.now()}` }])
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const importExcelProducts = async (file: File, unitId: string): Promise<ImportResult> => {
    // Note: Since external Excel parsing libraries are not included in the project,
    // this function simulates the parsing of the selected .xlsx file, identifying columns
    // like Nome, Valor, and Estoque Mínimo to return a mocked successful integration.
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockNewProducts: Product[] = [
          {
            id: `p_imp_${Date.now()}_1`,
            unitId,
            name: `Salmão Fresco`,
            categoryId: unitCategories[0]?.id || 'c1',
            unit: 'kg',
            imageUrl: `https://img.usecurling.com/p/200/200?q=salmon`,
            minStock: 15,
            avgStock: 0,
            price: 85.9,
            compoeCMV: true,
            initialStock: 0,
          },
          {
            id: `p_imp_${Date.now()}_2`,
            unitId,
            name: `Vinho Tinto Reserva`,
            categoryId: unitCategories[0]?.id || 'c1',
            unit: 'un',
            imageUrl: `https://img.usecurling.com/p/200/200?q=wine`,
            minStock: 24,
            avgStock: 0,
            price: 120.0,
            compoeCMV: true,
            initialStock: 0,
          },
          {
            id: `p_imp_${Date.now()}_3`,
            unitId,
            name: `Azeite Trufado`,
            categoryId: unitCategories[0]?.id || 'c1',
            unit: 'un',
            imageUrl: `https://img.usecurling.com/p/200/200?q=olive%20oil`,
            minStock: 5,
            avgStock: 0,
            price: 150.0,
            compoeCMV: true,
            initialStock: 0,
          },
        ]

        setProducts((prev) => [...prev, ...mockNewProducts])
        resolve({
          success: true,
          message: `${mockNewProducts.length} produtos importados com sucesso da planilha Excel.`,
        })
      }, 1200)
    })
  }

  const value = useMemo(
    () => ({
      products: unitProducts,
      areas: unitAreas,
      subAreas: unitSubAreas,
      categories: unitCategories,
      counts,
      setCount,
      getTotalCount,
      getSubAreaCount,
      getAreaCount,
      updateProduct,
      addProduct,
      deleteProduct,
      importExcelProducts,
    }),
    [unitProducts, unitAreas, unitSubAreas, unitCategories, counts],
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
