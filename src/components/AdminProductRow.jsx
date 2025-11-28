import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminProductRow({ product, onDelete }) {
  return (
    <tr className="border-t">
      <td className="py-2 px-3">{product.id}</td>
      <td className="py-2 px-3">
        <div className="flex items-center gap-3">
          <img src={product.imageURL} alt={product.title} className="w-12 h-8 object-cover rounded" />
          <div>
            <div className="font-medium">{product.title}</div>
            <div className="text-xs text-gray-500">{product.category}</div>
          </div>
        </div>
      </td>
      <td className="py-2 px-3">₹{product.price}</td>
      <td className="py-2 px-3">{product.stock}</td>
      <td className="py-2 px-3 flex gap-2">
        <Link to={`/admin/edit/${product.id}`} className="px-2 py-1 border rounded text-sm">Edit</Link>
        <button onClick={() => onDelete(product.id)} className="px-2 py-1 border rounded text-sm text-red-600">Delete</button>
      </td>
    </tr>
  )
}
