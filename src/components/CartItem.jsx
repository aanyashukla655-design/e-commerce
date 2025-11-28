import React from 'react'

export default function CartItem({ item, onUpdate, onRemove }) {
  const { product, qty } = item
  return (
    <div className="flex gap-4 items-center border-b py-4">
      <img src={product.imageURL} alt={product.title} className="w-24 h-16 object-cover rounded" />
      <div className="flex-1">
        <div className="font-semibold">{product.title}</div>
        <div className="text-sm text-gray-500">{product.category}</div>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={qty}
            onChange={(e) => onUpdate(item.id, Math.max(1, Number(e.target.value)))}
            className="w-20 border rounded px-2 py-1"
          />
          <div className="text-sm">₹{product.price} each</div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-lg font-semibold">₹{product.price * qty}</div>
        <button onClick={() => onRemove(item.id)} className="text-sm text-red-500 mt-2">Remove</button>
      </div>
    </div>
  )
}
