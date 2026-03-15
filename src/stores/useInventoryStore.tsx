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
  importProducts: (csvText: string, unitId: string) => ImportResult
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
    const areaSubAreas = unitSubAreas.filter((sa) => sa.areaId === areaId)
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

  const addProduct = (product: Omit<Product, 'id'>) => {
    setProducts((prev) => [...prev, { ...product, id: `p${Date.now()}` }])
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const importProducts = (csvContent: string, unitId: string): ImportResult => {
    const lines = csvContent
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l)

    if (lines.length < 2) {
      return { success: false, message: 'O arquivo está vazio ou não possui a linha de cabeçalho.' }
    }

    try {
      const newProducts: Product[] = lines.slice(1).map((line, i) => {
        const parts = line.split(',')
        if (parts.length < 3) {
          throw new Error(
            `A linha ${i + 2} não contém todas as colunas (Nome, Preço, Estoque Mínimo).`,
          )
        }

        const name = parts[0]?.trim()
        if (!name) {
          throw new Error(`A linha ${i + 2} está sem o nome do produto.`)
        }

        const priceRaw = parts[1]?.trim().replace(',', '.') || '0'
        const price = parseFloat(priceRaw)
        if (isNaN(price)) {
          throw new Error(`A linha ${i + 2} possui um valor unitário inválido.`)
        }

        const minStockRaw = parts[2]?.trim() || '0'
        const minStock = parseInt(minStockRaw, 10)
        if (isNaN(minStock)) {
          throw new Error(`A linha ${i + 2} possui um estoque mínimo inválido.`)
        }

        return {
          id: `p_imp_${Date.now()}_${i}`,
          unitId,
          name,
          categoryId: unitCategories[0]?.id || 'c1',
          unit: 'un',
          imageUrl: `https://img.usecurling.com/p/200/200?q=${encodeURIComponent(name.split(' ')[0] || 'box')}`,
          minStock,
          avgStock: 0,
          price,
          compoeCMV: true,
          initialStock: 0,
        }
      })

      setProducts((prev) => [...prev, ...newProducts])
      return { success: true, message: `${newProducts.length} produtos importados com sucesso.` }
    } catch (e: any) {
      return { success: false, message: e.message || 'Erro ao processar o arquivo CSV.' }
    }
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
      importProducts,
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
