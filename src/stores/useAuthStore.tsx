import React, { createContext, useContext, useState, useMemo, useEffect } from 'react'
import { User, MOCK_USERS, Role } from '@/lib/mock-data'

interface AuthStore {
  user: User | null
  users: User[]
  isInitialized: boolean
  login: (email: string, pass: string) => boolean
  logout: () => void
  addUser: (user: Omit<User, 'id'>) => void
  updateUser: (id: string, updates: Partial<User>) => void
  deleteUser: (id: string) => void
  resetPassword: (email: string) => boolean
}

const AuthContext = createContext<AuthStore | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false)

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const stored = localStorage.getItem('estoque_users')
      if (stored) {
        const parsed = JSON.parse(stored) as User[]
        // Migração para forçar a atualização de credenciais antigas em cache local para a nova padrão
        return parsed.map((u) => {
          if (['admin', 'lider', '123'].includes(u.password || '')) {
            return { ...u, password: 'Estoquecena123' }
          }
          return u
        })
      }
      return MOCK_USERS
    } catch {
      return MOCK_USERS
    }
  })

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('estoque_current_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    localStorage.setItem('estoque_users', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('estoque_current_user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('estoque_current_user')
    }
  }, [currentUser])

  useEffect(() => {
    setIsInitialized(true)
  }, [])

  const login = (email: string, pass: string) => {
    const ownerEmail = import.meta.env.VITE_OWNER_EMAIL || 'admin@estoquecena.com'
    let u = users.find((usr) => usr.email === email && usr.password === pass)

    // Criação inicial do Gestor Master com senha padrão
    if (!u && email === ownerEmail && pass === 'Estoquecena123') {
      const newUser: User = {
        id: `usr_${Date.now()}`,
        unitId: 'u1',
        name: 'Gestor Master',
        email,
        password: 'Estoquecena123',
        role: 'gestor',
        assignedAreaIds: [],
        avatarUrl: `https://img.usecurling.com/ppl/thumbnail?seed=${Date.now()}`,
      }
      setUsers((prev) => [...prev, newUser])
      setCurrentUser(newUser)
      return true
    }

    if (u) {
      if (email === ownerEmail && u.role !== 'gestor') {
        const updated = { ...u, role: 'gestor' as Role }
        updateUser(u.id, { role: 'gestor' })
        setCurrentUser(updated)
      } else {
        setCurrentUser(u)
      }
      return true
    }
    return false
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const addUser = (u: Omit<User, 'id'>) => {
    const newUser = { ...u, id: `usr_${Date.now()}`, password: 'Estoquecena123' }
    setUsers((prev) => [...prev, newUser])
  }

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)))
    if (currentUser?.id === id) {
      setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev))
    }
  }

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
    if (currentUser?.id === id) {
      setCurrentUser(null)
    }
  }

  const resetPassword = (email: string) => {
    const user = users.find((u) => u.email === email)
    if (user) {
      updateUser(user.id, { password: 'Estoquecena123' })
      return true
    }
    return false
  }

  const value = useMemo(
    () => ({
      user: currentUser,
      users,
      isInitialized,
      login,
      logout,
      addUser,
      updateUser,
      deleteUser,
      resetPassword,
    }),
    [currentUser, users, isInitialized],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthStore() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthStore must be used within an AuthProvider')
  }
  return context
}
