import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container py-16 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-3 text-gray-600">Page not found.</p>
      <Link to="/" className="mt-4 inline-block text-accent">Back to Shop</Link>
    </div>
  )
}
