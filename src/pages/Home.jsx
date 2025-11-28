import React, { useEffect, useState } from 'react'
import { getProducts, getCategories } from '../api/mockApi'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'

export default function Home() {
  const [products, setProducts] = useState([])
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    setLoading(true)
    getProducts().then((data) => {
      setProducts(data)
      setLoading(false)
    })
    getCategories().then(setCats)
  }, [])

  const doSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    const res = await getProducts({ search, category })
    setProducts(res)
    setLoading(false)
  }

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">Shop</h1>
        <form onSubmit={doSearch} className="flex gap-2 w-full md:w-auto">
          <input
            className="border rounded px-3 py-2 w-full md:w-72"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="border rounded px-3 py-2" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {cats.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="px-4 py-2 bg-accent text-white rounded">Search</button>
        </form>
      </div>

      <div className="mt-6">
        {loading ? <Loader /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
