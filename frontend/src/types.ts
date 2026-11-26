export type Category =
  | 'memes'
  | 'games'
  | 'reactions'
  | 'anime'
  | 'cinema'

export type SoundColor =
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'warning'
  | 'error'
  | 'info'

export type PlaySource =
  | 'click'
  | 'hotkey'
  | 'random_mix'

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

export interface SoundInput {
  title: string
  category: Category
  audio_url: string
  hotkey: string | null
  color: SoundColor
}

export interface Statistics {
  total_sounds: number
  total_plays: number

  sound_of_the_day: (
    Sound & {
      daily_plays: number
    }
  ) | null

  popular_category: {
    category: Category
    play_count: number
  } | null
}

export type ToastType =
  | 'success'
  | 'error'
  | 'warning'
  | 'info'

export interface Toast {
  id: number
  message: string
  type: ToastType
}

export const categoryNames: Record<Category, string> = {
  memes: 'Меми',
  games: 'Ігри',
  reactions: 'Реакції',
  anime: 'Аніме',
  cinema: 'Кіно'
}