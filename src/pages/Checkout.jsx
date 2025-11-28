import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo: no real order processing. Clear cart and show message.
    alert(`Thanks ${name}! Your order of ₹${total} is placed (demo).`)
    clearCart()
    navigate('/')
  }

  if (cart.length === 0) return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <p className="mt-4">Your cart is empty.</p>
    </div>
  )

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <form onSubmit={handleSubmit} className="mt-6 max-w-lg">
        <label className="block">
          <div className="text-sm">Full Name</div>
          <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2" />
        </label>
        <label className="block mt-3">
          <div className="text-sm">Address</div>
          <textarea required value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded px-3 py-2" />
        </label>
        <div className="mt-4">
          <div className="flex justify-between">
            <div>Total</div>
            <div className="font-bold">₹{total}</div>
          </div>
        </div>
        <button className="mt-4 px-4 py-2 bg-accent text-white rounded">Place Order (Demo)</button>
      </form>
    </div>
  )
}
