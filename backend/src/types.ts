export const categories = [
  'memes',
  'games',
  'reactions',
  'anime',
  'cinema'
] as const

export const colors = [
  'primary',
  'secondary',
  'accent',
  'warning',
  'error',
  'info'
] as const

export const playSources = [
  'click',
  'hotkey',
  'random_mix'
] as const

export type Category = typeof categories[number]

export type SoundColor = typeof colors[number]

export type PlaySource = typeof playSources[number]

export interface Sound {
  id: string
  title: string
  category: Category
  audio_url: string
  hotkey: string | null
  color: SoundColor
  play_count: number
  is_favorite: boolean
  created_at: string
}

export interface PlayHistory {
  id: string
  sound_id: string
  timestamp: string
  source: PlaySource
}