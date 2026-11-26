<script setup lang="ts">
import {
  Volume2,
  AudioLines,
  Star,
  Pencil,
  Trash2
} from 'lucide-vue-next'

import { useSoundStore } from '../stores/soundStore'
import { useAudioStore } from '../stores/audioStore'

import type { Sound } from '../types'
import { categoryNames } from '../types'

const props = defineProps<{
  sound: Sound
}>()

const emit = defineEmits<{
  edit: [sound: Sound]
  remove: [sound: Sound]
}>()

const soundStore = useSoundStore()
const audioStore = useAudioStore()

const colorClasses = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  warning: 'btn-warning',
  error: 'btn-error',
  info: 'btn-info'
}

function formatHotkey(hotkey: string | null) {
  if (!hotkey) return '—'

  return hotkey
    .replace('Key', '')
    .replace('Digit', '')
}

function play() {
  audioStore.play(props.sound, 'click')
}
</script>

<template>
  <article class="card bg-base-100 shadow overflow-hidden">

    <button
      class="btn h-40 rounded-none flex-col gap-3 p-4"
      :class="[
        colorClasses[sound.color],
        {
          'sound-active':
            audioStore.activeId === sound.id
        }
      ]"
      @click="play"
    >
      <div class="flex w-full justify-between">

        <span class="badge badge-neutral">
          [ {{ formatHotkey(sound.hotkey) }} ]
        </span>

        <Star
          v-if="sound.is_favorite"
          :size="18"
          fill="currentColor"
        />

      </div>

      <AudioLines
        v-if="audioStore.activeId === sound.id"
        :size="36"
        class="animate-pulse"
      />

      <Volume2 v-else :size="36" />

      <span class="text-xl font-bold break-all">
        {{ sound.title }}
      </span>

      <span class="text-sm">
        {{ sound.play_count }} запусків
      </span>
    </button>

    <div class="p-3 flex items-center gap-2">

      <span class="badge badge-outline">
        {{ categoryNames[sound.category] }}
      </span>

      <div class="ml-auto flex gap-1">

        <button
          class="btn btn-ghost btn-sm btn-square"
          :class="{
            'text-warning': sound.is_favorite
          }"
          :disabled="soundStore.saving"
          title="Обране"
          @click="soundStore.toggleFavorite(sound)"
        >
          <Star
            :size="18"
            :fill="
              sound.is_favorite
                ? 'currentColor'
                : 'none'
            "
          />
        </button>

        <button
          class="btn btn-ghost btn-sm btn-square"
          :disabled="soundStore.saving"
          title="Редагувати"
          @click="emit('edit', sound)"
        >
          <Pencil :size="18" />
        </button>

        <button
          class="btn btn-ghost btn-sm btn-square text-error"
          :disabled="soundStore.saving"
          title="Видалити"
          @click="emit('remove', sound)"
        >
          <Trash2 :size="18" />
        </button>

      </div>
    </div>

  </article>
</template>