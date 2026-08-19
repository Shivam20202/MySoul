import { STATS } from '../data/stats'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getAllStats() {
  await delay(200)
  return [...STATS]
}
