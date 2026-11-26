import http from './http'

import type {
  Sound,
  SoundInput,
  PlaySource,
  Statistics
} from '../types'

export const soundService = {
  async getSounds(
    category?: string,
    search?: string
  ) {
    const response = await http.get<Sound[]>(
      '/sounds',
      {
        params: {
          category,
          search
        }
      }
    )

    return response.data
  },

  async getSound(id: string) {
    const response = await http.get<Sound>(
      `/sounds/${id}`
    )

    return response.data
  },

  async createSound(data: SoundInput) {
    const response = await http.post<Sound>(
      '/sounds',
      data
    )

    return response.data
  },

  async updateSound(
    id: string,
    data: Partial<
      SoundInput & {
        is_favorite: boolean
      }
    >
  ) {
    const response = await http.patch<Sound>(
      `/sounds/${id}`,
      data
    )

    return response.data
  },

  async deleteSound(id: string) {
    await http.delete(`/sounds/${id}`)
  },

  async playSound(
    id: string,
    source: PlaySource
  ) {
    const response = await http.post<Sound>(
      `/sounds/${id}/play`,
      { source }
    )

    return response.data
  },

  async getRandomSound() {
    const response = await http.post<Sound>(
      '/sounds/random'
    )

    return response.data
  },

  async getStatistics() {
    const response = await http.get<Statistics>(
      '/stats/summary'
    )

    return response.data
  }
}