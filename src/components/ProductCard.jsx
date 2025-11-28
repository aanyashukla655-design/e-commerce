import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-44 md:h-48 bg-gray-100 flex items-center justify-center">
          <img
            loading="lazy"
            src={product.imageURL}
            alt={product.title}
            className="object-cover w-full h-full"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=No+Image' }}
          />
        </div>
      </Link>
      <div className="p-3">
        <Link to={`/product/${product.id}`} className="text-lg font-semibold block">{product.title}</Link>
        <div className="text-sm text-gray-500 mt-1">{product.category}</div>
        <div className="flex items-center justify-between mt-3">
          <div className="text-xl font-bold">₹{product.price}</div>
          <div className="text-sm text-gray-600">Stock: {product.stock}</div>
        </div>
      </div>
    </div>
  )
}
