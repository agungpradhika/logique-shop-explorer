import type { Product } from '../types/product'

type ApiProduct = Omit<Product, 'category'> & {
  category: string | { name?: string }
}

function normalizeProduct(data: ApiProduct): Product {
  const category =
    typeof data.category === 'string'
      ? data.category
      : data.category?.name ?? ''

  return {
    ...data,
    category,
  }
}

const BASE_URL = 'https://api.escuelajs.co/api/v1'
const DEFAULT_LIMIT = 200

export async function getProducts(): Promise<Product[]> {
  const params = new URLSearchParams({
    offset: '0',
    limit: String(DEFAULT_LIMIT),
  })
  const res = await fetch(`${BASE_URL}/products?${params.toString()}`)
  if (!res.ok) {
    throw new Error('Failed to fetch products')
  }
  const data: ApiProduct[] = await res.json()
  return data.map(normalizeProduct)
}

export async function getProductById(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) {
    throw new Error('Failed to fetch product')
  }
  const data: ApiProduct = await res.json()
  return normalizeProduct(data)
}
