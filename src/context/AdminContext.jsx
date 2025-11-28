import React, { createContext, useEffect, useState } from 'react'

export const AdminContext = createContext()

const STORAGE_KEY = 'my_store_admin'

// WARNING: For demo only. Hardcoded password:
export const DEMO_ADMIN_PASSWORD = 'Admin@123'

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : false
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(isAdmin))
    } catch {}
  }, [isAdmin])

  const login = (password) => {
    if (password === DEMO_ADMIN_PASSWORD) {
      setIsAdmin(true)
      return true
    }
    return false
  }

  const logout = () => setIsAdmin(false)

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AdminContext.Provider>
  )
}
