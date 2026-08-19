import { VIDEOS } from '../data/videos'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getAllVideos() {
  await delay(200)
  return [...VIDEOS]
}

export async function getVideoById(id) {
  await delay(150)
  return VIDEOS.find((v) => v.id === id) || null
}

export async function getVideosByCategory(category) {
  await delay(150)
  if (!category || category === 'All') return [...VIDEOS]
  return VIDEOS.filter((v) => v.category === category)
}
