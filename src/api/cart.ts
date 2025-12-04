import type { Product } from '../types/product'

export async function fakeAddToCart(product: Product) {
  // simulasi delay dan kemungkinan error
  await new Promise(res => setTimeout(res, 500))

  const shouldFail = Math.random() < 0.1 // 10% gagal buat demo
  if (shouldFail) {
    throw new Error('Failed to add to cart')
  }

  return { success: true, productId: product.id }
}
