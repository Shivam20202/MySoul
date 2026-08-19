import { BLOGS } from '../data/blogs'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getAllBlogs() {
  await delay(200)
  return [...BLOGS]
}

export async function getBlogBySlug(slug) {
  await delay(200)
  return BLOGS.find((b) => b.slug === slug) || null
}

export async function getBlogsByCategory(category) {
  await delay(150)
  if (!category || category === 'All') return [...BLOGS]
  return BLOGS.filter((b) => b.category === category)
}
