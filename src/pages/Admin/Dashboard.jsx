import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api/mockApi'
import { Link, useNavigate } from 'react-router-dom'
import AdminProductRow from '../../components/AdminProductRow'
import Loader from '../../components/Loader'

export default function Dashboard() {
  const { isAdmin } = useContext(AdminContext)
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    imageURL: '',
    category: '',
    stock: ''
  })

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin/login')
      return
    }
    refresh()
    // eslint-disable-next-line
  }, [isAdmin])

  const refresh = async () => {
    setLoading(true)
    const all = await getProducts()
    setProducts(all)
    setLoading(false)
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    const p = {
      title: form.title,
      description: form.description,
      price: Number(form.price || 0),
      imageURL: form.imageURL || 'https://via.placeholder.com/600x400?text=No+Image',
      category: form.category,
      stock: Number(form.stock || 0)
    }
    await createProduct(p)
    setForm({ title: '', description: '', price: '', imageURL: '', category: '', stock: '' })
    await refresh()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete product?')) return
    await deleteProduct(id)
    await refresh()
  }

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <Link to="/" className="text-accent">View Store</Link>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Add Product</h3>
          <form onSubmit={handleAdd} className="mt-3 space-y-2">
            <input placeholder="Title" value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} className="w-full border rounded px-3 py-2" required />
            <input placeholder="Category" value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} className="w-full border rounded px-3 py-2" />
            <input placeholder="Price" type="number" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} className="w-full border rounded px-3 py-2" />
            <input placeholder="Image URL" value={form.imageURL} onChange={(e)=>setForm({...form,imageURL:e.target.value})} className="w-full border rounded px-3 py-2" />
            <input placeholder="Stock" type="number" value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} className="w-full border rounded px-3 py-2" />
            <textarea placeholder="Description" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} className="w-full border rounded px-3 py-2" />
            <div className="mt-2">
              <button className="px-4 py-2 bg-accent text-white rounded">Add Product</button>
            </div>
          </form>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Products</h3>
          {loading ? <Loader /> : (
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-sm text-gray-500">
                    <th className="py-2 px-3">ID</th>
                    <th className="py-2 px-3">Product</th>
                    <th className="py-2 px-3">Price</th>
                    <th className="py-2 px-3">Stock</th>
                    <th className="py-2 px-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => <AdminProductRow key={p.id} product={p} onDelete={handleDelete} />)}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
