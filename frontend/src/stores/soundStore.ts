import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

import { soundService } from '../api/soundService'
import { useToastStore } from './toastStore'

import type {
  Sound,
  SoundInput,
  Statistics,
  Category,
  PlaySource
} from '../types'

export const useSoundStore = defineStore('sounds', () => {
  const toast = useToastStore()

  const sounds = ref<Sound[]>([])

  const statistics = ref<Statistics>({
    total_sounds: 0,
    total_plays: 0,
    sound_of_the_day: null,
    popular_category: null
  })

  const search = ref('')
  const category = ref<Category | 'all'>('all')

  const loading = ref(false)
  const saving = ref(false)

  let listRequest = 0
  let statsRequest = 0

  const filteredSounds = computed(() => {
    return sounds.value.filter(sound => {
      const matchesCategory =
        category.value === 'all' ||
        sound.category === category.value

      const matchesSearch = sound.title
        .toLowerCase()
        .includes(search.value.trim().toLowerCase())

      return matchesCategory && matchesSearch
    })
  })

  async function loadSounds() {
    const request = ++listRequest

    loading.value = true

    try {
      const result = await soundService.getSounds()

      if (request === listRequest) {
        sounds.value = result
      }
    } catch {
      // Помилка оброблена інтерцептором
    } finally {
      if (request === listRequest) {
        loading.value = false
      }
    }
  }

  async function loadStatistics() {
    const request = ++statsRequest

    try {
      const result = await soundService.getStatistics()

      if (request === statsRequest) {
        statistics.value = result
      }
    } catch {
      // Помилка оброблена інтерцептором
    }
  }

  async function refresh() {
    await Promise.all([
      loadSounds(),
      loadStatistics()
    ])
  }

  async function createSound(data: SoundInput) {
    if (saving.value) return false

    saving.value = true

    try {
      await soundService.createSound(data)

      toast.add('Звук успішно додано', 'success')

      await refresh()

      return true
    } catch {
      return false
    } finally {
      saving.value = false
    }
  }

  async function updateSound(
    id: string,
    data: Partial<SoundInput>
  ) {
    if (saving.value) return false

    saving.value = true

    try {
      await soundService.updateSound(id, data)

      toast.add('Зміни збережено', 'success')

      await refresh()

      return true
    } catch {
      return false
    } finally {
      saving.value = false
    }
  }

  async function deleteSound(id: string) {
    if (saving.value) return false

    saving.value = true

    try {
      await soundService.deleteSound(id)

      toast.add('Звук видалено', 'success')

      await refresh()

      return true
    } catch {
      return false
    } finally {
      saving.value = false
    }
  }

  async function toggleFavorite(sound: Sound) {
    if (saving.value) return

    saving.value = true

    try {
      await soundService.updateSound(sound.id, {
        is_favorite: !sound.is_favorite
      })

      await refresh()
    } catch {
      // Помилка оброблена інтерцептором
    } finally {
      saving.value = false
    }
  }

  async function registerPlay(
    id: string,
    source: PlaySource
  ) {
    try {
      await soundService.playSound(id, source)

      await refresh()
    } catch {
      // Помилка оброблена інтерцептором
    }
  }

  async function getRandomSound() {
    try {
      return await soundService.getRandomSound()
    } catch {
      return null
    }
  }

  return {
    sounds,
    statistics,
    search,
    category,
    loading,
    saving,
    filteredSounds,
    loadSounds,
    loadStatistics,
    refresh,
    createSound,
    updateSound,
    deleteSound,
    toggleFavorite,
    registerPlay,
    getRandomSound
  }
})