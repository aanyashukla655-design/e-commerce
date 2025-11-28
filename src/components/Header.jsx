import React, { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { AdminContext } from '../context/AdminContext'

export default function Header() {
  const { cart } = useContext(CartContext)
  const { isAdmin, logout } = useContext(AdminContext)
  const navigate = useNavigate()

  return (
    <header className="bg-white shadow">
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="text-2xl font-bold text-accent">MyStore</div>
          <div className="text-sm text-gray-500 hidden md:block">React + Vite + Tailwind</div>
        </Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-accent font-medium' : 'text-gray-700'}>Shop</NavLink>
          <NavLink to="/cart" className={({isActive}) => isActive ? 'text-accent font-medium' : 'text-gray-700'}>
            Cart ({cart.reduce((s, i) => s + i.qty, 0)})
          </NavLink>
          <NavLink to="/checkout" className="text-gray-700">Checkout</NavLink>
          <NavLink to="/admin" className="text-gray-700">Admin</NavLink>

          {isAdmin ? (
            <>
              <button
                onClick={() => { logout(); navigate('/') }}
                className="ml-2 px-3 py-1 border rounded text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/admin/login" className="ml-2 px-3 py-1 border rounded text-sm">Admin Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
