import { PRODUCTS } from '../data/products'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getAllProducts() {
  await delay(200)
  return [...PRODUCTS]
}

export async function getProductBySlug(slug) {
  await delay(200)
  return PRODUCTS.find((p) => p.slug === slug) || null
}

export async function getProductsByCategory(category) {
  await delay(150)
  if (!category || category === 'All') return [...PRODUCTS]
  return PRODUCTS.filter((p) => p.category === category)
}
