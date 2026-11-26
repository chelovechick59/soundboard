import { Router } from 'express'

import {
  getSounds,
  getHistory
} from '../storage'

const router = Router()

// GET /api/stats/summary
router.get('/summary', (req, res) => {
  const sounds = getSounds()
  const history = getHistory()

  const totalPlays = sounds.reduce(
    (sum, sound) => sum + sound.play_count,
    0
  )

  const yesterday = Date.now() - 24 * 60 * 60 * 1000

  const recentHistory = history.filter(
    item =>
      new Date(item.timestamp).getTime() >= yesterday
  )

  const dailyCounts: Record<string, number> = {}

  for (const event of recentHistory) {
    dailyCounts[event.sound_id] =
      (dailyCounts[event.sound_id] || 0) + 1
  }

  const sortedSounds = [...sounds].sort(
    (a, b) =>
      (dailyCounts[b.id] || 0) -
      (dailyCounts[a.id] || 0)
  )

  const bestSound = sortedSounds[0]

  const soundOfTheDay =
    bestSound && dailyCounts[bestSound.id] > 0
      ? {
          ...bestSound,
          daily_plays: dailyCounts[bestSound.id]
        }
      : null

  const categoryCounts: Record<string, number> = {}

  for (const sound of sounds) {
    categoryCounts[sound.category] =
      (categoryCounts[sound.category] || 0) +
      sound.play_count
  }

  const sortedCategories = Object.entries(
    categoryCounts
  ).sort((a, b) => b[1] - a[1])

  const bestCategory = sortedCategories[0]

  const popularCategory =
    bestCategory && bestCategory[1] > 0
      ? {
          category: bestCategory[0],
          play_count: bestCategory[1]
        }
      : null

  res.json({
    total_sounds: sounds.length,
    total_plays: totalPlays,
    sound_of_the_day: soundOfTheDay,
    popular_category: popularCategory
  })
})

export default router