import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { getProductById, updateProduct } from '../../api/mockApi'
import { useNavigate, useParams } from 'react-router-dom'
import Loader from '../../components/Loader'

export default function EditProduct() {
  const { isAdmin } = useContext(AdminContext)
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(null)

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin/login')
      return
    }
    fetchProduct()
    // eslint-disable-next-line
  }, [isAdmin, id])

  const fetchProduct = async () => {
    setLoading(true)
    const p = await getProductById(id)
    setProduct(p)
    setForm(p ? { ...p } : null)
    setLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await updateProduct(id, {
      title: form.title,
      description: form.description,
      price: Number(form.price),
      imageURL: form.imageURL,
      category: form.category,
      stock: Number(form.stock)
    })
    navigate('/admin/dashboard')
  }

  if (loading) return <Loader />
  if (!product) return <div className="container py-8">Product not found.</div>

  return (
    <div className="container py-8 max-w-2xl">
      <h1 className="text-2xl font-bold">Edit Product</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <label className="block">
          <div className="text-sm">Title</div>
          <input className="w-full border rounded px-3 py-2" value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} />
        </label>
        <label className="block">
          <div className="text-sm">Category</div>
          <input className="w-full border rounded px-3 py-2" value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})} />
        </label>
        <label className="block">
          <div className="text-sm">Price</div>
          <input type="number" className="w-full border rounded px-3 py-2" value={form.price} onChange={(e)=>setForm({...form, price:e.target.value})} />
        </label>
        <label className="block">
          <div className="text-sm">Image URL</div>
          <input className="w-full border rounded px-3 py-2" value={form.imageURL} onChange={(e)=>setForm({...form, imageURL:e.target.value})} />
        </label>
        <label className="block">
          <div className="text-sm">Stock</div>
          <input type="number" className="w-full border rounded px-3 py-2" value={form.stock} onChange={(e)=>setForm({...form, stock:e.target.value})} />
        </label>
        <label className="block">
          <div className="text-sm">Description</div>
          <textarea className="w-full border rounded px-3 py-2" value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})} />
        </label>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-accent text-white rounded">Save</button>
          <button type="button" onClick={() => navigate('/admin/dashboard')} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
