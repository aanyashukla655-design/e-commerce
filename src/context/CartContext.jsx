import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext()

const STORAGE_KEY = 'my_store_cart'

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {}
  }, [cart])

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const idx = prev.findIndex(i => String(i.id) === String(product.id))
      if (idx > -1) {
        const copy = [...prev]
        copy[idx].qty += qty
        return copy
      }
      return [{ id: product.id, product, qty }, ...prev]
    })
  }

  const updateQty = (id, qty) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const clearCart = () => setCart([])

  const total = cart.reduce((s, item) => s + (item.product.price * item.qty), 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}
