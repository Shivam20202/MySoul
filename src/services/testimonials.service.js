import { TESTIMONIALS } from '../data/testimonials'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getAllTestimonials() {
  await delay(200)
  return [...TESTIMONIALS]
}

export async function getTestimonialById(id) {
  await delay(150)
  return TESTIMONIALS.find((t) => t.id === id) || null
}
