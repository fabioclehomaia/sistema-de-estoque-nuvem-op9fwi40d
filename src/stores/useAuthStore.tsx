import React, { createContext, useContext, useState, useMemo } from 'react'
import { User, MOCK_USERS } from '@/lib/mock-data'

interface AuthStore {
  user: User | null
  users: User[]
  login: (id: string) => void
  addUser: (user: Omit<User, 'id'>) => void
  updateUser: (id: string, updates: Partial<User>) => void
  deleteUser: (id: string) => void
}

const AuthContext = createContext<AuthStore | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(MOCK_USERS)
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0])

  const login = (id: string) => {
    const u = users.find((u) => u.id === id)
    if (u) setCurrentUser(u)
  }

  const addUser = (u: Omit<User, 'id'>) => {
    const newUser = { ...u, id: `usr_${Date.now()}` }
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
      setCurrentUser(users.find((u) => u.id !== id) || null)
    }
  }

  const value = useMemo(
    () => ({
      user: currentUser,
      users,
      login,
      addUser,
      updateUser,
      deleteUser,
    }),
    [currentUser, users],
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
