<script setup lang="ts">
import {
  AudioLines,
  Search,
  Shuffle,
  Plus,
  Volume2,
  VolumeX,
  Square
} from 'lucide-vue-next'

import { useSoundStore } from '../stores/soundStore'
import { useAudioStore } from '../stores/audioStore'

const soundStore = useSoundStore()
const audioStore = useAudioStore()

const emit = defineEmits<{
  add: []
}>()
</script>

<template>
  <header class="bg-base-100 shadow">
    <div class="navbar px-6 gap-4 flex-wrap">

      <div class="flex items-center gap-3">
        <AudioLines
          :size="32"
          class="text-primary"
        />

        <h1 class="text-2xl font-bold">
          Meme Soundboard
        </h1>
      </div>

      <div class="ml-auto flex items-center gap-3">
        <button
          class="btn btn-ghost btn-square"
          aria-label="Вимкнути або увімкнути звук"
          @click="audioStore.toggleMute()"
        >
          <VolumeX v-if="audioStore.muted" />
          <Volume2 v-else />
        </button>

        <input
          v-model.number="audioStore.volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          class="range range-primary range-sm w-28"
          aria-label="Гучність"
        />

        <span class="text-sm w-12">
          {{ Math.round(audioStore.volume * 100) }}%
        </span>

        <button
          class="btn btn-ghost btn-square"
          :disabled="!audioStore.activeId"
          aria-label="Зупинити звук"
          @click="audioStore.stop()"
        >
          <Square :size="18" />
        </button>
      </div>
    </div>

    <div class="flex gap-3 px-6 pb-5 flex-wrap">

      <label class="input flex-1 min-w-48">
        <Search :size="20" />

        <input
          v-model="soundStore.search"
          type="search"
          placeholder="Пошук звуку..."
        />
      </label>

      <button
        class="btn btn-secondary"
        @click="audioStore.playRandom()"
      >
        <Shuffle :size="18" />
        Рандомний мем
      </button>

      <button
        class="btn btn-primary"
        @click="emit('add')"
      >
        <Plus :size="20" />
        Додати звук
      </button>

    </div>
  </header>
</template>