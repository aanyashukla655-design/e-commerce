import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../api/mockApi'
import { CartContext } from '../context/CartContext'
import Loader from '../components/Loader'

export default function Product() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const { addToCart } = useContext(CartContext)

  useEffect(() => {
    setLoading(true)
    getProductById(id).then(p => {
      setProduct(p)
      setLoading(false)
    })
  }, [id])

  if (loading) return <Loader />
  if (!product) return <div className="container py-10">Product not found.</div>

  return (
    <div className="container py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img src={product.imageURL} alt={product.title} className="w-full object-cover rounded" loading="lazy" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <div className="text-sm text-gray-500 mt-1">{product.category}</div>
          <div className="mt-4 text-gray-700">{product.description}</div>
          <div className="mt-4 text-2xl font-bold">₹{product.price}</div>
          <div className="mt-4 flex items-center gap-3">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="w-24 border rounded px-2 py-1"
            />
            <button onClick={() => addToCart(product, qty)} className="px-4 py-2 bg-accent text-white rounded">Add to Cart</button>
          </div>
          <div className="mt-4 text-sm text-gray-600">Stock: {product.stock}</div>
        </div>
      </div>
    </div>
  )
}
