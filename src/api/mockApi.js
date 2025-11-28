// Simple mock API that uses localStorage to persist products
// Exposes async functions to simulate network latency
import seedProducts from '../data/seedProducts.json'

const STORAGE_KEY = 'my_store_products'
const LATENCY = 250

function simulateLatency(result) {
  return new Promise((res) => setTimeout(() => res(result), LATENCY))
}

// initialize products from seed if not present
function initIfNeeded() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
  }
}

function readAll() {
  initIfNeeded()
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
}

function writeAll(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

/** API functions */
export async function getProducts({ search = '', category = '', minPrice = 0, maxPrice = Infinity } = {}) {
  const all = readAll()
  const filtered = all.filter(p => {
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false
    if (category && p.category !== category) return false
    if (p.price < minPrice || p.price > maxPrice) return false
    return true
  })
  return simulateLatency(filtered)
}

export async function getProductById(id) {
  const all = readAll()
  const p = all.find(x => String(x.id) === String(id))
  return simulateLatency(p || null)
}

export async function createProduct(product) {
  const all = readAll()
  const id = product.id ?? Date.now()
  const newProd = { ...product, id }
  all.unshift(newProd)
  writeAll(all)
  return simulateLatency(newProd)
}

export async function updateProduct(id, updates) {
  const all = readAll()
  const idx = all.findIndex(x => String(x.id) === String(id))
  if (idx === -1) return simulateLatency(null)
  all[idx] = { ...all[idx], ...updates }
  writeAll(all)
  return simulateLatency(all[idx])
}

export async function deleteProduct(id) {
  const all = readAll()
  const remaining = all.filter(x => String(x.id) !== String(id))
  writeAll(remaining)
  return simulateLatency(true)
}

export async function getCategories() {
  const all = readAll()
  const cats = Array.from(new Set(all.map(p => p.category))).filter(Boolean)
  return simulateLatency(cats)
}
