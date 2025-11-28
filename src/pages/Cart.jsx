import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import CartItem from '../components/CartItem'

export default function Cart() {
  const { cart, updateQty, removeFromCart, total, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="mt-6">
          <p>Your cart is empty.</p>
          <Link to="/" className="mt-3 inline-block text-accent">Continue Shopping</Link>
        </div>
      ) : (
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-4 rounded shadow">
            {cart.map(i => (
              <CartItem
                key={i.id}
                item={i}
                onUpdate={(id, qty) => updateQty(id, qty)}
                onRemove={(id) => removeFromCart(id)}
              />
            ))}
            <div className="mt-4 flex justify-between items-center">
              <button onClick={clearCart} className="px-3 py-2 border rounded text-sm">Clear Cart</button>
              <div className="text-sm text-gray-500">Tip: No real checkout in demo</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <div className="text-lg font-semibold">Order Summary</div>
            <div className="mt-4 flex justify-between"><div>Items</div><div>{cart.reduce((s, i) => s + i.qty, 0)}</div></div>
            <div className="mt-2 flex justify-between"><div>Subtotal</div><div>₹{total}</div></div>
            <button onClick={() => navigate('/checkout')} className="mt-4 w-full px-4 py-2 bg-accent text-white rounded">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  )
}
