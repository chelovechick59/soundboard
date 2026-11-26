<script setup lang="ts">
import { AudioLines } from 'lucide-vue-next'

import SoundCard from './SoundCard.vue'

import { useSoundStore } from '../stores/soundStore'
import { useAudioStore } from '../stores/audioStore'

import type { Sound } from '../types'

const soundStore = useSoundStore()
const audioStore = useAudioStore()

const emit = defineEmits<{
  edit: [sound: Sound]
}>()

async function remove(sound: Sound) {
  const confirmed = window.confirm(
    `Видалити звук "${sound.title}"?`
  )

  if (!confirmed) return

  if (audioStore.activeId === sound.id) {
    audioStore.stop()
  }

  await soundStore.deleteSound(sound.id)
}
</script>

<template>
  <div
    v-if="soundStore.loading && !soundStore.sounds.length"
    class="flex justify-center p-12"
  >
    <span class="loading loading-spinner loading-lg">
    </span>
  </div>

  <div
    v-else-if="soundStore.filteredSounds.length === 0"
    class="card bg-base-100 shadow"
  >
    <div class="card-body items-center text-center py-16">
      <AudioLines :size="48" class="opacity-40" />

      <h2 class="card-title">
        Звуки не знайдено
      </h2>

      <p class="opacity-60">
        Додайте новий звук або змініть фільтри пошуку.
      </p>
    </div>
  </div>

  <div
    v-else
    class="grid grid-cols-1 sm:grid-cols-2
           lg:grid-cols-3 xl:grid-cols-4 gap-5"
  >
    <SoundCard
      v-for="sound in soundStore.filteredSounds"
      :key="sound.id"
      :sound="sound"
      @edit="emit('edit', $event)"
      @remove="remove"
    />
  </div>
</template>