<script setup lang="ts">
import {
  ref,
  onMounted,
  onUnmounted
} from 'vue'

import Header from './components/Header.vue'
import AnalyticsBar from './components/AnalyticsBar.vue'
import CategoryFilter from './components/CategoryFilter.vue'
import Soundboard from './components/Soundboard.vue'
import SoundModal from './components/SoundModal.vue'
import ToastContainer from './components/ToastContainer.vue'

import { useSoundStore } from './stores/soundStore'
import { useAudioStore } from './stores/audioStore'

import type { Sound } from './types'

const soundStore = useSoundStore()
const audioStore = useAudioStore()

const modalOpen = ref(false)
const editingSound = ref<Sound | null>(null)

function openAddModal() {
  editingSound.value = null
  modalOpen.value = true
}

function openEditModal(sound: Sound) {
  editingSound.value = sound
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
  editingSound.value = null
}

function handleKeydown(event: KeyboardEvent) {
  if (
    event.repeat ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey ||
    event.isComposing ||
    modalOpen.value
  ) {
    return
  }

  const target = event.target

  if (
    target instanceof HTMLElement &&
    (
      target.closest('input, textarea, select') ||
      target.isContentEditable
    )
  ) {
    return
  }

  const sound = soundStore.sounds.find(
    item => item.hotkey === event.code
  )

  if (sound) {
    event.preventDefault()

    audioStore.play(sound, 'hotkey')
  }
}

onMounted(() => {
  soundStore.refresh()

  window.addEventListener(
    'keydown',
    handleKeydown
  )
})

onUnmounted(() => {
  window.removeEventListener(
    'keydown',
    handleKeydown
  )

  audioStore.stop()
})
</script>

<template>
  <div
    data-theme="dark"
    class="min-h-screen bg-base-300"
  >
    <Header @add="openAddModal" />

    <main class="max-w-7xl mx-auto p-6 space-y-6">

      <AnalyticsBar />

      <section>
        <h2 class="text-2xl font-bold mb-4">
          Бібліотека звуків
        </h2>

        <CategoryFilter />
      </section>

      <Soundboard @edit="openEditModal" />

    </main>

    <SoundModal
      v-if="modalOpen"
      :sound="editingSound"
      @close="closeModal"
    />

    <ToastContainer />
  </div>
</template>